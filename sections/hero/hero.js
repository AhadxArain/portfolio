// sections/hero/hero.js

function initHeroSection() {
    const stats = [
        { selector: '.stat-item:nth-child(2) .stat-number', final: '01+' },
        { selector: '.stat-item:nth-child(3) .stat-number', final: '06' }
    ];

    const chars = '0123456789';

    function scramble(el, finalValue, duration = 800) {
        const letters = finalValue.split('');
        let start = null;

        // Set to 00 initially
        el.textContent = finalValue.replace(/[0-9]/g, '0');

        function frame(timestamp) {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);

            el.textContent = letters.map((char, i) => {
                if (!/[0-9]/.test(char)) return char; // keep +, letters as-is
                if (progress > (i + 1) / letters.length) return char; // lock in final
                return chars[Math.floor(Math.random() * chars.length)];
            }).join('');

            if (progress < 1) {
                requestAnimationFrame(frame);
            } else {
                el.textContent = finalValue; // guarantee exact final value
            }
        }

        requestAnimationFrame(frame);
    }

    // Start when stats become visible (200ms), finish when portrait finishes (1700ms)
    setTimeout(() => {
        stats.forEach(({ selector, final }) => {
            const el = document.querySelector(`#hero ${selector}`);
            if (el) scramble(el, final, 1500);
        });
    }, 200);
}

window.initHeroSection = initHeroSection;

if (document.readyState === 'complete' || document.readyState === 'interactive') {
    initHeroSection();
} else {
    document.addEventListener('DOMContentLoaded', initHeroSection);
}