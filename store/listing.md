# Chrome Web Store listing

Copy each field into the developer dashboard. The name and short summary come from the extension package.

## Store listing

- Category: Tools
- Default language: English. Add Chinese (Simplified) as a second language.
- Store icon: `icons/128.png`
- Small promo tile: `store/promo-440x280.png`
- Screenshots: `store/screenshots/en/` and `store/screenshots/zh_CN/`
- Homepage URL: https://github.com/mercer08/safeMouse
- Support URL: https://github.com/mercer08/safeMouse/issues

### Description (English)

Hold the right mouse button, draw a line, and Chrome goes back, closes the tab, reloads the page and more.

safeMouse does one thing and keeps it simple:

• No telemetry, no data collection, no network requests
• Everything runs on your device, and your settings stay there
• No account, no ads
• Open code, with nothing minified

Default gestures:
← Back
→ Forward
↑ ↓ Scroll up or down
→↑ →↓ Scroll to the top or bottom
↓→ Close tab
←↑ Reopen closed tab
↑← ↑→ Previous or next tab
↑↓ Reload
↑↓↑ Reload without cache
↓→↑ New window
↑→↓ Close window

In the settings you can draw your own gestures, change the trail color, and turn gestures off on chosen sites.

Good to know:
• On macOS and Linux, right-click twice quickly to open the normal right-click menu. If you prefer a single click, set gestures to work only while you hold Option or Alt.
• After installing, refresh pages that were already open.
• Chrome does not let extensions run on chrome:// pages or the Chrome Web Store, so gestures don't work there.

Source code: https://github.com/mercer08/safeMouse

### Description (简体中文)

按住鼠标右键画一条线，就能后退、关闭标签页、刷新网页。

safeMouse 只做手势这一件事：

• 无遥测，无上报，不联网
• 全本地运行，设置只存在你的电脑上
• 没有账号，没有广告
• 代码公开，没有压缩或混淆

默认手势：
← 后退
→ 前进
↑ ↓ 向上、向下滚动
→↑ →↓ 滚到顶部、底部
↓→ 关闭标签页
←↑ 恢复关闭的标签页
↑← ↑→ 左边、右边的标签页
↑↓ 刷新
↑↓↑ 强制刷新
↓→↑ 新窗口
↑→↓ 关闭窗口

在设置里可以画自己的手势、改轨迹颜色，也可以在某些网站上停用。

使用提示：
• 在 Mac 和 Linux 上，快速连按两次右键可以打开原来的右键菜单。想单击就打开，可以设置成按住 Option 或 Alt 才画手势。
• 刚装好时，已经打开的网页要刷新一次。
• Chrome 不允许扩展在 chrome:// 页面和应用商店里运行，所以这些页面用不了手势。

源代码：https://github.com/mercer08/safeMouse

## Privacy practices

**Single purpose**

Lets the user control the browser with mouse gestures: holding the right mouse button and drawing a shape runs an action such as going back, scrolling, or closing a tab.

**Justification: sessions**

Used only for the "Reopen closed tab" gesture, which calls chrome.sessions.restore().

**Justification: storage**

Saves the user's settings (gestures, whether a key must be held, trail options, disabled sites) on the device with chrome.storage.local.

**Justification: host permissions (content script on all URLs)**

A gesture can be drawn on any page, so the content script has to listen for right-button mouse input on every page, including frames. It does not read page content for any other purpose, store it, or send it anywhere. Users can turn it off for chosen sites.

**Remote code:** No, I am not using remote code.

**Data usage:** Leave every data type unchecked, then tick the three certification boxes.

**Privacy policy URL:** https://github.com/mercer08/safeMouse/blob/main/PRIVACY.md
