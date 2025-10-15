const CONTEXT_MENU_ID = 'translateText';
const CONTEXT_MENU_TITLE = 'Translate';
const CONTEXT_MENU_CONTEXTS = ['selection'];

function createContextMenu() {
  chrome.contextMenus.create({
    id: CONTEXT_MENU_ID,
    title: CONTEXT_MENU_TITLE,
    contexts: CONTEXT_MENU_CONTEXTS
  });
}

function initializeContextMenu() {
  chrome.runtime.onInstalled.addListener(() => {
    createContextMenu();
  });
}

function isTranslateMenuItem(menuItemId) {
  return menuItemId === CONTEXT_MENU_ID;
}

self.zylaMenu = {
  initializeContextMenu,
  isTranslateMenuItem,
  CONTEXT_MENU_ID
};
