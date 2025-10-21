async function getLanguage() {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage({ action: 'getLanguage' }, (response) => {
      resolve(response.language || 'Turkish');
    });
  });
}

async function setLanguage(language) {
  return await chrome.storage.sync.set({ targetLanguage: language });
}

async function translateTextRequest(text, language) {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage(
      { action: 'translateText', text: text, language: language },
      (response) => {
        resolve(response);
      }
    );
  });
}

window.zylaMessaging = {
  getLanguage,
  setLanguage,
  translateTextRequest
};
