(async function () {
  const link = document.createElement('link');
  link.href = chrome.runtime.getURL('src/content/styles.css');
  link.rel = 'stylesheet';
  document.head.appendChild(link);

  const language = await window.zylaMessaging.getLanguage();
  window.zylaBox.setCurrentLanguage(language);

  window.zylaSelection.initializeSelectionHandler();

  chrome.runtime.onMessage.addListener((message) => {
    if (message.action === 'showTranslation') {
      window.zylaBox.showTranslationFromMessage(
        message.translation,
        message.text,
        message.position
      );
    }
  });
})();
