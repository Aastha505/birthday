document.addEventListener('DOMContentLoaded', () => {
    // 1. Generate Floating Hearts Background
    const heartsContainer = document.getElementById('hearts-container');
    const heartEmojis = ['❤️', '💖', '💗', '💓', '✨', '🌸'];
    
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 4 + 's';
        heart.style.fontSize = Math.random() * 15 + 15 + 'px';
        heartsContainer.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 7000);
    }
    
    setInterval(createHeart, 400);

    // 2. Confetti Explosion
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);

    // 3. Love Reasons Interactive Hearts
    const reasons = [
        "Your smile", "Your kindness", "How you listen", "Your bad jokes",
        "Your warm hugs", "How you support me", "Your intelligence", "Your cooking!",
        "Your eyes", "Our adventures", "Your patience", "Just being you!"
    ];
    
    const heartsGrid = document.getElementById('interactive-hearts');
    
    reasons.forEach((reason, index) => {
        const heartEl = document.createElement('div');
        heartEl.classList.add('secret-heart');
        heartEl.innerHTML = '❤️';
        heartEl.addEventListener('click', () => {
            if (!heartEl.classList.contains('popped')) {
                heartEl.innerHTML = reason;
                heartEl.classList.add('popped');
                heartEl.style.fontSize = '0.9rem';
                heartEl.style.padding = '5px';
                heartEl.style.textAlign = 'center';
                
                // Extra mini confetti on click
                confetti({
                    particleCount: 20,
                    spread: 60,
                    origin: { y: 0.8 }
                });
            }
        });
        heartsGrid.appendChild(heartEl);
    });

    // 4. Counter Logic (Optional)
    // You can set your anniversary date here
    const startDate = new Date('2025-08-04'); // Meeting date: 4th August 2025
    const today = new Date();
    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    document.getElementById('days-count').innerText = diffDays;
});
