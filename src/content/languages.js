async function loadLanguages() {
  try {
    const response = await fetch(chrome.runtime.getURL('src/languages.json'));
    const languages = await response.json();
    return languages;
  } catch (error) {
    console.error('Languages could not be loaded:', error);
    return [];
  }
}

async function getLanguageCode(languageName) {
  const languages = await loadLanguages();
  const language = languages.find((l) => l.name === languageName);
  return language ? language.code : null;
}

async function populateLanguageSelect(selectElement, currentLanguage) {
  const languages = await loadLanguages();
  
  if (languages.length === 0) {
    return;
  }

  selectElement.innerHTML = '';

  const trOption = languages.find((l) => l.code === 'tr');
  const enOption = languages.find((l) => l.code === 'en');

  if (trOption) {
    const option = document.createElement('option');
    option.value = trOption.code;
    option.textContent = trOption.name;
    selectElement.appendChild(option);
  }

  if (enOption) {
    const option = document.createElement('option');
    option.value = enOption.code;
    option.textContent = enOption.name;
    selectElement.appendChild(option);
  }

  languages.forEach((lang) => {
    if (lang.code !== 'tr' && lang.code !== 'en') {
      const option = document.createElement('option');
      option.value = lang.code;
      option.textContent = lang.name;
      selectElement.appendChild(option);
    }
  });

  if (currentLanguage) {
    selectElement.value = currentLanguage;
  }
}

window.zylaLanguages = {
  loadLanguages,
  populateLanguageSelect,
  getLanguageCode
};