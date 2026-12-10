document.addEventListener('DOMContentLoaded', () => {
    // Проверка поддержки уменьшенного движения
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Инициализация GSAP ScrollTrigger для баннера и заголовков
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from('.hero-section', {
            opacity: 0,
            y: 30,
            duration: 1,
            ease: 'power3.out'
        });

        gsap.from('.section-header', {
            scrollTrigger: {
                trigger: '.filters-section',
                start: 'top 85%'
            },
            opacity: 0,
            y: 20,
            duration: 0.8,
            ease: 'power2.out'
        });
    }
});

// Функция анимации карточек товаров при рендере (Anime.js)
function animateProductCards() {
    if (typeof anime === 'undefined') return;
    const cards = document.querySelectorAll('.product-card');
    if (!cards.length) return;
    anime({
        targets: cards,
        opacity: [0, 1],
        translateY: [30, 0],
        delay: anime.stagger(60),
        easing: 'easeOutQuad',
        duration: 600
    });
}

// Микроанимация кнопки при добавлении в корзину (Anime.js)
function animateCartButton(buttonElement) {
    if (typeof anime === 'undefined' || !buttonElement) return;
    anime({
        targets: buttonElement,
        scale: [1, 0.95, 1.05, 1],
        duration: 400,
        easing: 'easeInOutQuad'
    });
}