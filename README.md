# safeMouse

[中文说明](#中文说明)

Simple mouse gestures for Chrome. Hold the right mouse button and draw.

![Drawing down then right closes the tab](store/screenshots/en/1-gesture.png)

- **No telemetry, no data collection, no network requests.** The extension's own pages and background script are also blocked from making network connections by a content security policy.
- **Runs entirely on your device.** Your settings are saved locally in Chrome and nowhere else.
- **Small and readable.** Plain JavaScript, no dependencies, no build step, no minified code.

## Install

Requires Chrome 123 or later.

1. Download `safeMouse-x.y.z.zip` from the [latest release](https://github.com/mercer08/safeMouse/releases/latest) and unzip it. Keep the folder, because Chrome loads the extension from there.
2. Open `chrome://extensions` and turn on **Developer mode** in the top right.
3. Click **Load unpacked** and select the unzipped folder.
4. Refresh any pages that were already open.

To update, replace the files in that folder with the new version, click the refresh button on safeMouse in `chrome://extensions`, then refresh your open pages.

## Use

1. Hold the right mouse button.
2. Draw a line. The name of the action appears as you draw.
3. Release the button to run it, or press Esc first to cancel.

| Gesture | Action | Gesture | Action |
|---|---|---|---|
| ← | Back | ↓→ | Close tab |
| → | Forward | ←↑ | Reopen closed tab |
| ↑ | Scroll up | ↑← | Previous tab |
| ↓ | Scroll down | ↑→ | Next tab |
| →↑ | Scroll to top | ↑↓ | Reload |
| →↓ | Scroll to bottom | ↑↓↑ | Reload without cache |
| ↓→↑ | New window | ↑→↓ | Close window |

`↓→` means draw down, then right, without releasing the button.

### Right-click menu

On macOS and Linux, right-click twice quickly to open the normal menu. On macOS you can also hold Ctrl and click. These systems open the menu as soon as the button goes down, so safeMouse has to hold back the first click. On Windows, a single right-click works as usual.

### Settings

Click the safeMouse icon in the toolbar. You can:

- draw a new gesture for any action, or remove it
- change the trail color, or hide the trail and the action name
- turn gestures off on chosen sites
- reset everything to defaults

![Settings page](store/screenshots/en/2-settings.png)

### Nothing happens?

- Refresh the page. Pages opened before safeMouse was installed or updated need it.
- Gestures don't work on `chrome://` pages or the Chrome Web Store. Chrome doesn't allow extensions to run there.
- Check that the site isn't in the list of disabled sites.

Still stuck? [Open an issue](https://github.com/mercer08/safeMouse/issues).

## Permissions

| Permission | Why |
|---|---|
| Access to all websites | Gestures have to be recognized on whatever page you are on |
| `sessions` | Reopen the last closed tab |
| `storage` | Save your settings on this device |

See the [privacy policy](PRIVACY.md).

## Development

Clone the repository and load its folder with **Load unpacked**. There is nothing to build. Run `./package.sh` to create the release zip in `dist/`.

## 中文说明

简洁的 Chrome 鼠标手势：按住右键画线。

![先向下再向右，关闭标签页](store/screenshots/zh_CN/1-gesture.png)

- **无遥测，无上报，不联网。** 扩展自己的页面和后台脚本还用安全策略禁止了联网。
- **全本地运行。** 设置只保存在本机的 Chrome 里。
- **代码少，可以直接读完。** 纯 JavaScript，没有依赖、构建步骤和压缩代码。

### 安装

需要 Chrome 123 或更高版本。

1. 在[最新版本](https://github.com/mercer08/safeMouse/releases/latest)页面下载 `safeMouse-x.y.z.zip` 并解压。解压出来的文件夹要留着，Chrome 会从那里加载扩展。
2. 打开 `chrome://extensions`，开启右上角的**开发者模式**。
3. 点**加载已解压的扩展程序**，选择解压出来的文件夹。
4. 刷新已经打开的网页。

更新时，用新版文件替换文件夹里的内容，在 `chrome://extensions` 点 safeMouse 的刷新按钮，再刷新已经打开的网页。

### 使用

1. 按住鼠标右键。
2. 画线，屏幕上会显示对应的动作名称。
3. 松开右键就会执行。不想执行的话，松开前按 Esc 取消。

| 手势 | 动作 | 手势 | 动作 |
|---|---|---|---|
| ← | 后退 | ↓→ | 关闭标签页 |
| → | 前进 | ←↑ | 恢复关闭的标签页 |
| ↑ | 向上滚动 | ↑← | 左边的标签页 |
| ↓ | 向下滚动 | ↑→ | 右边的标签页 |
| →↑ | 滚到顶部 | ↑↓ | 刷新 |
| →↓ | 滚到底部 | ↑↓↑ | 强制刷新（忽略缓存） |
| ↓→↑ | 新窗口 | ↑→↓ | 关闭窗口 |

`↓→` 表示先向下、再向右，中间不松开右键。

**右键菜单：** 在 Mac 和 Linux 上，快速连按两次右键打开原来的菜单，Mac 上也可以按住 Ctrl 单击。这两个系统在按下右键时就会弹出菜单，所以第一次要先拦住。Windows 上照常单击右键即可。

**设置：** 点工具栏上的 safeMouse 图标，可以重画或去掉手势、改轨迹颜色、隐藏轨迹和动作名称、在某些网站上停用，或者恢复默认设置。

### 没反应？

- 先刷新网页。安装或更新 safeMouse 之前就打开的网页，要刷新后才生效。
- `chrome://` 页面和 Chrome 应用商店里用不了手势，这是 Chrome 的限制。
- 看看这个网站是不是在停用列表里。

还是不行的话，可以[提交 issue](https://github.com/mercer08/safeMouse/issues)。另见[隐私政策](PRIVACY.md)。

## License

[MIT](LICENSE)
