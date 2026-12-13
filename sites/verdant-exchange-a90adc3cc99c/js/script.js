document.addEventListener('DOMContentLoaded', () => {
    // Мобильное меню
    const burgerBtn = document.querySelector('.burger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-menu .btn');

    function toggleMenu() {
        const isOpen = mobileMenu.classList.toggle('active');
        burgerBtn.classList.toggle('active', isOpen);
        burgerBtn.setAttribute('aria-expanded', isOpen);
        mobileMenu.setAttribute('aria-hidden', !isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    if (burgerBtn && mobileMenu) {
        burgerBtn.addEventListener('click', toggleMenu);
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (mobileMenu.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });
    }

    // Анимация счетчиков метрик
    const metricValues = document.querySelectorAll('.metric-value');
    let animated = false;

    function checkCounters() {
        const triggerPos = window.innerHeight * 0.8;
        metricValues.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < triggerPos && !animated) {
                animated = true;
                metricValues.forEach(valEl => {
                    const target = parseInt(valEl.getAttribute('data-target'), 10);
                    let current = 0;
                    const increment = target / 50;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            valEl.textContent = target.toLocaleString();
                            clearInterval(timer);
                        } else {
                            valEl.textContent = Math.floor(current).toLocaleString();
                        }
                    }, 30);
                });
            }
        });
    }

    window.addEventListener('scroll', checkCounters);
    checkCounters();

    // Калькулятор эко-следа
    const rangeKm = document.getElementById('range-km');
    const rangeKw = document.getElementById('range-kw');
    const valKm = document.getElementById('val-km');
    const valKw = document.getElementById('val-kw');
    const resultCo2 = document.getElementById('result-co2');

    function updateCalc() {
        const km = parseInt(rangeKm.value, 10);
        const kw = parseInt(rangeKw.value, 10);
        valKm.textContent = km.toLocaleString();
        valKw.textContent = kw.toLocaleString();

        const co2 = (km * 0.00018 + kw * 0.004).toFixed(1);
        resultCo2.textContent = `${co2} тонны CO₂ / год`;
    }

    if (rangeKm && rangeKw) {
        rangeKm.addEventListener('input', updateCalc);
        rangeKw.addEventListener('input', updateCalc);
        updateCalc();
    }

    const calcAction = document.getElementById('calc-action');
    if (calcAction) {
        calcAction.addEventListener('click', () => {
            showToast('План компенсации углеродного следа успешно отправлен на ваш email!', 'success');
        });
    }

    // Модальное окно поддержки
    const modal = document.getElementById('support-modal');
    const modalTitle = document.getElementById('modal-project-name');
    const closeModalBtn = document.querySelector('.close-modal');

    document.querySelectorAll('.btn-link[data-modal]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const project = e.currentTarget.getAttribute('data-modal');
            const projectNames = {
                'Amazon': 'Восстановление амазонских дождевых лесов',
                'Oceans': 'Очищение прибрежных вод от пластикового мусора',
                'Wildlife': 'Охрана редких видов и заповедных зон'
            };
            modalTitle.textContent = `Поддержать проект: ${projectNames[project] || project}`;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.querySelectorAll('.don-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.don-btn').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
        });
    });

    const confirmDonation = document.getElementById('confirm-donation');
    if (confirmDonation) {
        confirmDonation.addEventListener('click', () => {
            closeModal();
            showToast('Спасибо за вашу поддержку экологических инициатив!', 'success');
        });
    }

    // Скачивание отчетов
    document.querySelectorAll('.report-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const reportName = e.currentTarget.getAttribute('data-report');
            showToast(`Загрузка документа: «${reportName}»...`, 'success');
        });
    });

    // Подписка на рассылку
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Вы успешно подписались на экологический вестник!', 'success');
            e.target.reset();
        });
    }

    // Всплывающие уведомления (Toasts)
    function showToast(text) {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = text;
        container.appendChild(toast);
        setTimeout(() => {
            toast.remove();
        }, 3500);
    }
});