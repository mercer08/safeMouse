// 网页脚本和设置页共用。手势用 L R U D（左右上下）按画的顺序连写，空字符串表示不使用。
const DEFAULTS = {
  gestures: {
    back: "L",
    forward: "R",
    scrollUp: "U",
    scrollDown: "D",
    scrollTop: "RU",
    scrollBottom: "RD",
    closeTab: "DR",
    reopenTab: "LU",
    leftTab: "UL",
    rightTab: "UR",
    reload: "UD",
    hardReload: "UDU",
    newWindow: "DRU",
    closeWindow: "URD",
  },
  requireAlt: false, // 按住 Alt（Mac 上是 Option）才能画手势，单击右键直接弹菜单
  color: "#7c3aed",
  showTrail: true,
  showLabel: true,
  disabledSites: [],
};

const STEP = 16; // 朝一个方向移动多少像素才算一笔
const MAX_TURN = 32; // 转弯后最多要移动多少像素才算新的一笔
const LINE_WIDTH = 4;

const withDefaults = (saved) => ({
  ...DEFAULTS,
  ...saved,
  gestures: { ...DEFAULTS.gestures, ...saved?.gestures },
});

const loadSettings = async () => withDefaults((await chrome.storage.local.get("settings")).settings);

const toArrows = (path) => path.replace(/./g, (d) => ({ L: "←", R: "→", U: "↑", D: "↓" })[d]);

const findAction = (gestures, path) => Object.keys(gestures).find((action) => gestures[action] === path);

const startStroke = (x, y) => ({ path: "", length: 0, x, y, drawX: x, drawY: y });

function extendStroke(stroke, x, y) {
  const dx = x - stroke.x;
  const dy = y - stroke.y;
  const distance = Math.hypot(dx, dy);
  if (distance < STEP) return;
  const dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "L" : "R") : dy < 0 ? "U" : "D";
  if (stroke.path.endsWith(dir)) {
    stroke.length += distance;
  } else {
    // 画得快时收笔会带出小弯钩：前一笔越长，转弯就要越明显才算新的一笔。
    if (stroke.path && distance < Math.min(MAX_TURN, stroke.length * 0.4)) return;
    stroke.path += dir;
    stroke.length = distance;
  }
  stroke.x = x;
  stroke.y = y;
}

// 页面卡顿时浏览器会把多次移动合并成一次，这里取回全部的点，避免丢掉拐角。
function movePoints(e) {
  const points = e.getCoalescedEvents?.() ?? [];
  return points.length ? points : [e];
}

function createPen(canvas, width, height, color) {
  canvas.width = width * devicePixelRatio;
  canvas.height = height * devicePixelRatio;
  const pen = canvas.getContext("2d");
  pen.scale(devicePixelRatio, devicePixelRatio);
  pen.strokeStyle = color;
  pen.lineWidth = LINE_WIDTH;
  pen.lineCap = "round";
  return pen;
}

function drawTo(pen, stroke, x, y) {
  pen.beginPath();
  pen.moveTo(stroke.drawX, stroke.drawY);
  pen.lineTo(x, y);
  pen.stroke();
  stroke.drawX = x;
  stroke.drawY = y;
}
