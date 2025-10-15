importScripts(
  'background/storage.js',
  'background/translator.js',
  'background/menu.js',
  'background/clicks.js',
  'background/messages.js'
);

self.zylaMenu.initializeContextMenu();
self.zylaClicks.initializeContextMenuHandler();
self.zylaMessages.initializeMessageHandler();
