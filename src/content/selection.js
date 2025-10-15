function initializeSelectionHandler() {
  document.addEventListener('selectionchange', handleSelectionChange);
}

function handleSelectionChange() {
  const selection = window.getSelection();
  
  if (shouldShowTranslateButton(selection)) {
    const onTranslateClick = (text) => {
      window.zylaBox.showTranslation(text);
    };
    
    window.zylaButton.createTranslateButton(selection, onTranslateClick);
  } else {
    window.zylaButton.hideTranslateButton();
    window.zylaBox.hideTranslationBox();
  }
}

function shouldShowTranslateButton(selection) {
  return selection.rangeCount > 0 && selection.toString().trim();
}

window.zylaSelection = {
  initializeSelectionHandler
};