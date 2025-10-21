const API_BASE_URL = 'https://getzyla.xyz/api/translate';

const MAX_TEXT_LENGTH = 5000;

async function loadTranslateLanguages() {
  try {
    const response = await fetch(chrome.runtime.getURL('src/languages.json'));
    const languages = await response.json();
    return languages;
  } catch (error) {
    console.error('Languages could not be loaded:', error);
    return [];
  }
}

async function validateInput(text, sourceLanguage, targetLanguage) {
  if (!text || typeof text !== 'string' || text.trim().length === 0) {
    throw new Error('Text is required and must be a non-empty string');
  }

  if (/^\s+$/.test(text)) {
    throw new Error('Text cannot contain only whitespace');
  }

  if (text.length > MAX_TEXT_LENGTH) {
    throw new Error('Text is too long (max 5000 characters)');
  }

  if (!targetLanguage) {
    throw new Error('Target language is required');
  }

  const languages = await loadTranslateLanguages();
  const validLanguages = languages.map((lang) => lang.code);

  if (!validLanguages.includes(sourceLanguage)) {
    throw new Error('Invalid source language');
  }

  if (!validLanguages.includes(targetLanguage)) {
    throw new Error('Invalid target language');
  }
}

async function translateText(text, targetLanguage, sourceLanguage = 'en') {
  await validateInput(text, sourceLanguage, targetLanguage);

  try {
    const requestBody = {
      text: text,
      sourceLanguage: sourceLanguage,
      targetLanguage: targetLanguage
    };

    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API error response:', errorText);
      throw new Error(
        `API request failed with status ${response.status}: ${errorText}`
      );
    }

    const result = await response.json();

    if (!result.translated) {
      throw new Error('Invalid response format');
    }

    const sanitized = result.translated
      .toString()
      .replace(/<[^>]*>/g, '')
      .trim();

    return sanitized;
  } catch (error) {
    console.error('Translation error:', error);
    throw new Error(`Translation failed: ${error.message}`);
  }
}

self.zylaTranslator = {
  translateText
};
