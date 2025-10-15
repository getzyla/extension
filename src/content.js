(async function() {
// Load custom styles instead of Bootstrap to avoid conflicts
const link = document.createElement('link');
link.href = chrome.runtime.getURL('src/content/styles.css');
link.rel = 'stylesheet';
document.head.appendChild(link);

const language = await window.zylaMessaging.getLanguage();
window.zylaBox.setCurrentLanguage(language);

window.zylaSelection.initializeSelectionHandler();

  // Listen for messages from background script
  chrome.runtime.onMessage.addListener((message) => {
    if (message.action === 'showTranslation') {
      // For context menu translations, show the translation directly
      window.zylaBox.showTranslationFromMessage(message.translation, message.text);
    }
  });
})();