# Auto-Dark Mode 🌙 Chrome Extension

A Chrome extension that forces dark mode on any website with one click using CSS injection.

## Features

- 🌙 **One-click dark mode** - Toggle dark mode on any website instantly
- 🎨 **CSS injection** - Applies dark mode styles using CSS with `!important` flags
- 💾 **Persistent state** - Remembers your preference across browser sessions
- 🚀 **Fast & lightweight** - Minimal performance impact
- 🎯 **Works everywhere** - Compatible with all websites

## Installation

### From Source (Developer Mode)

1. **Download or clone this repository**
   ```bash
   cd /Users/shawandarshan/Documents/Website
   ```

2. **Open Chrome Extensions Page**
   - Open Google Chrome
   - Navigate to `chrome://extensions/`
   - Or go to Menu (⋮) → More Tools → Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the Extension**
   - Click "Load unpacked"
   - Select the folder containing the extension files (`/Users/shawandarshan/Documents/Website`)
   - The extension should now appear in your extensions list

5. **Pin the Extension (Optional)**
   - Click the puzzle icon (🧩) in Chrome's toolbar
   - Find "Auto-Dark Mode 🌙" and click the pin icon to keep it visible

## Usage

1. **Navigate to any website** you want to apply dark mode to

2. **Click the extension icon** in your Chrome toolbar

3. **Toggle the switch** to enable/disable dark mode

4. The dark mode will be applied immediately to the current tab

## How It Works

The extension uses CSS injection to force dark mode on websites:

- **Content Script**: Injects CSS styles with `!important` flags to override website styles
- **Storage API**: Saves your dark mode preference using Chrome's storage API
- **Message Passing**: Communicates between popup and content script to toggle dark mode

## File Structure

```
Website/
├── manifest.json       # Extension configuration
├── content.js          # Content script that injects CSS
├── popup.html          # Extension popup UI
├── popup.css           # Popup styling
├── popup.js            # Popup logic
├── icons/              # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md           # This file
```

## Creating Icons

The extension requires icons in the `icons/` directory. You can:

1. **Create your own icons** (16x16, 48x48, 128x128 pixels) with a moon/night theme
2. **Use online icon generators** like:
   - [Favicon.io](https://favicon.io/)
   - [Icon Generator](https://www.favicon-generator.org/)
3. **Temporary solution**: Create simple placeholder PNG files or the extension will show a default icon

## Customization

You can customize the dark mode colors by editing `content.js`:

- Background colors: Change `#1a1a1a` to your preferred dark background
- Text colors: Change `#e0e0e0` to your preferred light text color
- Link colors: Adjust `#4a9eff` for link colors
- Input fields: Modify `#2a2a2a` for input backgrounds

## Troubleshooting

- **Dark mode not applying?**
  - Refresh the page after toggling
  - Make sure the extension is enabled in `chrome://extensions/`

- **Extension icon not showing?**
  - Add icon files to the `icons/` directory (see "Creating Icons" above)

- **Styles not working on some sites?**
  - Some websites use very specific CSS that may require additional overrides
  - You can add more CSS rules to `content.js` if needed

## Permissions

The extension requires:
- `activeTab`: To inject CSS into the current tab
- `storage`: To save your dark mode preference
- `<all_urls>`: To work on all websites

## License

This project is open source and available for personal and commercial use.

## Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.

---

**Enjoy your dark mode browsing! 🌙**

