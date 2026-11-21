# InkBlot Configuration Generator

Visual tool for customizing your InkBlot chat widget and generating installation code.

## 🚀 Quick Start

1. **Open `index.html` in a web browser** (must be served via HTTP, not file://)
2. **Adjust settings** using the form controls on the left
3. **See live preview** in the iframe on the right
4. **Copy generated code** from the tabs at the bottom

## 🎨 Features

### Form Controls
- **Core Settings**: Title, story file, auto-start
- **Animation Settings**: Thinking time, typing speed
- **Theme Colors**: Primary, background, and border colors with live preview
- **Position & Size**: Button size, max dimensions, positioning
- **Advanced**: Border radius and more

### Live Preview
Real-time preview of your configuration in an embedded iframe.

### Code Generation
Three output formats:

1. **CDN Script Tag** - Copy & paste into HTML
2. **NPM Usage** - For JavaScript projects
3. **Config Object** - Just the configuration

## 📋 Usage

### Local Development

Serve the config-generator directory:

```bash
# Using Python
cd config-generator
python -m http.server 8000

# Using Node.js (if you have http-server installed)
cd config-generator
npx http-server

# Using VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```

Then open `http://localhost:8000` in your browser.

### GitHub Pages

Deploy to GitHub Pages:

1. Push the `config-generator/` folder to your repo
2. Enable GitHub Pages in repo settings
3. Set source to main branch, `/config-generator` folder (or root if moved)
4. Access at `https://yourusername.github.io/InkChat/config-generator/`

## 🔧 How It Works

### Files

- **`index.html`** - Main UI with form controls and code display
- **`generator.js`** - Handles form updates, code generation, and iframe messaging
- **`preview.html`** - Live preview iframe that receives config updates

### Communication Flow

```
User edits form
    ↓
generator.js updates config
    ↓
├─ Update code blocks (CDN/NPM/Config)
└─ Send message to preview iframe
       ↓
   preview.html receives config
       ↓
   Initialize/update InkBlot instance
       ↓
   Display live preview
```

## 🎯 Customization

### Adding New Options

1. **Add form control** to `index.html`:
```html
<div class="form-group">
  <label for="newOption">New Option</label>
  <input type="text" id="newOption" value="default">
</div>
```

2. **Add to formElements** in `generator.js`:
```javascript
const formElements = {
  // ... existing
  newOption: document.getElementById('newOption'),
};
```

3. **Include in config** in `getConfig()`:
```javascript
function getConfig() {
  return {
    // ... existing
    newOption: formElements.newOption.value,
  };
}
```

4. **Add event listener**:
```javascript
formElements.newOption.addEventListener('input', updateConfig);
```

### Styling

The generator uses [tiny-brutalism-css](https://github.com/pruger/tiny-brutalism-css) for base styling. Custom styles are in `<style>` tags in `index.html`.

## 🐛 Troubleshooting

### Preview not working
- Ensure library is built: `npm run build:lib` in parent directory
- Check browser console for errors
- Verify files are served via HTTP (not file://)

### Code not updating
- Check browser console for JavaScript errors
- Ensure form IDs match those in `generator.js`

### Colors not previewing
- Color input must be `type="color"`
- Preview element ID must match `${colorId}Preview`

## 📝 Code Generation Templates

### CDN Template
```html
<script src="https://cdn.jsdelivr.net/npm/inkjs@2.3.2/dist/ink.min.js"></script>
<link rel="stylesheet" href="YOUR-CDN/inkblot.min.css">
<script src="YOUR-CDN/inkblot.min.js"></script>
<script>
  new InkBlot({ ...config });
</script>
```

### NPM Template
```javascript
npm install inkblot-chat inkjs

import InkBlot from 'inkblot-chat';
import 'inkblot-chat/dist/inkblot.min.css';

new InkBlot({ ...config });
```

### Config Template
```javascript
const config = { ...generatedConfig };
new InkBlot(config);
```

## 🌟 Future Enhancements

Potential additions:
- [ ] Image upload for custom avatar
- [ ] Ink story file upload/testing
- [ ] Export/import configuration as JSON
- [ ] Preset themes (dark mode, colorful, etc.)
- [ ] Advanced animation curve editor
- [ ] Mobile preview mode
- [ ] A/B testing different configurations

## 📚 Related Documentation

- [LIBRARY-README.md](../LIBRARY-README.md) - Full API documentation
- [QUICK-START.md](../QUICK-START.md) - Quick reference guide
- [IMPLEMENTATION-SUMMARY.md](../IMPLEMENTATION-SUMMARY.md) - Implementation details

---

**Happy configuring! 🎨**
