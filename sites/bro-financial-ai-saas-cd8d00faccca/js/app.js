document.addEventListener('DOMContentLoaded', () => {
    // Мобильное меню
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    hamburgerBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });

    // Закрытие моб. меню при клике на ссылки
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });

    // Интерактивный чат в Hero
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chat-messages');

    const aiResponses = [
        "Крутой вопрос! При текущих тратах я советую откладывать 10% в крипто-копилку.",
        "Слушай, а давай на этой неделе сократим заказы еды на 1,500₽? Хватит на новый рюкзак!",
        "Твой бро проверил счета: всё чисто, кэшбек за прошлую неделю уже начислен.",
        "Зафиксировал цель! Накопление на отпуск идет с опережением графика на 4 дня 🚀"
    ];

    function sendUserMessage() {
        const text = chatInput.value.trim();
        if (!text) return;

        // Сообщение пользователя
        const userMsg = document.createElement('div');
        userMsg.className = 'chat-msg user';
        userMsg.innerHTML = `<div class="msg-content">${escapeHtml(text)}</div>`;
        chatMessages.appendChild(userMsg);
        chatInput.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Ответ ИИ с задержкой
        setTimeout(() => {
            const randomAns = aiResponses[Math.floor(Math.random() * aiResponses.length)];
            const aiMsg = document.createElement('div');
            aiMsg.className = 'chat-msg ai';
            aiMsg.innerHTML = `<div class="msg-avatar" aria-hidden="true">🤖</div><div class="msg-content">${escapeHtml(randomAns)}</div>`;
            chatMessages.appendChild(aiMsg);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 700);
    }

    if (chatSend && chatInput) {
        chatSend.addEventListener('click', sendUserMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendUserMessage();
        });
    }

    // Калькулятор накоплений
    const expensesSlider = document.getElementById('expenses-slider');
    const expensesVal = document.getElementById('expenses-val');
    const modeSlider = document.getElementById('mode-slider');
    const modeVal = document.getElementById('mode-val');
    const calcTotal = document.getElementById('calc-total');
    const calcTip = document.getElementById('calc-tip');

    const modes = [
        { name: 'Мягкий (Округление до 50₽)', mult: 0.12, tip: '💡 Совет от Бро: «Отличный старт без стресса для кошелька. Начнешь привыкать откладывать на автомате!»' },
        { name: 'Умный (Округление до 100₽)', mult: 0.19, tip: '💡 Совет от Бро: «При таких тратах ты легко можешь откладывать по 11,800₽ в месяц без ущерба привычкам!»' },
        { name: 'Максимум (Турбо-накопления)', mult: 0.28, tip: '💡 Совет от Бро: «Режим хардкор! Накопишь на крупную покупку в рекордные сроки. Погнали к цели!»' }
    ];

    function updateCalculator() {
        const expenses = parseInt(expensesSlider.value);
        const modeIndex = parseInt(modeSlider.value) - 1;
        
        expensesVal.textContent = expenses.toLocaleString('ru-RU');
        modeVal.textContent = modes[modeIndex].name;

        const annualSaving = Math.round(expenses * 12 * modes[modeIndex].mult);
        calcTotal.textContent = '₽' + annualSaving.toLocaleString('ru-RU');
        if (calcTip) {
            calcTip.textContent = modes[modeIndex].tip;
        }
    }

    if (expensesSlider && modeSlider) {
        expensesSlider.addEventListener('input', updateCalculator);
        modeSlider.addEventListener('input', updateCalculator);
        updateCalculator();
    }

    // FAQ аккордеон
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const isActive = item.classList.contains('active');
            
            document.querySelectorAll('.faq-item').forEach(i => {
                i.classList.remove('active');
                const btn = i.querySelector('.faq-question');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            });

            if (!isActive) {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // Модальное окно авторизации / выбора тарифа
    const modal = document.getElementById('auth-modal');
    const loginBtn = document.getElementById('login-btn');
    const ctaHeaderBtn = document.getElementById('cta-header-btn');
    const heroStartBtn = document.getElementById('hero-start-btn');
    const mobileCtaBtn = document.getElementById('mobile-cta-btn');
    const ctaBottomBtn = document.getElementById('cta-bottom-btn');
    const pricingBtns = document.querySelectorAll('.pricing-btn');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const authSubmitBtn = document.getElementById('auth-submit-btn');
    const phoneInput = document.getElementById('phone-input');
    const authStatus = document.getElementById('auth-status');
    const modalTitle = document.getElementById('modal-title');
    const modalSubtitle = document.getElementById('modal-subtitle');

    function openModal(titleText, subtitleText) {
        if (modalTitle && titleText) modalTitle.textContent = titleText;
        if (modalSubtitle && subtitleText) modalSubtitle.textContent = subtitleText;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        setTimeout(() => phoneInput.focus(), 100);
    }

    function closeModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        authStatus.textContent = '';
        phoneInput.value = '';
    }

    [loginBtn].forEach(btn => {
        if (btn) btn.addEventListener('click', () => openModal('Вход в Бро Финансы', 'Введите ваш номер телефона для авторизации'));
    });

    [ctaHeaderBtn, heroStartBtn, mobileCtaBtn, ctaBottomBtn].forEach(btn => {
        if (btn) btn.addEventListener('click', () => openModal('Добро пожаловать к Бро!', 'Введите номер телефона для быстрого входа или регистрации'));
    });

    pricingBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const planCard = e.target.closest('.pricing-card');
            const planName = planCard ? planCard.querySelector('.plan-name').textContent : 'Тариф';
            openModal(`Оформление: ${planName}`, 'Введите номер телефона для активации тарифа');
        });
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    if (authSubmitBtn) {
        authSubmitBtn.addEventListener('click', () => {
            const phone = phoneInput.value.trim();
            if (phone.length < 6) {
                authStatus.textContent = 'Введите корректный номер телефона';
                authStatus.style.color = '#ff4d4d';
                return;
            }
            authStatus.style.color = 'var(--acid)';
            authStatus.textContent = 'Код подтверждения отправлен в SMS!';
            setTimeout(() => {
                closeModal();
            }, 2000);
        });
    }

    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, function(m) { return map[m]; });
    }
});