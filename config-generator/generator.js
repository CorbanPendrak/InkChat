// InkBlot Configuration Generator JavaScript

// Get all form elements
const formElements = {
    title: document.getElementById('title'),
    inkFile: document.getElementById('inkFile'),
    autoStart: document.getElementById('autoStart'),
    thinkingTime: document.getElementById('thinkingTime'),
    charsPerSecond: document.getElementById('charsPerSecond'),
    respectReducedMotion: document.getElementById('respectReducedMotion'),
    primaryColor: document.getElementById('primaryColor'),
    backgroundColor: document.getElementById('backgroundColor'),
    borderColor: document.getElementById('borderColor'),
    buttonSize: document.getElementById('buttonSize'),
    maxWidth: document.getElementById('maxWidth'),
    positionBottom: document.getElementById('positionBottom'),
    positionRight: document.getElementById('positionRight'),
    borderRadius: document.getElementById('borderRadius'),
};

// Get preview iframe
const preview = document.getElementById('preview');

// Tab switching
document.querySelectorAll('.tab-button').forEach(button => {
    button.addEventListener('click', () => {
        // Remove active from all tabs
        document.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        // Add active to clicked tab
        button.classList.add('active');
        const tabName = button.dataset.tab;
        document.getElementById(`${tabName}-tab`).classList.add('active');
    });
});

// Copy button functionality
document.querySelectorAll('.copy-button').forEach(button => {
    button.addEventListener('click', () => {
        const codeType = button.dataset.copy;
        const codeElement = document.getElementById(`${codeType}Code`);
        const text = codeElement.textContent;
        
        navigator.clipboard.writeText(text).then(() => {
            const originalText = button.textContent;
            button.textContent = 'Copied!';
            setTimeout(() => {
                button.textContent = originalText;
            }, 2000);
        });
    });
});

// Color preview updates
['primaryColor', 'backgroundColor', 'borderColor'].forEach(colorId => {
    const input = document.getElementById(colorId);
    const preview = document.getElementById(`${colorId}Preview`);
    
    input.addEventListener('input', (e) => {
        preview.style.backgroundColor = e.target.value;
        updateConfig();
    });
});

// Generate configuration object
function getConfig() {
    return {
        title: formElements.title.value,
        inkFile: formElements.inkFile.value,
        autoStart: formElements.autoStart.checked,
        animations: {
            thinkingTime: parseFloat(formElements.thinkingTime.value),
            charsPerSecond: parseInt(formElements.charsPerSecond.value),
        },
        theme: {
            primaryColor: formElements.primaryColor.value,
            backgroundColor: formElements.backgroundColor.value,
            borderColor: formElements.borderColor.value,
            borderRadius: formElements.borderRadius.value,
        },
        position: {
            bottom: formElements.positionBottom.value,
            right: formElements.positionRight.value,
        },
        dimensions: {
            buttonSize: formElements.buttonSize.value,
            maxWidth: formElements.maxWidth.value,
        },
        accessibility: {
            respectReducedMotion: formElements.respectReducedMotion.checked,
        },
    };
}

// Generate CDN code
function generateCDNCode(config) {
    const dataAttrs = [
        `data-ink-file="${config.inkFile}"`,
        `data-title="${config.title}"`,
        config.autoStart ? 'data-auto-start="true"' : '',
        `data-thinking-time="${config.animations.thinkingTime}"`,
        `data-chars-per-second="${config.animations.charsPerSecond}"`,
        `data-primary-color="${config.theme.primaryColor}"`,
        `data-background-color="${config.theme.backgroundColor}"`,
        `data-border-color="${config.theme.borderColor}"`,
        `data-border-radius="${config.theme.borderRadius}"`,
        `data-button-size="${config.dimensions.buttonSize}"`,
        `data-max-width="${config.dimensions.maxWidth}"`,
        `data-position-bottom="${config.position.bottom}"`,
        `data-position-right="${config.position.right}"`,
    ].filter(Boolean).join('\n        ');

    return `<!-- InkBlot Chat Widget -->
<!-- Step 1: Include InkJS library -->
<script src="https://cdn.jsdelivr.net/npm/inkjs@2.3.2/dist/ink.min.js"></script>

<!-- Step 2: Include InkBlot CSS -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/inkblot-chat@1.0.0/dist/inkblot.min.css">

<!-- Step 3: Include InkBlot JS with configuration -->
<script src="https://cdn.jsdelivr.net/npm/inkblot-chat@1.0.0/dist/inkblot.min.js"
        ${dataAttrs}></script>`;
}

// Generate NPM code
function generateNPMCode(config) {
    return `// Install InkBlot
npm install inkblot-chat inkjs

// In your JavaScript file:
import InkBlot from 'inkblot-chat';
import 'inkblot-chat/dist/inkblot.min.css';

const inkblot = new InkBlot(${JSON.stringify(config, null, 2)});`;
}

// Generate config object code
function generateConfigCode(config) {
    return `const config = ${JSON.stringify(config, null, 2)};

// Initialize InkBlot with this config
const inkblot = new InkBlot(config);`;
}

// Update all code blocks
function updateCodeBlocks() {
    const config = getConfig();
    
    document.getElementById('cdnCode').textContent = generateCDNCode(config);
    document.getElementById('npmCode').textContent = generateNPMCode(config);
    document.getElementById('configCode').textContent = generateConfigCode(config);
}

// Update preview iframe
function updatePreview() {
    const config = getConfig();
    
    // Send config to preview iframe
    preview.contentWindow.postMessage({
        type: 'updateConfig',
        config: config
    }, '*');
}

// Update everything when form changes
function updateConfig() {
    updateCodeBlocks();
    updatePreview();
}

// Add event listeners to all form elements
Object.values(formElements).forEach(element => {
    if (element.type === 'checkbox') {
        element.addEventListener('change', updateConfig);
    } else {
        element.addEventListener('input', updateConfig);
    }
});

// Wait for iframe to load before sending initial config
preview.addEventListener('load', () => {
    // Initial update after a short delay to ensure iframe is ready
    setTimeout(() => {
        updateConfig();
    }, 100);
});

// Initial code generation
updateCodeBlocks();
