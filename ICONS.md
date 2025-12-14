# Icon Creation Guide

The extension requires three icon sizes:
- `icon16.png` - 16x16 pixels (toolbar icon)
- `icon48.png` - 48x48 pixels (extension management page)
- `icon128.png` - 128x128 pixels (Chrome Web Store)

## Icon Theme

The icons feature a **neon-style browser window with wrench and gear** design, representing the customization capabilities of the Page Customizer extension. The design uses a vibrant neon glow effect with a gradient from magenta/purple to blue on a black background.

## Generating Icons

### Using the Python Script

The easiest way to generate icons is using the included Python script:

```bash
python3 generate_icons.py
```

This will automatically generate all three required icon sizes in the `icons/` directory.

**Requirements:**
- Python 3
- Pillow library: `pip3 install Pillow`

### Manual Icon Creation

If you prefer to create icons manually:

1. Create a 128x128 pixel image with:
   - Black background
   - Browser window outline with rounded corners
   - Three window control dots on the top bar
   - Content placeholders inside (rectangle and text lines)
   - Wrench and gear tools in the bottom-right corner
   - Neon glow effect with magenta-to-blue gradient

2. Export as PNG

3. Resize to create 16x16, 48x48, and 128x128 versions

4. Save as `icon16.png`, `icon48.png`, and `icon128.png` in the `icons/` folder

## Icon Design Elements

- **Browser Window**: Rectangular outline with rounded corners, representing web pages
- **Window Controls**: Three dots on the top bar (close, minimize, maximize)
- **Content Placeholders**: Rectangle (left) and text lines (right) showing page content
- **Wrench & Gear**: Tools in the bottom-right corner, symbolizing customization
- **Neon Glow**: Luminous effect with gradient from magenta/purple to blue
- **Background**: Solid black for high contrast
