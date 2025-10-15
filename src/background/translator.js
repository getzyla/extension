const API_BASE_URL = 'https://getzyla.xyz/api/translate';

async function translateText(text, targetLanguage) {
  if (!text || !text.trim()) {
    throw new Error('Text is required');
  }

  if (!targetLanguage) {
    throw new Error('Target language is required');
  }

  try {
    const requestBody = {
      text: text,
      sourceLanguage: 'en',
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
      throw new Error(`API request failed with status ${response.status}: ${errorText}`);
    }

    const result = await response.json();
    
    if (!result.translated) {
      throw new Error('Invalid response format');
    }

    return result.translated;
  } catch (error) {
    console.error('Translation error:', error);
    throw new Error(`Translation failed: ${error.message}`);
  }
}

self.zylaTranslator = {
  translateText
};
