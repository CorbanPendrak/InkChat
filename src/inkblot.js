/**
 * InkBlot - Interactive Ink-powered chat widget library
 * Version: 1.0.0
 * License: MIT
 */

import defaultAvatarImage from "./media/inkblot-2.png";
import defaultCloseImage from "./media/close.svg";
import defaultRefreshImage from "./media/refresh.svg";
import "./inkblot.css";

class InkBlot {
    constructor(config = {}) {
        // Merge user config with defaults
        this.config = this._mergeConfig(config);
        
        // Validate required config
        if (!this.config.inkFile && !this.config.storyContent) {
            throw new Error('InkBlot: Either inkFile or storyContent is required');
        }

        // Instance state
        this.story = null;
        this.paper = null;
        this.messagesElement = null;
        this.audioElements = {};
        
        // Apply accessibility preferences
        if (this.config.accessibility.respectReducedMotion) {
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (prefersReducedMotion) {
                this.config.animations.charsPerSecond = 1000;
                this.config.animations.randomizeEnd = 1;
                this.config.animations.randomizeEndSize = 1;
            }
        }

        // Initialize when DOM is ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this._init());
        } else {
            this._init();
        }
    }

    _mergeConfig(userConfig) {
        const defaults = {
            // Core settings
            container: null,  // null = append to body
            inkFile: null,
            storyContent: null,
            autoStart: false,  // Start as collapsed button
            
            // Content
            title: 'InkBlot',
            
            // Animations
            animations: {
                thinkingTime: 1,
                charsPerSecond: 30,
                randomizeEnd: 2,
                randomizeEndSize: 2,
            },
            
            // Images
            images: {
                avatar: defaultAvatarImage,
                close: defaultCloseImage,
                refresh: defaultRefreshImage,
            },
            
            // Theme
            theme: {
                primaryColor: '#000000',
                backgroundColor: '#ffffff',
                borderColor: '#000000',
                borderRadius: '8px',
                shadowColor: '#000000',
            },
            
            // Position
            position: {
                bottom: '16px',
                right: '16px',
                left: 'auto',
                top: 'auto',
            },
            
            // Dimensions
            dimensions: {
                buttonSize: '75px',
                maxWidth: '500px',
                maxHeight: '500px',
                mobileMaxWidth: '90vw',
                mobileMaxHeight: '90vh',
            },
            
            // Features
            features: {
                showUserMessages: false,
                fullscreenMode: false,
            },
            
            // Accessibility
            accessibility: {
                respectReducedMotion: true,
            },
            
            // Callbacks
            callbacks: {
                onOpen: null,
                onClose: null,
                onChoice: null,
                onComplete: null,
                onError: null,
            },
        };

        return this._deepMerge(defaults, userConfig);
    }

    _deepMerge(target, source) {
        const output = { ...target };
        for (const key in source) {
            if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
                output[key] = this._deepMerge(target[key] || {}, source[key]);
            } else if (source[key] !== undefined) {
                output[key] = source[key];
            }
        }
        return output;
    }

    async _init() {
        try {
            // Load story
            await this._loadStory();
            
            // Create DOM elements
            this._createPaperElement();
            
            // Apply theme
            this._applyTheme();
            
            // Start in chat mode (collapsed)
            this.createChat();
            
            // Auto-open if configured
            if (this.config.autoStart) {
                setTimeout(() => this.open(), 100);
            }
        } catch (error) {
            this._handleError('Initialization failed', error);
        }
    }

    async _loadStory() {
        try {
            let storyContent;
            
            // Use provided story content if available
            if (this.config.storyContent) {
                storyContent = this.config.storyContent;
            } else if (this.config.inkFile) {
                // Try to load compiled JSON first
                try {
                    const jsonPath = this.config.inkFile.replace(/\.ink$/, '.json');
                    const response = await fetch(jsonPath);
                    if (response.ok) {
                        storyContent = await response.json();
                    }
                } catch (e) {
                    // Fall back to loading .ink file
                    const response = await fetch(this.config.inkFile);
                    if (response.ok) {
                        const inkSource = await response.text();
                        // Require inkjs compiler for .ink files
                        if (typeof inkjs !== 'undefined' && inkjs.Compiler) {
                            const compiler = new inkjs.Compiler(inkSource);
                            storyContent = compiler.Compile();
                        } else {
                            throw new Error('inkjs compiler not available for .ink files. Please provide compiled .json or include inkjs/full');
                        }
                    } else {
                        throw new Error(`Failed to load story file: ${this.config.inkFile}`);
                    }
                }
            }

            // Create story instance
            if (typeof inkjs === 'undefined' || !inkjs.Story) {
                throw new Error('inkjs library not found. Please include inkjs in your page.');
            }
            
            this.story = new inkjs.Story(storyContent);
        } catch (error) {
            throw new Error(`Story loading failed: ${error.message}`);
        }
    }

    _createPaperElement() {
        const container = this.config.container 
            ? document.querySelector(this.config.container) 
            : document.body;
        
        if (!container) {
            throw new Error(`Container not found: ${this.config.container}`);
        }

        this.paper = document.createElement('div');
        this.paper.classList.add('inkblot-container');
        container.appendChild(this.paper);
    }

    _applyTheme() {
        const { theme, position, dimensions } = this.config;
        const style = this.paper.style;

        // Position
        style.position = 'fixed';
        style.bottom = position.bottom;
        style.right = position.right;
        style.left = position.left;
        style.top = position.top;
        style.zIndex = '9999';

        // CSS variables for theme
        style.setProperty('--inkblot-primary-color', theme.primaryColor);
        style.setProperty('--inkblot-bg-color', theme.backgroundColor);
        style.setProperty('--inkblot-border-color', theme.borderColor);
        style.setProperty('--inkblot-border-radius', theme.borderRadius);
        style.setProperty('--inkblot-shadow-color', theme.shadowColor);
        style.setProperty('--inkblot-button-size', dimensions.buttonSize);
        style.setProperty('--inkblot-max-width', dimensions.maxWidth);
        style.setProperty('--inkblot-max-height', dimensions.maxHeight);
        style.setProperty('--inkblot-thinking-time', `${this.config.animations.thinkingTime}s`);
    }

    createChat() {
        this.paper.innerHTML = '';
        this.paper.classList.remove('box', 'inkblotPaper');
        this.paper.classList.add('button', 'inkblotChat');
        
        const chatImage = document.createElement('img');
        chatImage.src = this.config.images.avatar;
        chatImage.classList.add('inkblotIcon');
        this.paper.appendChild(chatImage);

        // Fade in
        requestAnimationFrame(() => {
            chatImage.style.opacity = '1';
        });

        chatImage.addEventListener('click', () => this.open(), { once: true });

        if (this.config.callbacks.onClose) {
            this.config.callbacks.onClose(this);
        }
    }

    open() {
        this.paper.innerHTML = '';
        this.paper.classList.remove('button', 'inkblotChat');
        this.paper.classList.add('inkblotPaper', 'box');
        
        if (this.story) {
            this.story.ResetState();
        }

        // Title bar
        const titleBar = document.createElement('div');
        titleBar.classList.add('inkblotTitleBar');

        const title = document.createElement('div');
        title.textContent = this.config.title;
        title.classList.add('inkblotTitle');
        titleBar.appendChild(title);

        // Control buttons
        const chatButtons = document.createElement('div');
        chatButtons.classList.add('inkblotChatButtons');
        
        const refresh = document.createElement('img');
        refresh.src = this.config.images.refresh;
        refresh.style.width = '1.2em';
        refresh.addEventListener('click', () => this.restart());
        chatButtons.appendChild(refresh);
        
        const close = document.createElement('img');
        close.src = this.config.images.close;
        close.style.width = '1.2em';
        close.addEventListener('click', () => this.close());
        chatButtons.appendChild(close);

        titleBar.appendChild(chatButtons);
        this.paper.appendChild(titleBar);

        // Separator
        const bar = document.createElement('hr');
        bar.classList.add('inkblotBar');
        this.paper.appendChild(bar);

        // Messages area
        this.messagesElement = document.createElement('div');
        this.messagesElement.classList.add('box', 'inkblotMessagesElement');
        this.paper.appendChild(this.messagesElement);

        // Fade in elements
        requestAnimationFrame(() => {
            titleBar.style.opacity = '1';
            bar.style.opacity = '1';
            this.messagesElement.style.opacity = '1';
        });

        this._continueStory(true);

        if (this.config.callbacks.onOpen) {
            this.config.callbacks.onOpen(this);
        }
    }

    close() {
        this.createChat();
    }

    restart() {
        if (this.messagesElement) {
            this.messagesElement.innerHTML = '';
        }
        if (this.story) {
            this.story.ResetState();
        }
        this._continueStory(true);
    }

    destroy() {
        // Clean up audio
        Object.values(this.audioElements).forEach(audio => {
            audio.pause();
            audio.src = '';
        });
        
        // Remove DOM element
        if (this.paper && this.paper.parentNode) {
            this.paper.parentNode.removeChild(this.paper);
        }
        
        // Clear references
        this.story = null;
        this.paper = null;
        this.messagesElement = null;
    }

    _continueStory(firstTime = false) {
        const newMessages = [];

        // Generate story text
        while (this.story.canContinue) {
            const paragraphText = this.story.Continue();
            const tags = this.story.currentTags;

            // Process tags
            const customClasses = [];
            for (let tag of tags) {
                const splitTag = this._splitPropertyTag(tag);
                if (splitTag) {
                    splitTag.property = splitTag.property.toUpperCase();
                }

                // AUDIO: src
                if (splitTag && splitTag.property === 'AUDIO') {
                    this._playAudio(splitTag.val, false);
                }
                // AUDIOLOOP: src
                else if (splitTag && splitTag.property === 'AUDIOLOOP') {
                    this._playAudio(splitTag.val, true);
                }
                // IMAGE: src
                else if (splitTag && splitTag.property === 'IMAGE') {
                    const img = document.createElement('img');
                    img.src = splitTag.val;
                    this.messagesElement.appendChild(img);
                }
                // LINK: url
                else if (splitTag && splitTag.property === 'LINK') {
                    window.location.href = splitTag.val;
                }
                // LINKOPEN: url
                else if (splitTag && splitTag.property === 'LINKOPEN') {
                    window.open(splitTag.val);
                }
                // CLASS: className
                else if (splitTag && splitTag.property === 'CLASS') {
                    customClasses.push(splitTag.val);
                }
                // CLEAR or RESTART
                else if (tag === 'CLEAR' || tag === 'RESTART') {
                    this.messagesElement.querySelectorAll('p, img').forEach(el => el.remove());
                    if (tag === 'RESTART') {
                        this.restart();
                        return;
                    }
                }
            }

            // Skip empty paragraphs
            if (paragraphText.trim().length === 0) {
                continue;
            }

            const message = this._createInkBlot(paragraphText, false);
            customClasses.forEach(cls => message.element.classList.add(cls));
            newMessages.push(message);
        }

        // Create choices
        this.story.currentChoices.forEach(choice => {
            const choiceTags = choice.tags || [];
            const customClasses = [];
            let isClickable = true;

            choiceTags.forEach(choiceTag => {
                const splitTag = this._splitPropertyTag(choiceTag);
                if (splitTag) {
                    splitTag.property = splitTag.property.toUpperCase();
                }

                if (choiceTag.toUpperCase() === 'UNCLICKABLE') {
                    isClickable = false;
                }

                if (splitTag && splitTag.property === 'CLASS') {
                    customClasses.push(splitTag.val);
                }
            });

            const message = this._createInkBlot(choice.text, true);
            customClasses.forEach(cls => message.element.classList.add(cls));
            newMessages.push(message);

            if (isClickable) {
                const element = message.element;
                const callback = () => {
                    // Execute choice callback
                    if (this.config.callbacks.onChoice) {
                        this.config.callbacks.onChoice(choice, this);
                    }

                    // Tell story where to go
                    this.story.ChooseChoiceIndex(choice.index);

                    // Remove other choices
                    let sibling = element.nextElementSibling;
                    while (sibling && sibling.classList.contains('button')) {
                        const next = sibling.nextElementSibling;
                        sibling.remove();
                        sibling = next;
                    }

                    sibling = element.previousElementSibling;
                    while (sibling && sibling.classList.contains('button')) {
                        const prev = sibling.previousElementSibling;
                        sibling.remove();
                        sibling = prev;
                    }

                    element.classList.remove('button');
                    element.removeEventListener('click', callback);

                    // Continue story
                    this._continueStory();
                };

                element.addEventListener('click', callback);
            }
        });

        // Check if story is complete
        if (!this.story.canContinue && this.story.currentChoices.length === 0) {
            if (this.config.callbacks.onComplete) {
                this.config.callbacks.onComplete(this);
            }
        }

        this._updateMessages(newMessages);
    }

    _updateMessages(newMessages) {
        let lastAvatar = null;

        // Add messages and avatars
        for (let i = 0; i < newMessages.length; i++) {
            const msg = newMessages[i];
            const needsAvatar = (i === 0 && !msg.isButton) || 
                               (i > 0 && !msg.isButton && newMessages[i - 1].isButton);

            if (needsAvatar) {
                const avatar = document.createElement('div');
                const avatarImg = document.createElement('img');
                avatarImg.src = this.config.images.avatar;
                avatar.appendChild(avatarImg);
                avatar.classList.add('inkblotAvatar', 'spinning');
                avatar.style.setProperty('--thinkingTime', `${this.config.animations.thinkingTime}s`);
                this.messagesElement.appendChild(avatar);
                lastAvatar = avatar;
            }
            this.messagesElement.appendChild(msg.element);
        }

        if (lastAvatar) {
            lastAvatar.scrollIntoView({ behavior: 'smooth', block: 'end' });
        }

        // Animate messages after thinking time
        setTimeout(() => {
            if (lastAvatar) {
                lastAvatar.classList.remove('spinning');
            }

            let choiceDelay = 0;

            // Animate text messages with typewriter effect
            for (const message of newMessages) {
                if (!message.isButton) {
                    message.element.offsetHeight; // Force reflow
                    message.element.style.transitionDelay = `${choiceDelay}s`;
                    message.element.style.opacity = '1';
                    message.element.style.transform = 'translateY(0px)';

                    this._typewriterEffect(message, choiceDelay, lastAvatar);

                    const totalDuration = message.text.length / this.config.animations.charsPerSecond;
                    choiceDelay += totalDuration + 0.75;
                }
            }

            // Animate choice buttons
            for (const message of newMessages) {
                if (message.isButton) {
                    message.element.offsetHeight; // Force reflow
                    message.element.style.transitionDelay = `${choiceDelay}s`;
                    choiceDelay += 0.5;
                    message.element.style.opacity = '1';
                    message.element.style.transform = 'translateY(0px)';
                }
            }

            // Scroll to show content
            if (lastAvatar) {
                lastAvatar.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                this.messagesElement.scrollTop = this.messagesElement.scrollHeight;
            }
        }, this.config.animations.thinkingTime * 1000);
    }

    _typewriterEffect(message, delay, lastAvatar) {
        const { text, element } = message;
        const { charsPerSecond, randomizeEnd, randomizeEndSize } = this.config.animations;

        let charIndex = 0;
        let count = 0;

        setTimeout(() => {
            const typeInterval = setInterval(() => {
                if (count !== 0) {
                    // Randomize characters at the end
                    let randomChars = '';
                    for (let j = 0; j < randomizeEndSize; j++) {
                        randomChars += this._randomLetter();
                    }
                    element.innerHTML = text.substring(0, charIndex) + randomChars;
                } else if (charIndex === text.length - randomizeEndSize) {
                    element.innerHTML = text;
                    clearInterval(typeInterval);
                } else if (charIndex < text.length) {
                    charIndex++;
                    element.innerHTML = text.substring(0, charIndex);
                    if (lastAvatar) {
                        lastAvatar.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                } else {
                    element.innerHTML = text;
                    clearInterval(typeInterval);
                }
                count = (count + 1) % randomizeEnd;
            }, (1000 / charsPerSecond) / randomizeEnd);
        }, delay * 1000);
    }

    _createInkBlot(text, isButton = false) {
        const element = document.createElement('div');
        element.classList.add('box', 'choice');

        if (isButton) {
            element.innerHTML = text;
            element.classList.add('button');
            element.style.alignSelf = 'flex-end';
        } else {
            element.classList.add('typewriter');
        }

        return { text, element, isButton };
    }

    _playAudio(src, loop = false) {
        const key = loop ? 'audioLoop' : 'audio';
        
        if (this.audioElements[key]) {
            this.audioElements[key].pause();
            this.audioElements[key].src = '';
        }

        this.audioElements[key] = new Audio(src);
        this.audioElements[key].loop = loop;
        this.audioElements[key].play();
    }

    _randomLetter() {
        return String.fromCharCode(33 + Math.floor(Math.random() * 94));
    }

    _splitPropertyTag(tag) {
        const colonIndex = tag.indexOf(':');
        if (colonIndex !== -1) {
            return {
                property: tag.substr(0, colonIndex).trim(),
                val: tag.substr(colonIndex + 1).trim(),
            };
        }
        return null;
    }

    _handleError(message, error) {
        console.error(`InkBlot Error: ${message}`, error);
        if (this.config.callbacks.onError) {
            this.config.callbacks.onError(message, error, this);
        }
    }
}

// Export for different module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = InkBlot;
}

// UMD export for browser global
if (typeof window !== 'undefined') {
    window.InkBlot = InkBlot;
}

export default InkBlot;
