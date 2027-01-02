# safeMouse

**English** | [简体中文](README.zh-CN.md)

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

Prefer a single right-click on macOS or Linux? Turn on **Only draw while holding Option** (Alt on Linux) in the settings. Gestures then need Option or Alt plus the right button, and a plain right-click opens the menu right away.

### Settings

Click the safeMouse icon in the toolbar. You can:

- choose whether gestures need Option or Alt held down (macOS and Linux)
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

## License

[MIT](LICENSE)
