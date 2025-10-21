async function handleGetLanguage(sendResponse) {
  try {
    const language = await self.zylaStorage.getLanguage();
    sendResponse({ language });
  } catch (error) {
    sendResponse({ language: 'Turkish', error: error.message });
  }
}

async function handleTranslateText(message, sendResponse) {
  const { text, language } = message;

  try {
    const translation = await self.zylaTranslator.translateText(text, language);
    sendResponse({ success: true, translation });
  } catch (error) {
    sendResponse({ success: false, error: error.message });
  }
}

function handleMessage(message, sender, sendResponse) {
  if (message.action === 'getLanguage') {
    handleGetLanguage(sendResponse);
    return true;
  }

  if (message.action === 'translateText') {
    handleTranslateText(message, sendResponse);
    return true;
  }

  return false;
}

function initializeMessageHandler() {
  chrome.runtime.onMessage.addListener(handleMessage);
}

self.zylaMessages = {
  initializeMessageHandler,
  handleMessage
};
