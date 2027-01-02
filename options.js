const $ = (id) => document.getElementById(id);
const t = (key, ...args) => chrome.i18n.getMessage(key, args);

document.documentElement.lang = chrome.i18n.getUILanguage();
const { platform } = navigator.userAgentData;
const ALT = platform === "macOS" ? "Option" : "Alt";
for (const el of document.querySelectorAll("[data-i18n]")) el.textContent = t(el.dataset.i18n, ALT);
// Windows 在松开右键时才弹菜单，单击就能打开，用不到这个选项。
$("alt-section").hidden = platform === "Windows";

let settings;
let statusTimer;

function showStatus(text) {
  $("status").textContent = text;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => ($("status").textContent = ""), 2500);
}

async function save(changes, message = t("saved")) {
  settings = { ...settings, ...changes };
  await chrome.storage.local.set({ settings });
  render();
  showStatus(message);
}

function render() {
  for (const button of $("gestures").querySelectorAll("button")) {
    const path = settings.gestures[button.dataset.action];
    button.textContent = path ? toArrows(path) : t("unset");
    button.classList.toggle("unset", !path);
  }
  $("tip-draw").textContent = t(settings.requireAlt ? "tipDrawAlt" : "tipDraw", ALT);
  $("tip-menu").hidden = settings.requireAlt || platform === "Windows";
  $("requireAlt").checked = settings.requireAlt;
  $("showTrail").checked = settings.showTrail;
  $("showLabel").checked = settings.showLabel;
  $("color").value = settings.color;
  $("disabledSites").value = settings.disabledSites.join("\n");
}

for (const action of Object.keys(DEFAULTS.gestures)) {
  const row = document.createElement("div");
  const name = document.createElement("span");
  const button = document.createElement("button");
  row.className = "row";
  name.id = `name-${action}`;
  name.textContent = t(action);
  button.id = `gesture-${action}`;
  button.className = "gesture";
  button.dataset.action = action;
  button.setAttribute("aria-labelledby", `${name.id} ${button.id}`);
  button.addEventListener("click", () => openRecorder(action));
  row.append(name, button);
  $("gestures").append(row);
}

for (const id of ["requireAlt", "showTrail", "showLabel"]) {
  $(id).addEventListener("change", (e) => save({ [id]: e.target.checked }));
}
$("color").addEventListener("change", (e) => save({ color: e.target.value }));

$("disabledSites").addEventListener("change", (e) => {
  const sites = new Set();
  const invalid = [];
  for (const line of e.target.value.split("\n").map((s) => s.trim()).filter(Boolean)) {
    try {
      const address = line.replace(/^\*\./, "");
      const { hostname } = new URL(address.includes("://") ? address : `http://${address}`);
      // Chrome 会把网址里的空格转成 %20，而不是报错。
      if (!hostname || hostname.includes("%")) throw new Error();
      sites.add(hostname);
    } catch {
      invalid.push(line);
    }
  }
  save({ disabledSites: [...sites] }, invalid.length ? t("invalidSite", invalid.join(", ")) : undefined);
});

$("reset").addEventListener("click", () => {
  if (confirm(t("resetConfirm"))) save(DEFAULTS);
});

// 画手势的对话框，左右键都能画。
const pad = $("pad");
let recordingAction;
let stroke;
let pen;

function showPath() {
  const path = stroke?.path ?? "";
  $("pad-text").textContent = path ? toArrows(path) : t("drawHere");
  $("pad-text").classList.toggle("drawn", !!path);
  $("save").disabled = !path;
  const owner = path && findAction(settings.gestures, path);
  $("conflict").textContent = owner && owner !== recordingAction ? t("conflict", t(owner)) : "";
}

function resetPad() {
  stroke = null;
  pen = createPen(pad.querySelector("canvas"), pad.clientWidth, pad.clientHeight, settings.color);
  showPath();
}

function openRecorder(action) {
  recordingAction = action;
  $("recorder-title").textContent = t(action);
  $("recorder").showModal();
  resetPad();
}

function saveGesture(path) {
  const gestures = { ...settings.gestures };
  const owner = path && findAction(gestures, path);
  if (owner) gestures[owner] = "";
  gestures[recordingAction] = path;
  $("recorder").close();
  save({ gestures });
}

pad.addEventListener("pointerdown", (e) => {
  resetPad();
  stroke = startStroke(e.offsetX, e.offsetY);
  pad.setPointerCapture(e.pointerId);
});
pad.addEventListener("pointermove", (e) => {
  if (!stroke || !pad.hasPointerCapture(e.pointerId)) return;
  const box = pad.getBoundingClientRect();
  for (const point of movePoints(e)) {
    const x = point.clientX - box.left - pad.clientLeft;
    const y = point.clientY - box.top - pad.clientTop;
    extendStroke(stroke, x, y);
    drawTo(pen, stroke, x, y);
  }
  showPath();
});
pad.addEventListener("contextmenu", (e) => e.preventDefault());
$("save").addEventListener("click", () => saveGesture(stroke.path));
$("clear").addEventListener("click", () => saveGesture(""));
$("cancel").addEventListener("click", () => $("recorder").close());

loadSettings().then((loaded) => {
  settings = loaded;
  render();
});
