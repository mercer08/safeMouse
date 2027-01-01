# safeMouse

[中文](#中文)

Simple mouse gestures for Chrome. Hold the right mouse button and draw.

![Drawing down then right closes the tab](store/screenshots/en/1-gesture.png)

- **No telemetry, no data collection, no network requests.** The extension's own pages and background script are also blocked from making network connections by a content security policy.
- **Runs entirely on your device.** Your settings are saved locally in Chrome and nowhere else.
- **Small and readable.** Plain JavaScript, no dependencies, no build step, no minified code.

| Gesture | Action | Gesture | Action |
|---|---|---|---|
| ← | Back | ↓→ | Close tab |
| → | Forward | ←↑ | Reopen closed tab |
| ↑ | Scroll up | ↑← | Previous tab |
| ↓ | Scroll down | ↑→ | Next tab |
| →↑ | Scroll to top | ↑↓ | Reload |
| →↓ | Scroll to bottom | ↑↓↑ | Reload without cache |
| ↓→↑ | New window | ↑→↓ | Close window |

Click the toolbar icon to change gestures, the trail, or the sites where gestures are turned off.

**Right-click menu:** on macOS and Linux, right-click twice quickly, or hold Ctrl and click on macOS. These systems open the menu as soon as the button goes down, so the first click has to be held back.

Gestures don't work on `chrome://` pages or the Chrome Web Store. Chrome doesn't allow extensions to run there.

## Permissions

| Permission | Why |
|---|---|
| Access to all websites | Gestures have to be recognized on whatever page you are on |
| `sessions` | Reopen the last closed tab |
| `storage` | Save your settings on this device |

See the [privacy policy](PRIVACY.md).

## Install from source

1. Download or clone this repository.
2. Open `chrome://extensions` and turn on Developer mode.
3. Choose "Load unpacked" and select this folder.

Run `./package.sh` to build the zip for the Chrome Web Store.

## 中文

简洁的 Chrome 鼠标手势：按住右键画线。

- **无遥测，无上报，不联网。** 扩展自己的页面和后台脚本还用安全策略禁止了联网。
- **全本地运行。** 设置只保存在本机的 Chrome 里。
- **代码少，可以直接读完。** 纯 JavaScript，没有依赖、构建步骤和压缩代码。

默认手势见上表。点工具栏图标可以改手势、轨迹，或者停用某些网站。

**右键菜单：** 在 Mac 和 Linux 上快速连按两次右键；Mac 上也可以按住 Ctrl 单击。

从源码安装：打开 `chrome://extensions`，开启开发者模式，点“加载已解压的扩展程序”，选这个文件夹。

## License

[MIT](LICENSE)
