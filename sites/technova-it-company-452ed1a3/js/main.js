document.addEventListener('DOMContentLoaded', () => {
    // Вспомогательная функция для уведомлений (Toast)
    function showToast(message) {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    // Мобильное меню
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            const isActive = hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = isActive ? 'hidden' : '';
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Переключение вкладок рынков с фильтрацией карточек
    const tabBtns = document.querySelectorAll('.tab-btn');
    const marketCards = document.querySelectorAll('.market-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const targetTab = btn.getAttribute('data-tab');

            marketCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (category === targetTab) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // Модальное окно открытия счета / входа
    const modal = document.getElementById('accountModal');
    const closeModalBtn = document.getElementById('closeModal');
    const openAccountBtn = document.getElementById('openAccountBtn');
    const loginBtn = document.getElementById('loginBtn');
    const modalTitle = document.getElementById('modalTitle');
    const modalSubtitle = document.getElementById('modalSubtitle');
    const modalSubmitText = document.getElementById('modalSubmitText');
    const tradeForm = document.getElementById('tradeForm');
    const nameFieldGroup = document.getElementById('nameFieldGroup');
    const passwordFieldGroup = document.getElementById('passwordFieldGroup');

    let currentModalMode = 'register'; // 'register' или 'login'

    window.openModal = function(accountType = 'Standard') {
        if (modal) {
            currentModalMode = 'register';
            modalTitle.textContent = `Счет: ${accountType}`;
            modalSubtitle.textContent = 'Заполните данные для создания торгового аккаунта Apex Capital';
            modalSubmitText.textContent = 'Подтвердить и открыть счет';
            if (nameFieldGroup) nameFieldGroup.style.display = 'flex';
            if (passwordFieldGroup) passwordFieldGroup.style.display = 'none';
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    if (openAccountBtn) {
        openAccountBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('Инвестиционный');
        });
    }

    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (modal) {
                currentModalMode = 'login';
                modalTitle.textContent = 'Вход в личный кабинет';
                modalSubtitle.textContent = 'Введите ваши учетные данные для авторизации';
                modalSubmitText.textContent = 'Войти в систему';
                if (nameFieldGroup) nameFieldGroup.style.display = 'none';
                if (passwordFieldGroup) passwordFieldGroup.style.display = 'flex';
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    if (tradeForm) {
        tradeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = tradeForm.querySelector('button[type="submit"]');
            const originalHTML = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Обработка...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Успешно!';
                submitBtn.style.background = '#06D6A0';
                
                setTimeout(() => {
                    modal.classList.remove('active');
                    tradeForm.reset();
                    submitBtn.innerHTML = originalHTML;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                    document.body.style.overflow = '';
                    
                    if (currentModalMode === 'login') {
                        showToast('Вы успешно вошли в личный кабинет!');
                    } else {
                        showToast('Счет успешно открыт! Данные отправлены на Email.');
                    }
                }, 1200);
            }, 1000);
        });
    }

    // Интерактивные кнопки виджетов и платформ
    const buyWidgetBtn = document.getElementById('buyWidgetBtn');
    if (buyWidgetBtn) {
        buyWidgetBtn.addEventListener('click', () => {
            showToast('Ордер на покупку S&P 500 размещен!');
        });
    }

    const webTerminalBtn = document.getElementById('webTerminalBtn');
    if (webTerminalBtn) {
        webTerminalBtn.addEventListener('click', () => {
            showToast('Запуск веб-терминала Apex Quantum...');
        });
    }

    const mobileAppBtn = document.getElementById('mobileAppBtn');
    if (mobileAppBtn) {
        mobileAppBtn.addEventListener('click', () => {
            showToast('Ссылка на скачивание отправлена в SMS!');
        });
    }

    document.querySelectorAll('.analyticReadBtn').forEach(btn => {
        btn.addEventListener('click', () => {
            showToast('Полная аналитическая статья загружена.');
        });
    });

    // Эффект хедера при скролле
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (header) {
            if (window.scrollY > 40) {
                header.style.background = 'rgba(11, 19, 43, 0.95)';
                header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.6)';
            } else {
                header.style.background = 'rgba(11, 19, 43, 0.85)';
                header.style.boxShadow = 'none';
            }
        }
    });
});