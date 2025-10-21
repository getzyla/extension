const BOX_STYLES = {
  zIndex: '10001',
  maxWidth: '320px',
  fontSize: '14px'
};

const TEXT_STYLES = {
  fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
  fontSize: '15px',
  lineHeight: '1.4'
};

let translationBox = null;
let translationTextElement = null;
let spinnerElement = null;
let selectedText = '';
let currentLanguage = 'Turkish';
let outsideClickHandler = null;
let contextMenuPosition = null;

function createTranslationBox() {
  if (translationBox) {
    translationBox.remove();
  }

  translationBox = document.createElement('div');
  translationBox.className = 'zyla-card zyla-position-absolute zyla-shadow';
  Object.assign(translationBox.style, BOX_STYLES);

  const cardBody = document.createElement('div');
  cardBody.className = 'zyla-card-body zyla-p-3';

  spinnerElement = createSpinner();
  cardBody.appendChild(spinnerElement);

  translationTextElement = createTranslationText();
  cardBody.appendChild(translationTextElement);

  const selectContainer = createLanguageSelect();
  cardBody.appendChild(selectContainer);

  const copyButton = createCopyButton();
  cardBody.appendChild(copyButton);

  translationBox.appendChild(cardBody);

  positionTranslationBox();
  document.body.appendChild(translationBox);

  attachOutsideClickHandler();
}

function createSpinner() {
  const spinner = document.createElement('div');
  spinner.className =
    'zyla-spinner-border zyla-spinner-border-sm zyla-text-primary zyla-d-none zyla-mx-auto zyla-mb-2';
  spinner.setAttribute('role', 'status');
  return spinner;
}

function createTranslationText() {
  const text = document.createElement('p');
  text.className = 'zyla-card-text zyla-mb-3';
  Object.assign(text.style, TEXT_STYLES);
  return text;
}

function createLanguageSelect() {
  const selectContainer = document.createElement('div');
  selectContainer.className = 'zyla-mb-3';

  const select = document.createElement('select');
  select.className = 'zyla-form-select zyla-form-select-sm';

  window.zylaLanguages.populateLanguageSelect(select, currentLanguage);

  select.addEventListener('change', async () => {
    currentLanguage = select.value;
    await window.zylaMessaging.setLanguage(currentLanguage);
    await retranslate();
  });

  selectContainer.appendChild(select);
  return selectContainer;
}

function createCopyButton() {
  const button = document.createElement('button');
  button.className = 'zyla-btn zyla-btn-success zyla-btn-sm zyla-w-100';
  button.textContent = 'Copy';

  button.addEventListener('click', () => {
    navigator.clipboard
      .writeText(translationTextElement.textContent)
      .then(() => {
        button.textContent = 'Copied!';
        button.classList.remove('btn-success');
        button.classList.add('btn-success');

        setTimeout(() => {
          button.textContent = 'Copy';
          button.classList.remove('btn-warning');
          button.classList.add('btn-success');
        }, 2000);
      });
  });

  return button;
}

function positionTranslationBox() {
  if (contextMenuPosition) {
    translationBox.style.left = `${contextMenuPosition.x}px`;
    translationBox.style.top = `${contextMenuPosition.y}px`;
  } else {
    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
      const rect = selection.getRangeAt(0).getBoundingClientRect();
      translationBox.style.left = `${rect.left + window.scrollX}px`;
      translationBox.style.top = `${rect.bottom + window.scrollY + 5}px`;
    }
  }
}

function attachOutsideClickHandler() {
  if (outsideClickHandler) {
    document.removeEventListener('click', outsideClickHandler);
  }

  outsideClickHandler = (e) => {
    const translateButton = window.zylaButton.getTranslateButton();
    if (
      translationBox &&
      !translationBox.contains(e.target) &&
      e.target !== translateButton
    ) {
      hideTranslationBox();
    }
  };

  document.addEventListener('click', outsideClickHandler);
}

function showSpinner() {
  if (spinnerElement) {
    spinnerElement.classList.remove('zyla-d-none');
  }

  if (translationTextElement) {
    translationTextElement.classList.add('zyla-d-none');
  }
}

function hideSpinner() {
  if (spinnerElement) {
    spinnerElement.classList.add('zyla-d-none');
  }

  if (translationTextElement) {
    translationTextElement.classList.remove('zyla-d-none');
  }
}

async function showTranslation(text) {
  selectedText = text;
  createTranslationBox();
  showSpinner();

  const response = await window.zylaMessaging.translateTextRequest(
    text,
    currentLanguage
  );

  hideSpinner();

  if (response.success) {
    translationTextElement.textContent = response.translation;
  } else {
    console.error('Translation error:', response.error);
    translationTextElement.textContent = 'Translation error: ' + response.error;
  }
}

async function retranslate() {
  if (!selectedText) {
    return;
  }

  showSpinner();

  try {
    const response = await window.zylaMessaging.translateTextRequest(
      selectedText,
      currentLanguage
    );

    if (response.success) {
      translationTextElement.textContent = response.translation;
    } else {
      alert('Translation error: ' + response.error);
    }
  } catch (error) {
    console.error('Translation error:', error);
    translationTextElement.textContent = 'Translation error: ' + error.message;
  } finally {
    hideSpinner();
  }
}

function hideTranslationBox() {
  if (translationBox) {
    translationBox.remove();
    translationBox = null;
  }

  if (outsideClickHandler) {
    document.removeEventListener('click', outsideClickHandler);
    outsideClickHandler = null;
  }

  translationTextElement = null;
  spinnerElement = null;
  selectedText = '';
  contextMenuPosition = null;
}

function showTranslationFromMessage(translation, text, position) {
  selectedText = text;
  contextMenuPosition = position;
  createTranslationBox();
  translationTextElement.textContent = translation;
}

function setCurrentLanguage(language) {
  currentLanguage = language;
}

window.zylaBox = {
  showTranslation,
  hideTranslationBox,
  showTranslationFromMessage,
  setCurrentLanguage
};
