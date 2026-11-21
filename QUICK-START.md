# InkBlot Quick Reference

## 🚀 Quick Start (Choose One Method)

### 1️⃣ CDN - Simplest (Just Copy & Paste)
```html
<script src="https://cdn.jsdelivr.net/npm/inkjs@2.3.2/dist/ink.min.js"></script>
<link rel="stylesheet" href="YOUR-CDN-URL/inkblot.min.css">
<script src="YOUR-CDN-URL/inkblot.min.js"></script>
<script>
  new InkBlot({ inkFile: 'story.json', title: 'My Bot' });
</script>
```

### 2️⃣ NPM - For Modern Projects
```bash
npm install inkblot-chat inkjs
```
```javascript
import InkBlot from 'inkblot-chat';
import 'inkblot-chat/dist/inkblot.min.css';
new InkBlot({ inkFile: 'story.json' });
```

### 3️⃣ Local Build - For Development
```bash
npm run build:lib
```
Then use `dist/inkblot.min.js` and `dist/inkblot.min.css`

---

## 📝 Minimal Configuration
```javascript
new InkBlot({
  inkFile: 'story.json',    // Required: your Ink story
  title: 'My Chat Bot',     // Optional: chat title
  autoStart: false          // Optional: open automatically
});
```

---

## 🎨 Custom Theme
```javascript
new InkBlot({
  inkFile: 'story.json',
  theme: {
    primaryColor: '#3498db',      // Buttons, scrollbar
    backgroundColor: '#ffffff',   // Chat background
    borderColor: '#2c3e50'       // Borders
  }
});
```

---

## 📍 Custom Position
```javascript
new InkBlot({
  inkFile: 'story.json',
  position: {
    bottom: '20px',    // Distance from bottom
    right: '20px',     // Distance from right
    left: 'auto',      // Or position from left
    top: 'auto'        // Or position from top
  }
});
```

---

## 🎬 With Callbacks
```javascript
const bot = new InkBlot({
  inkFile: 'story.json',
  callbacks: {
    onOpen: (bot) => console.log('Opened'),
    onChoice: (choice, bot) => console.log('User chose:', choice.text),
    onComplete: (bot) => console.log('Story ended')
  }
});
```

---

## 🎮 Control Methods
```javascript
const bot = new InkBlot({ inkFile: 'story.json' });

bot.open();      // Open chat window
bot.close();     // Close to button
bot.restart();   // Restart conversation
bot.destroy();   // Remove completely
```

---

## 🛠️ Configuration Generator

**Use the visual tool at:** `config-generator/index.html`

1. Adjust settings with form controls
2. See live preview
3. Copy generated code

---

## 📦 Project Structure After Implementation

```
InkChat/
├── src/
│   ├── inkblot.js         ← Main library (NEW!)
│   ├── demo.js            ← Demo usage (NEW!)
│   └── inkblot.css        ← Themed CSS (UPDATED!)
├── config-generator/      ← Visual configurator (NEW!)
├── dist/                  ← Built files (npm run build:lib)
│   ├── inkblot.min.js
│   └── inkblot.min.css
├── webpack.lib.js         ← Library build config (NEW!)
├── LIBRARY-README.md      ← Full documentation (NEW!)
└── package.json           ← Updated for npm (UPDATED!)
```

---

## ⚡ Build Commands

```bash
npm run build:lib    # Build library → dist/
npm run build        # Build demo
npm run dev          # Dev server (port 50)
npm run clean        # Clean dist/
```

---

## 📚 Full Documentation

- **[LIBRARY-README.md](LIBRARY-README.md)** - Complete API reference
- **[IMPLEMENTATION-SUMMARY.md](IMPLEMENTATION-SUMMARY.md)** - What was built
- **[config-generator/](config-generator/)** - Visual configuration tool

---

## ✅ What You Can Do Now

1. ✨ **Use the library** in any website (CDN or npm)
2. 🎨 **Customize everything** (colors, position, animations)
3. 🔧 **Generate config** with visual tool
4. 📦 **Publish to npm** when ready
5. 🌐 **Host on CDN** (jsDelivr/unpkg)
6. 🎯 **Control programmatically** with API methods
7. 📝 **React to events** with callbacks

---

## 🎯 Publishing Checklist

When ready to publish:

- [ ] Test library locally (`npm link`)
- [ ] Update version in package.json
- [ ] Run `npm run build:lib`
- [ ] Test dist files in example
- [ ] Create git tag for version
- [ ] Run `npm publish`
- [ ] Update README with CDN URLs
- [ ] Deploy config generator to GitHub Pages

---

## 💡 Pro Tips

1. **Use the config generator** - Saves time and shows all options
2. **Check browser console** - Callbacks log useful info
3. **Test with reduced motion** - Ensures accessibility
4. **Keep Ink files separate** - Don't bundle large stories
5. **Use callbacks** - Track user choices for analytics

---

**Need help?** Check [LIBRARY-README.md](LIBRARY-README.md) for complete documentation!
