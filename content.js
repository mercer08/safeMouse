(() => {
  const DOUBLE_CLICK_MS = 600; // 两次右键间隔小于它时弹出右键菜单
  const RELEASE_TIMEOUT_MS = 150; // 按键已松开却收不到松开事件时，多久后按已画的部分执行

  const SCROLL = {
    scrollUp: (el) => el.scrollBy({ top: -el.clientHeight * 0.85, behavior: "smooth" }),
    scrollDown: (el) => el.scrollBy({ top: el.clientHeight * 0.85, behavior: "smooth" }),
    scrollTop: (el) => el.scrollTo({ top: 0, behavior: "smooth" }),
    scrollBottom: (el) => el.scrollTo({ top: el.scrollHeight, behavior: "smooth" }),
  };

  let settings = DEFAULTS;
  let siteDisabled = false;
  let gesture = null; // 正在画的手势
  let blockMenu = false; // 是否拦下一次 contextmenu
  let releaseTimer;
  let lastClick = null; // 上一次没有移动的右键单击

  // 内嵌页面按最外层网站判断是否停用。
  function pageHost() {
    const origins = location.ancestorOrigins;
    try {
      return new URL(origins.length ? origins[origins.length - 1] : location.origin).hostname;
    } catch {
      return "";
    }
  }

  function applySettings(next) {
    settings = next;
    const host = pageHost();
    siteDisabled = settings.disabledSites.some((site) => host === site || host.endsWith("." + site));
  }

  loadSettings().then(applySettings);
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.settings) applySettings(withDefaults(changes.settings.newValue));
  });

  function scrollTarget(el) {
    const root = document.scrollingElement || document.documentElement;
    for (; el && el !== root && el !== document.body; el = el.parentElement || el.getRootNode().host) {
      if (el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY)) return el;
    }
    return root;
  }

  function createOverlay() {
    const make = (tag, css) => {
      const el = document.createElementNS("http://www.w3.org/1999/xhtml", tag);
      el.style.cssText = css;
      return el;
    };
    // 这一层要能接住鼠标，否则松手后排队中的事件会被网页里的 iframe 拿走。
    const host = make("div", "all:initial;position:fixed;inset:0;z-index:2147483647");
    const shadow = host.attachShadow({ mode: "closed" });
    const overlay = { host };
    if (settings.showTrail) {
      const canvas = make("canvas", "position:absolute;inset:0;width:100%;height:100%");
      overlay.pen = createPen(canvas, innerWidth, innerHeight, settings.color);
      shadow.append(canvas);
    }
    if (settings.showLabel) {
      overlay.label = make(
        "div",
        "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:10px 18px;border-radius:8px;" +
          "background:rgba(20,20,24,.85);color:#fff;font:18px/1.4 system-ui,sans-serif;white-space:nowrap",
      );
      shadow.append(overlay.label);
    }
    document.documentElement.append(host);
    return overlay;
  }

  function track(e) {
    extendStroke(gesture, e.clientX, e.clientY);
    if (!gesture.path) return;

    gesture.overlay ??= createOverlay();
    const { pen, label } = gesture.overlay;
    if (pen) drawTo(pen, gesture, e.clientX, e.clientY);
    if (label) {
      const action = findAction(settings.gestures, gesture.path);
      label.textContent = `${toArrows(gesture.path)}  ${chrome.i18n.getMessage(action ?? "noGesture")}`;
    }
  }

  function move(e) {
    if (!e.isTrusted) return;
    if (e.buttons & ~2) return finish(); // 画到一半按了别的键就取消
    movePoints(e).forEach(track);
    // macOS 上 buttons 是 Chrome 处理事件时的按键状态。快速松手时，排队中的移动会显示没有按键，
    // 但它们仍是手势的一部分，要继续记录并等 pointerup。
    clearTimeout(releaseTimer);
    if (e.buttons === 0) releaseTimer = setTimeout(complete, RELEASE_TIMEOUT_MS);
  }

  function finish() {
    clearTimeout(releaseTimer);
    removeEventListener("pointermove", move, true);
    gesture?.overlay?.host.remove();
    gesture = null;
  }

  function complete() {
    const { path, startEl } = gesture;
    finish();
    const action = path && findAction(settings.gestures, path);
    if (action) run(action, startEl);
  }

  function run(action, startEl) {
    if (SCROLL[action]) SCROLL[action](scrollTarget(startEl));
    else chrome.runtime.sendMessage(action).catch(() => {});
  }

  // isTrusted：只认真实鼠标，网页脚本伪造的事件不能触发手势。
  addEventListener(
    "pointerdown",
    (e) => {
      if (!e.isTrusted) return;
      finish();
      blockMenu = false;
      if (e.button !== 2 || e.ctrlKey || e.shiftKey || e.metaKey || e.altKey !== settings.requireAlt) return;
      // 扩展重载或移除后，旧页面里的脚本失效，恢复原生右键。
      if (siteDisabled || !chrome.runtime?.id) return;

      const isSecondClick =
        lastClick &&
        e.timeStamp - lastClick.time < DOUBLE_CLICK_MS &&
        Math.hypot(e.clientX - lastClick.x, e.clientY - lastClick.y) < STEP;
      lastClick = null;
      if (isSecondClick) return;

      blockMenu = true;
      const startEl = e.composedPath()[0];
      gesture = { ...startStroke(e.clientX, e.clientY), startEl, overlay: null };
      // 锁定鼠标，否则轨迹经过 iframe 时事件会被它拿走。
      startEl.setPointerCapture(e.pointerId);
      addEventListener("pointermove", move, true);
    },
    true,
  );

  addEventListener(
    "pointerup",
    (e) => {
      if (!e.isTrusted || e.button !== 2 || !gesture) return;
      // 画到一半扩展被更新或移除：旧脚本已失效，只收尾。
      if (!chrome.runtime?.id) return finish();
      track(e);
      if (gesture.path) {
        complete();
      } else {
        finish();
        // macOS 的菜单事件在按下时就来了，已被拦掉；Windows 在松开后才来，这里放行。
        blockMenu = false;
        lastClick = { time: e.timeStamp, x: e.clientX, y: e.clientY };
      }
    },
    true,
  );

  addEventListener(
    "contextmenu",
    (e) => {
      if (!e.isTrusted || !blockMenu) return;
      blockMenu = false;
      e.preventDefault();
      e.stopImmediatePropagation();
    },
    true,
  );

  // Chrome 发现没有按键就会解除锁定，之后的事件可能到不了这个页面（比如从 iframe 里画到外面）。
  // 先等后续的移动，等不到就用这里的位置收尾。
  addEventListener(
    "lostpointercapture",
    (e) => {
      if (!gesture || e.buttons !== 0) return;
      clearTimeout(releaseTimer);
      releaseTimer = setTimeout(() => {
        track(e);
        complete();
      }, RELEASE_TIMEOUT_MS);
    },
    true,
  );
  addEventListener("pointercancel", finish, true);
  addEventListener("keydown", (e) => e.key === "Escape" && finish(), true);
  addEventListener("blur", (e) => e.target === window && finish());
})();
