chrome.action.onClicked.addListener((tab) => {
    if (!tab.id) return;
    // Send a message to the content script in the active tab
    chrome.tabs.sendMessage(tab.id, { type: 'collapse-carets' });
  });
  