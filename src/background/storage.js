const STORAGE_KEY_LANGUAGE = 'targetLanguage';

async function getLanguage() {
  const result = await chrome.storage.sync.get([STORAGE_KEY_LANGUAGE]);
  return result[STORAGE_KEY_LANGUAGE] || 'tr';
}

self.zylaStorage = {
  getLanguage
};
