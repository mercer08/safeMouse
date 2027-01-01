async function switchTab(tab, step) {
  const tabs = await chrome.tabs.query({ windowId: tab.windowId });
  const i = tabs.findIndex((t) => t.id === tab.id);
  await chrome.tabs.update(tabs[(i + step + tabs.length) % tabs.length].id, { active: true });
}

const ACTIONS = {
  back: (tab) => chrome.tabs.goBack(tab.id),
  forward: (tab) => chrome.tabs.goForward(tab.id),
  reload: (tab) => chrome.tabs.reload(tab.id),
  hardReload: (tab) => chrome.tabs.reload(tab.id, { bypassCache: true }),
  closeTab: (tab) => chrome.tabs.remove(tab.id),
  reopenTab: () => chrome.sessions.restore(),
  leftTab: (tab) => switchTab(tab, -1),
  rightTab: (tab) => switchTab(tab, 1),
  newWindow: (tab) => chrome.windows.create({ incognito: tab.incognito }),
  closeWindow: (tab) => chrome.windows.remove(tab.windowId),
};

chrome.runtime.onMessage.addListener((action, sender) => {
  if (!sender.tab || !Object.hasOwn(ACTIONS, action)) return;
  // 没有上一页、没有可恢复的标签页时 API 会报错，属于正常情况。
  ACTIONS[action](sender.tab).catch((e) => console.debug(action, e.message));
});

// 首次安装时打开设置页，说明右键菜单要连按两次。
chrome.runtime.onInstalled.addListener(({ reason }) => {
  if (reason === "install") chrome.runtime.openOptionsPage();
});

chrome.action.onClicked.addListener(() => chrome.runtime.openOptionsPage());
