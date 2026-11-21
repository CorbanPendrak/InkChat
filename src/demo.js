// Demo for InkBlot library
import InkBlot from './inkblot.js';

// Initialize InkBlot with demo configuration
const inkblot = new InkBlot({
    inkFile: 'index.ink',
    title: 'InkBlot Demo',
    autoStart: false,
    
    animations: {
        thinkingTime: 1,
        charsPerSecond: 30,
    },
    
    theme: {
        primaryColor: '#000000',
        backgroundColor: '#ffffff',
        borderColor: '#000000',
    },
    
    callbacks: {
        onOpen: () => console.log('Chat opened'),
        onClose: () => console.log('Chat closed'),
        onChoice: (choice) => console.log('Choice selected:', choice.text),
        onComplete: () => console.log('Story completed'),
        onError: (message, error) => console.error('Error:', message, error),
    },
});
