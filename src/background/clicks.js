async function handleContextMenuClick(info, tab) {
  if (!self.zylaMenu.isTranslateMenuItem(info.menuItemId)) {
    return;
  }

  if (!info.selectionText) {
    return;
  }

  const selectedText = info.selectionText;

  try {
    const language = await self.zylaStorage.getLanguage();
    const translation = await self.zylaTranslator.translateText(
      selectedText,
      language
    );

    chrome.runtime.sendMessage({
      action: 'showTranslation',
      translation: translation,
      text: selectedText,
      position: { x: info.x, y: info.y }
    });
  } catch (error) {
    console.error('Translation error:', error);
  }
}

function initializeContextMenuHandler() {
  chrome.contextMenus.onClicked.addListener(handleContextMenuClick);
}

self.zylaClicks = {
  initializeContextMenuHandler,
  handleContextMenuClick
};
