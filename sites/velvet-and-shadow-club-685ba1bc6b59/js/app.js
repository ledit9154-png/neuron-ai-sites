document.addEventListener('DOMContentLoaded', () => {
    // 1. Верификация возраста (18+)
    const ageModal = document.getElementById('age-modal');
    const confirmBtn = document.getElementById('age-confirm-btn');
    const exitBtn = document.getElementById('age-exit-btn');

    const isVerified = localStorage.getItem('velvet_age_verified');
    if (isVerified === 'true') {
        ageModal.classList.add('hidden');
    }

    confirmBtn.addEventListener('click', () => {
        localStorage.setItem('velvet_age_verified', 'true');
        ageModal.classList.add('hidden');
        initAnimations();
    });

    exitBtn.addEventListener('click', () => {
        window.location.href = 'https://www.google.com';
    });

    if (isVerified === 'true') {
        initAnimations();
    }

    // 2. Мобильное меню (гамбургер)
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link, #mobile-book-btn');

    hamburger.addEventListener('click', () => {
        const isActive = mobileMenu.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', isActive);
        mobileMenu.setAttribute('aria-hidden', !isActive);
        document.body.style.overflow = isActive ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            mobileMenu.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        });
    });

    // 3. Шапка при скролле
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 4. Фильтрация резидентов
    const filterBtns = document.querySelectorAll('.filter-btn');
    const artistCards = document.querySelectorAll('.artist-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            artistCards.forEach(card => {
                const categories = card.getAttribute('data-category');
                if (filter === 'all' || categories.includes(filter)) {
                    card.style.display = 'block';
                    setTimeout(() => card.style.opacity = '1', 50);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 300);
                }
            });
        });
    });

    // 5. Вкладки меню бара
    const menuTabBtns = document.querySelectorAll('.menu-tab-btn');
    const menuPanes = document.querySelectorAll('.menu-pane');

    menuTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            menuTabBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            const targetId = btn.getAttribute('data-target');
            menuPanes.forEach(pane => {
                pane.classList.remove('active');
                if (pane.id === targetId) {
                    pane.classList.add('active');
                }
            });
        });
    });

    // 6. Модальное окно бронирования
    const bookingModal = document.getElementById('booking-modal');
    const openModalBtns = document.querySelectorAll('#open-booking-modal, #hero-book-btn, #mobile-book-btn, .event-book-btn, .artist-request-btn, .vip-select-btn');
    const closeModalBtn = document.getElementById('close-modal');
    const modalSubtitleDesc = document.getElementById('modal-subtitle-desc');
    const zoneSelect = document.getElementById('m-zone');

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const eventName = btn.getAttribute('data-event');
            const artistName = btn.getAttribute('data-artist');
            const vipTier = btn.getAttribute('data-tier');

            if (eventName) {
                zoneSelect.value = 'Velvet Masquerade Show';
                modalSubtitleDesc.textContent = `Заявка на шоу: ${eventName}`;
            } else if (artistName) {
                zoneSelect.value = 'Стандартный столик';
                modalSubtitleDesc.textContent = `Заказ приватного танца / резерв с резидентом: ${artistName}`;
            } else if (vipTier) {
                zoneSelect.value = vipTier;
                modalSubtitleDesc.textContent = `Резерв зоны: ${vipTier}`;
            } else {
                modalSubtitleDesc.textContent = 'Заполните форму, и наш менеджер уточнит детали и зафиксирует вашу бронь.';
            }

            bookingModal.classList.add('active');
            bookingModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    closeModalBtn.addEventListener('click', () => {
        bookingModal.classList.remove('active');
        bookingModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    });

    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            bookingModal.classList.remove('active');
            bookingModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }
    });

    // 6.1. Модальное окно Политики конфиденциальности
    const privacyModal = document.getElementById('privacy-modal');
    const privacyLink = document.getElementById('privacy-link');
    const closePrivacyBtn = document.getElementById('close-privacy-modal');

    if (privacyLink && privacyModal) {
        privacyLink.addEventListener('click', (e) => {
            e.preventDefault();
            privacyModal.classList.add('active');
            privacyModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });

        closePrivacyBtn.addEventListener('click', () => {
            privacyModal.classList.remove('active');
            privacyModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        });

        privacyModal.addEventListener('click', (e) => {
            if (e.target === privacyModal) {
                privacyModal.classList.remove('active');
                privacyModal.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
            }
        });
    }

    // Закрытие модалок по клавише Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (bookingModal.classList.contains('active')) {
                bookingModal.classList.remove('active');
                bookingModal.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
            }
            if (privacyModal && privacyModal.classList.contains('active')) {
                privacyModal.classList.remove('active');
                privacyModal.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
            }
        }
    });

    // 7. Обработка форм с Toast уведомлениями
    const quickForm = document.getElementById('quick-booking-form');
    const modalForm = document.getElementById('modal-booking-form');

    function showToast(message) {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF2E88" stroke-width="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>${message}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

    quickForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Бронирование принято! Менеджер свяжется с вами через 5 минут.');
        quickForm.reset();
    });

    modalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        bookingModal.classList.remove('active');
        bookingModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        showToast('Ваша заявка успешно отправлена. Ждем вас в Velvet & Shadow!');
        modalForm.reset();
    });

    // Установка даты по умолчанию завтрашней
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tStr = tomorrow.toISOString().split('T')[0];
    dateInputs.forEach(input => input.value = tStr);

    // 8. GSAP Анимации счетчиков и появления
    function initAnimations() {
        if (typeof gsap !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);

            const counters = document.querySelectorAll('.stat-number');
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-count');
                gsap.to(counter, {
                    scrollTrigger: {
                        trigger: counter,
                        start: 'top 85%',
                        once: true
                    },
                    innerText: target,
                    duration: 2,
                    snap: { innerText: 1 },
                    ease: 'power1.out'
                });
            });
        }
    }
});
