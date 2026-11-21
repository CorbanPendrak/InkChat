# InkBlot

[![npm version](https://img.shields.io/npm/v/inkblot-chat.svg)](https://www.npmjs.com/package/inkblot-chat)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Interactive Ink-powered chat widget for websites. Create engaging conversational experiences using the [Ink narrative scripting language](https://www.inklestudios.com/ink/).

## Features

✨ **Easy Integration** - Simple script tag or npm installation  
🎨 **Fully Customizable** - Colors, animations, positioning, and more  
📱 **Responsive** - Works great on desktop and mobile  
♿ **Accessible** - Respects prefers-reduced-motion  
🎭 **Interactive** - Powered by Ink's branching narrative engine  
⚡ **Lightweight** - Minimal dependencies  

## Quick Start

### CDN (Easiest)

Add these tags to your HTML:

```html
<!-- 1. Include InkJS library -->
<script src="https://cdn.jsdelivr.net/npm/inkjs@2.3.2/dist/ink.min.js"></script>

<!-- 2. Include InkBlot CSS -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/inkblot-chat@1.0.0/dist/inkblot.min.css">

<!-- 3. Include InkBlot JS -->
<script src="https://cdn.jsdelivr.net/npm/inkblot-chat@1.0.0/dist/inkblot.min.js"></script>

<!-- 4. Initialize with your story -->
<script>
  new InkBlot({
    inkFile: 'path/to/your/story.json',
    title: 'My Chat Bot',
    autoStart: false
  });
</script>
```

### NPM

```bash
npm install inkblot-chat inkjs
```

```javascript
import InkBlot from 'inkblot-chat';
import 'inkblot-chat/dist/inkblot.min.css';

const inkblot = new InkBlot({
  inkFile: 'story.json',
  title: 'My Chat Bot',
  autoStart: false
});
```

## Configuration Generator

Use our [interactive configuration generator](./config-generator/index.html) to visually customize your InkBlot widget and generate the code automatically!

## Configuration Options

### Core Settings

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `inkFile` | string | `null` | Path to your .ink or .json story file (required if no storyContent) |
| `storyContent` | object | `null` | Pre-loaded Ink story JSON object |
| `container` | string | `null` | CSS selector for container (defaults to body) |
| `title` | string | `'InkBlot'` | Title displayed in chat header |
| `autoStart` | boolean | `false` | Whether to open chat automatically on load |

### Animation Settings

```javascript
animations: {
  thinkingTime: 1,          // Seconds avatar "thinks" before messages
  charsPerSecond: 30,       // Typing speed for messages
  randomizeEnd: 2,          // Cycles to randomize characters at end
  randomizeEndSize: 2       // Number of characters to randomize
}
```

### Theme Settings

```javascript
theme: {
  primaryColor: '#000000',      // Primary UI color
  backgroundColor: '#ffffff',   // Background color
  borderColor: '#000000',       // Border color
  borderRadius: '8px',          // Border radius
  shadowColor: '#000000'        // Shadow color
}
```

### Position Settings

```javascript
position: {
  bottom: '16px',    // Distance from bottom
  right: '16px',     // Distance from right
  left: 'auto',      // Distance from left
  top: 'auto'        // Distance from top
}
```

### Dimension Settings

```javascript
dimensions: {
  buttonSize: '75px',         // Chat button size
  maxWidth: '500px',          // Max width when expanded
  maxHeight: '500px',         // Max height when expanded
  mobileMaxWidth: '90vw',     // Max width on mobile
  mobileMaxHeight: '90vh'     // Max height on mobile
}
```

### Callbacks

```javascript
callbacks: {
  onOpen: (instance) => {},           // Called when chat opens
  onClose: (instance) => {},          // Called when chat closes
  onChoice: (choice, instance) => {}, // Called when user selects choice
  onComplete: (instance) => {},       // Called when story ends
  onError: (message, error, instance) => {} // Called on error
}
```

### Accessibility

```javascript
accessibility: {
  respectReducedMotion: true  // Respect user's motion preferences
}
```

## Full Configuration Example

```javascript
const inkblot = new InkBlot({
  // Core
  inkFile: 'story.json',
  title: 'Customer Support',
  autoStart: false,
  
  // Animations
  animations: {
    thinkingTime: 1.5,
    charsPerSecond: 40
  },
  
  // Theme
  theme: {
    primaryColor: '#3498db',
    backgroundColor: '#ffffff',
    borderColor: '#2c3e50',
    borderRadius: '12px'
  },
  
  // Position
  position: {
    bottom: '20px',
    right: '20px'
  },
  
  // Dimensions
  dimensions: {
    buttonSize: '80px',
    maxWidth: '600px',
    maxHeight: '700px'
  },
  
  // Callbacks
  callbacks: {
    onOpen: () => console.log('Chat opened'),
    onChoice: (choice) => {
      // Track user choices with analytics
      analytics.track('chat_choice', { text: choice.text });
    },
    onComplete: () => {
      console.log('Conversation completed');
    }
  }
});
```

## API Methods

After creating an InkBlot instance, you can use these methods:

### `open()`
Opens the chat window.

```javascript
inkblot.open();
```

### `close()`
Closes the chat window (returns to button state).

```javascript
inkblot.close();
```

### `restart()`
Restarts the story from the beginning.

```javascript
inkblot.restart();
```

### `destroy()`
Completely removes the widget from the page and cleans up resources.

```javascript
inkblot.destroy();
```

## Creating Ink Stories

InkBlot uses [Ink](https://www.inklestudios.com/ink/) for story content. Here's a simple example:

```ink
# title: Customer Support Bot
# author: Your Name

Hello! How can I help you today?

+ I have a question about pricing
  Our pricing starts at $9.99/month.
  -> END
  
+ I need technical support
  I'd be happy to help with that!
  What seems to be the problem?
  
  ++ My app won't load
     Let's troubleshoot that. Have you tried restarting?
     -> END
     
  ++ I'm getting an error
     Can you describe the error message?
     -> END
```

### Ink Tags Support

InkBlot supports several special tags:

- `# IMAGE: url` - Display an image
- `# AUDIO: url` - Play audio
- `# AUDIOLOOP: url` - Play looping background audio
- `# LINK: url` - Navigate to URL
- `# LINKOPEN: url` - Open URL in new tab
- `# CLASS: className` - Add CSS class to message
- `# CLEAR` - Clear all messages
- `# RESTART` - Restart the story

### Compiling Ink Stories

#### Option 1: Use Pre-compiled JSON
Use the [Inky editor](https://github.com/inkle/inky) to export your story as JSON.

#### Option 2: Compile with inklecate
```bash
npm install -g inklecate
inklecate story.ink -o story.json
```

#### Option 3: Runtime Compilation
InkBlot can compile .ink files at runtime if you include the full inkjs library:

```html
<script src="https://cdn.jsdelivr.net/npm/inkjs@2.3.2/dist/ink-full.min.js"></script>
```

## Styling Customization

InkBlot uses CSS variables for easy theming. You can override these in your CSS:

```css
.inkblot-container {
  --inkblot-primary-color: #3498db;
  --inkblot-bg-color: #ffffff;
  --inkblot-border-color: #2c3e50;
  --inkblot-border-radius: 12px;
  --inkblot-button-size: 80px;
  --inkblot-max-width: 600px;
  --inkblot-thinking-time: 1.5s;
}
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development

```bash
# Install dependencies
npm install

# Build library for distribution
npm run build:lib

# Build demo page
npm run build

# Development server
npm run dev

# Clean build files
npm run clean
```

## Examples

Check out these examples:

- [Basic Usage](./examples/basic.html)
- [Custom Theme](./examples/custom-theme.html)
- [Multiple Instances](./examples/multiple.html)
- [With Callbacks](./examples/callbacks.html)

## Roadmap

- [x] Setup repo
- [x] Create mockup
- [x] Style mockup
- [x] Add animations
- [x] Configure webpack
- [x] Connect Ink backend
- [x] Library configuration API
- [x] CDN distribution
- [x] Configuration generator
- [ ] Link macros for Ink
- [ ] Optional user message display
- [ ] Fullscreen mode
- [ ] TypeScript version
- [ ] Animation library integration

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT © Corban Pendrak

## Credits

- Built with [inkjs](https://github.com/y-lohse/inkjs)
- Inspired by [Ink](https://www.inklestudios.com/ink/) by Inkle Studios

## Support

- [Documentation](./README.md)
- [Configuration Generator](./config-generator/)
- [GitHub Issues](https://github.com/corbanpendrak/InkChat/issues)
