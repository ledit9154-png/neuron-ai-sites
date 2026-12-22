if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('[data-animate]').forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 40,
            duration: 1,
            ease: 'power3.out'
        });
    });
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu) {
        menu.classList.toggle('open');
        document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
    }
}

function showBooking() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeBooking() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

function handleForm(e) {
    e.preventDefault();
    const status = document.getElementById('form-status');
    if (status) {
        status.style.display = 'block';
        status.className = 'form-status success';
        status.innerText = 'Заявка принята в демо-режиме. Персональный менеджер свяжется с вами в течение 10 минут.';
    }
}

let favorites = JSON.parse(localStorage.getItem('zenith_favorites')) || [];

function updateFavoritesCount() {
    const badges = document.querySelectorAll('.favorites-badge');
    badges.forEach(badge => {
        badge.innerText = favorites.length;
    });
}

function toggleFavorite(btn, carName) {
    const index = favorites.indexOf(carName);
    if (index > -1) {
        favorites.splice(index, 1);
        btn.classList.remove('active');
    } else {
        favorites.push(carName);
        btn.classList.add('active');
    }
    localStorage.setItem('zenith_favorites', JSON.stringify(favorites));
    updateFavoritesCount();
}

document.addEventListener('DOMContentLoaded', () => {
    updateFavoritesCount();

    window.onclick = (e) => {
        const modal = document.getElementById('booking-modal');
        if (e.target === modal) {
            closeBooking();
        }
    };
});