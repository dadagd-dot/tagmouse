const quotes = [
    {
        text: "The only way to do great work is to love what you do",
        translation: "위대한 일을 하는 유일한 방법은 당신이 하는 일을 사랑하는 것입니다.",
        tags: ["PASSION", "GREAT WORK", "LOVE IT", "SUCCESS", "JOURNEY", "FOCUS", "ENERGY", "DO GOOD"]
    },
    {
        text: "Innovation distinguishes between a leader and a follower",
        translation: "혁신은 리더와 추종자를 구분하는 잣대입니다.",
        tags: ["INNOVATION", "LEADERSHIP", "VISION", "FUTURE", "COURAGE", "PROGRESS", "IMPACT", "MAKE CHANGE"]
    },
    {
        text: "Simplicity is the ultimate sophistication",
        translation: "단순함은 궁극의 정교함입니다.",
        tags: ["SIMPLICITY", "DESIGN", "ELEGANCE", "MINIMAL", "CLARITY", "FOCUS", "PURE", "ART"]
    },
    {
        text: "Design is not just what it looks like and feels like. Design is how it works",
        translation: "디자인은 단지 어떻게 보이고 느껴지냐의 문제가 아닙니다. 디자인은 어떻게 기능하냐의 문제입니다.",
        tags: ["DESIGN", "FUNCTION", "EXPERIENCE", "PURPOSE", "CREATION", "LOGIC", "SYSTEM", "VALUE"]
    },
    {
        text: "Stay hungry, stay foolish",
        translation: "항상 갈망하고, 항상 우직하게 나아가십시오.",
        tags: ["CURIOSITY", "STAY HUMBLE", "GROWTH", "LEARNING", "TAKE RISK", "ADVENTURE", "BE BRAVE", "STAY WILD"]
    },
    {
        text: "Creativity is intelligence having fun",
        translation: "창의성은 즐거움을 만끽하는 지성입니다.",
        tags: ["CREATIVITY", "SMART FUN", "JOY", "IMAGINE", "MIND", "PLAY", "GENIUS", "HAVE FUN"]
    }
];

const colors = [
    "#ff3b30", // Red
    "#ff9500", // Orange
    "#ffcc00", // Yellow
    "#34c759", // Green
    "#5ac8fa", // Light Blue
    "#007aff", // Blue
    "#5856d6", // Purple
    "#ff2d55"  // Pink
];

let currentQuoteIndex = 0;
const quoteContainer = document.getElementById('quote-container');
const stickersContainer = document.getElementById('stickers-container');

let lastStickerPos = { x: -1000, y: -1000 };
const STICKER_DISTANCE_THRESHOLD = 150; // Distance required before dropping the next sticker

function renderQuote(index) {
    quoteContainer.innerHTML = '';
    const quote = quotes[index];
    const words = quote.text.split(' ');
    
    words.forEach((word, i) => {
        const span = document.createElement('span');
        span.className = 'quote-word';
        span.textContent = word;
        
        // Dynamic styling for every 3rd word for that premium typography feel
        if ((i + 1) % 3 === 0) {
            span.style.color = colors[Math.floor(Math.random() * colors.length)];
        }
        
        // Staggered reveal delay
        span.style.transitionDelay = `${i * 0.08}s`;
        
        quoteContainer.appendChild(span);
        
        // Use a tiny timeout to ensure DOM update before adding the show class
        setTimeout(() => {
            span.classList.add('show');
        }, 50);
    });

    // Translation setup
    const transDiv = document.createElement('div');
    transDiv.className = 'translation-text';
    transDiv.textContent = quote.translation;
    transDiv.style.transitionDelay = `${words.length * 0.08}s`;
    
    quoteContainer.appendChild(transDiv);
    
    setTimeout(() => {
        transDiv.classList.add('show');
    }, 50);
}

function hideQuote() {
    return new Promise((resolve) => {
        const words = quoteContainer.querySelectorAll('.quote-word');
        const transDiv = quoteContainer.querySelector('.translation-text');
        
        words.forEach((span, i) => {
            // Reverse stagger delay for hiding
            span.style.transitionDelay = `${(words.length - 1 - i) * 0.04}s`;
            span.classList.remove('show');
            span.classList.add('hide');
        });
        
        if (transDiv) {
            transDiv.style.transitionDelay = `0s`; // Hide immediately
            transDiv.classList.remove('show');
            transDiv.classList.add('hide');
        }
        
        // Wait for hide animations to finish
        const totalDuration = (words.length * 40) + 800; // 800ms is the CSS transition duration
        setTimeout(resolve, totalDuration);
    });
}

async function nextQuote() {
    await hideQuote();
    currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
    renderQuote(currentQuoteIndex);
}

// Initial render
renderQuote(currentQuoteIndex);

// Set interval to change quote every 10 seconds (10000ms)
setInterval(() => {
    nextQuote();
}, 10000);

// Interactive stickers on mouse move
document.addEventListener('mousemove', (e) => {
    const dx = e.clientX - lastStickerPos.x;
    const dy = e.clientY - lastStickerPos.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // Only drop a sticker if the mouse has moved enough distance
    if (distance > STICKER_DISTANCE_THRESHOLD) {
        createSticker(e.clientX, e.clientY);
        lastStickerPos = { x: e.clientX, y: e.clientY };
    }
});

function createSticker(x, y) {
    const currentTags = quotes[currentQuoteIndex].tags;
    const randomTag = currentTags[Math.floor(Math.random() * currentTags.length)];
    
    const sticker = document.createElement('div');
    
    // Various shape classes
    const shapes = ['shape-pill', 'shape-rect', 'shape-circle', 'shape-badge'];
    const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
    
    sticker.className = `sticker ${randomShape}`;
    // Replace space with <br> for multi-word tags like in the image
    sticker.innerHTML = randomTag.replace(' ', '<br>');
    
    // Randomize look slightly
    const rotation = (Math.random() - 0.5) * 50; // -25deg to +25deg
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    sticker.style.left = `${x}px`;
    sticker.style.top = `${y}px`;
    sticker.style.setProperty('--rot', `${rotation}deg`);
    
    // Opaque colors
    sticker.style.backgroundColor = color;
    
    stickersContainer.appendChild(sticker);
    
    // Trigger appearance
    setTimeout(() => {
        sticker.classList.add('appear');
    }, 10);
    
    // Schedule disappearance
    setTimeout(() => {
        sticker.classList.remove('appear');
        sticker.classList.add('fade-out');
        
        // Remove from DOM after fade-out transition completes
        setTimeout(() => {
            sticker.remove();
        }, 500); 
    }, 1200); // Sticker stays fully visible for 1.2 seconds
}
