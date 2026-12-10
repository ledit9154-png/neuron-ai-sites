document.addEventListener('DOMContentLoaded', () => {
    // Проверка prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Инициализация GSAP ScrollTrigger
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Анимация шапки и hero при загрузке
        gsap.from('.header', {
            y: -50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });

        gsap.from('.hero-slider', {
            scale: 0.95,
            opacity: 0,
            duration: 1,
            delay: 0.3,
            ease: 'power3.out'
        });
    }
});

// Функция анимации появления карточек при рендере
function animateProductsGrid() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof gsap !== 'undefined') {
        gsap.from('.product-card', {
            y: 30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out'
        });
    }
}

// Функция анимации добавления в корзину через Anime.js
function animateCartAction(buttonElement) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof anime !== 'undefined') {
        anime({
            targets: buttonElement,
            scale: [1, 1.15, 1],
            duration: 400,
            easing: 'easeInOutQuad'
        });

        const cartBadge = document.getElementById('cartBadge');
        if (cartBadge) {
            anime({
                targets: cartBadge,
                scale: [1, 1.3, 1],
                duration: 400,
                easing: 'easeInOutQuad'
            });
        }
    }
}