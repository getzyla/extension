const BUTTON_STYLES = {
  position: 'absolute',
  zIndex: '10000'
};

let translateButton = null;

function createTranslateButton(selection, onClickCallback) {
  if (translateButton) {
    translateButton.remove();
  }

  translateButton = document.createElement('button');
  translateButton.textContent = 'Translate';
  translateButton.className = 'zyla-btn zyla-btn-primary';

  Object.assign(translateButton.style, BUTTON_STYLES);

  const range = selection.getRangeAt(0);
  const rect = range.getBoundingClientRect();

  translateButton.style.left = `${rect.left + window.scrollX}px`;
  translateButton.style.top = `${rect.top + window.scrollY}px`;

  translateButton.addEventListener('click', () => {
    const text = selection.toString().trim();
    if (text && onClickCallback) {
      onClickCallback(text);
    }
  });

  document.body.appendChild(translateButton);

  const buttonHeight = translateButton.offsetHeight;
  translateButton.style.top = `${rect.top + window.scrollY - buttonHeight - 5}px`;
}

function hideTranslateButton() {
  if (translateButton) {
    translateButton.remove();
    translateButton = null;
  }
}

function getTranslateButton() {
  return translateButton;
}

window.zylaButton = {
  createTranslateButton,
  hideTranslateButton,
  getTranslateButton
};
