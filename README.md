![](https://www.upload.ee/image/18705799/Zyla_Extension_Banner.png)

# Zyla Extension

Zyla is an AI-powered browser extension that provides instant, seamless translation of selected text on any web page. Designed for users who need quick and accurate translations while browsing, Zyla integrates directly into your browser with context menu support and an intuitive translation interface.

## Installation

### From Chrome Web Store

1. Visit the [Chrome Web Store](https://chromewebstore.google.com/) and search for "Zyla".
2. Click "Add to Chrome" to install the extension.
3. The Zyla icon will appear in your browser toolbar.

### From Source Code

1. Clone the repository:
   ```bash
   git clone https://github.com/getzyla/extension.git
   ```

2. Open your browser and navigate to the Extensions page:
   - Chrome: `chrome://extensions/`
   - Enable "Developer mode" in the top right corner.

3. Click "Load unpacked" and select the cloned `extension` folder.

4. The extension will be installed and ready to use.

## Usage

1. Browse any website and select text you want to translate.
2. Either:
   - Click the "Translate" button that appears near the selection, or
   - Right-click and select "Translate" from the context menu.
3. The translation box will appear with the translated text.
4. Change the target language using the dropdown in the box.
5. Click "Copy" to copy the translation to your clipboard.

## Requirements

- **Browser**: Chrome 88+ or any Chromium-based browser supporting Manifest V3.
- **Permissions**: The extension requires access to active tabs, storage, scripting, context menus, and text-to-speech for full functionality.
- **Internet**: Required for translation API calls (connects to `https://getzyla.xyz`).

## Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Commit your changes: `git commit -m 'Add some feature'`.
4. Push to the branch: `git push origin feature/your-feature`.
5. Open a Pull Request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for full details.

Made with ❤️ by [Pimatis](https://github.com/Pimatis)
