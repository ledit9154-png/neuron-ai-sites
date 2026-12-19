document.addEventListener('DOMContentLoaded', () => {
    // --- База данных автомобилей с поддержкой валют --- 
    const carsData = [
        {
            id: 1,
            name: "Aurum GT Performance",
            category: "supercar",
            badge: "В наличии",
            image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80",
            desc: "Флагманский электрический суперкар с тремя двигателями и активной аэродинамикой.",
            priceRub: 24500000,
            power: 850,
            acceleration: 2.3,
            range: 720
        },
        {
            id: 2,
            name: "Aurum SUV X-Supreme",
            category: "suv",
            badge: "В наличии",
            image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80",
            desc: "Полноразмерный роскошный внедорожник для любых дорожных условий с панорамной крышей.",
            priceRub: 18900000,
            power: 650,
            acceleration: 3.8,
            range: 650
        },
        {
            id: 3,
            name: "Aurum Sedan Executive",
            category: "sedan",
            badge: "Под заказ",
            image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80",
            desc: "Представительский седан бизнес-класса с массажными креслами и автопилотом уровня 4.",
            priceRub: 16500000,
            power: 540,
            acceleration: 4.2,
            range: 700
        },
        {
            id: 4,
            name: "Aurum Roadster Spyder",
            category: "supercar",
            badge: "В наличии",
            image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80",
            desc: "Открытый карбоновый родстер с мгновенным крутящим моментом и несравненным звуком.",
            priceRub: 28900000,
            power: 920,
            acceleration: 2.1,
            range: 580
        },
        {
            id: 5,
            name: "Aurum Hybrid Cruiser",
            category: "suv",
            badge: "В наличии",
            image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80",
            desc: "Гибридный кроссовер повышенной проходимости с запасом хода до 1000 км в гибридном режиме.",
            priceRub: 14200000,
            power: 480,
            acceleration: 4.9,
            range: 980
        },
        {
            id: 6,
            name: "Aurum Concept P-Zero",
            category: "supercar",
            badge: "Эксклюзив",
            image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80",
            desc: "Лимитированная серия концептуального болида для истинных коллекционеров редких авто.",
            priceRub: 45000000,
            power: 1100,
            acceleration: 1.9,
            range: 600
        }
    ];

    let currentCurrency = 'RUB';
    const usdRate = 96.5; // Условный курс для демо

    function formatPrice(priceInRub) {
        if (currentCurrency === 'USD') {
            const priceUsd = Math.round(priceInRub / usdRate);
            return '$' + priceUsd.toLocaleString('en-US');
        }
        return priceInRub.toLocaleString('ru-RU') + ' ₽';
    }

    // --- Переключение валют --- 
    const currButtons = document.querySelectorAll('.curr-btn');
    currButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            currButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCurrency = btn.getAttribute('data-curr');
            renderCatalog();
            updateCalculator();
            updateConfiguratorPrice();
        });
    });

    // --- Мобильное меню --- 
    const burgerMenu = document.getElementById('burgerMenu');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMenu = document.getElementById('closeMenu');
    const mobLinks = document.querySelectorAll('.mob-link');

    burgerMenu.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        mobileMenu.setAttribute('aria-hidden', 'false');
    });

    closeMenu.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        mobileMenu.setAttribute('aria-hidden', 'true');
    });

    mobLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenu.setAttribute('aria-hidden', 'true');
        });
    });

    // --- Рендер каталога --- 
    const carsGrid = document.getElementById('carsGrid');
    const searchInput = document.getElementById('searchInput');
    const sortSelect = document.getElementById('sortSelect');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const noResults = document.getElementById('noResults');
    const resetFiltersBtn = document.getElementById('resetFilters');

    let activeCategory = 'all';

    function renderCatalog() {
        let filtered = carsData.filter(car => {
            const matchesCategory = activeCategory === 'all' || car.category === activeCategory;
            const query = searchInput.value.toLowerCase().trim();
            const matchesSearch = car.name.toLowerCase().includes(query) || car.desc.toLowerCase().includes(query);
            return matchesCategory && matchesSearch;
        });

        // Сортировка
        const sortVal = sortSelect.value;
        if (sortVal === 'price-asc') {
            filtered.sort((a, b) => a.priceRub - b.priceRub);
        } else if (sortVal === 'price-desc') {
            filtered.sort((a, b) => b.priceRub - a.priceRub);
        } else if (sortVal === 'power') {
            filtered.sort((a, b) => b.power - a.power);
        }

        if (filtered.length === 0) {
            carsGrid.innerHTML = '';
            noResults.style.display = 'block';
            return;
        } else {
            noResults.style.display = 'none';
        }

        carsGrid.innerHTML = filtered.map(car => `
            <div class="car-card">
                <span class="car-badge">${car.badge}</span>
                <div class="car-img-wrap">
                    <img src="${car.image}" alt="${car.name}" class="car-img" loading="lazy">
                </div>
                <div class="car-body">
                    <h3 class="car-title">${car.name}</h3>
                    <p class="car-desc">${car.desc}</p>
                    <div class="car-specs">
                        <div class="car-spec-item">
                            <span class="car-spec-val">${car.acceleration} с</span>
                            <span class="car-spec-lbl">0-100 км/ч</span>
                        </div>
                        <div class="car-spec-item">
                            <span class="car-spec-val">${car.power} л.с.</span>
                            <span class="car-spec-lbl">Мощность</span>
                        </div>
                        <div class="car-spec-item">
                            <span class="car-spec-val">${car.range} км</span>
                            <span class="car-spec-lbl">Запас хода</span>
                        </div>
                    </div>
                    <div class="car-footer">
                        <div class="car-price">${formatPrice(car.priceRub)}</div>
                        <div class="car-actions">
                            <button type="button" class="btn btn-outline test-drive-car-btn" data-car="${car.name}">Тест-драйв</button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        // Привязываем события к кнопкам тест-драйва в карточках
        document.querySelectorAll('.test-drive-car-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const carName = btn.getAttribute('data-car');
                openModal('Запись на тест-драйв', `Запись на тест-драйв модели ${carName}. Наш менеджер свяжется с вами.`, carName);
            });
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = btn.getAttribute('data-filter');
            renderCatalog();
        });
    });

    searchInput.addEventListener('input', renderCatalog);
    sortSelect.addEventListener('change', renderCatalog);

    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            searchInput.value = '';
            activeCategory = 'all';
            filterBtns.forEach(b => b.classList.remove('active'));
            filterBtns[0].classList.add('active');
            sortSelect.value = 'default';
            renderCatalog();
        });
    }

    renderCatalog();

    // --- Интерактивный конфигуратор комплектаций --- 
    let baseConfigPrice = 22000000;
    let selectedInteriorPrice = 0;
    let selectedWheelPrice = 0;
    let selectedOptionsPrice = 650000; // по умолчанию Burmester включен

    const colorBtns = document.querySelectorAll('.color-btn');
    const interiorBtns = document.querySelectorAll('.interior-btn');
    const wheelBtns = document.querySelectorAll('.wheel-btn');
    const configImage = document.getElementById('configImage');
    const selectedColorName = document.getElementById('selectedColorName');
    const configTotalPrice = document.getElementById('configTotalPrice');
    const configModelName = document.getElementById('configModelName');
    const optAudio = document.getElementById('optAudio');
    const optNightVision = document.getElementById('optNightVision');
    const optCeramicBrakes = document.getElementById('optCeramicBrakes');
    const orderConfigBtn = document.getElementById('orderConfigBtn');

    function updateConfiguratorPrice() {
        const total = baseConfigPrice + selectedInteriorPrice + selectedWheelPrice + selectedOptionsPrice;
        configTotalPrice.textContent = formatPrice(total);
    }

    colorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            colorBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const imgUrl = btn.getAttribute('data-img');
            const colorName = btn.getAttribute('data-name');
            configImage.src = imgUrl;
            selectedColorName.textContent = `Цвет:${colorName}`;
        });
    });

    interiorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            interiorBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedInteriorPrice = parseInt(btn.getAttribute('data-price')) || 0;
            updateConfiguratorPrice();
        });
    });

    wheelBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            wheelBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedWheelPrice = parseInt(btn.getAttribute('data-price')) || 0;
            updateConfiguratorPrice();
        });
    });

    function recalcOptions() {
        selectedOptionsPrice = 0;
        if (optAudio.checked) selectedOptionsPrice += parseInt(optAudio.getAttribute('data-price'));
        if (optNightVision.checked) selectedOptionsPrice += parseInt(optNightVision.getAttribute('data-price'));
        if (optCeramicBrakes.checked) selectedOptionsPrice += parseInt(optCeramicBrakes.getAttribute('data-price'));
        updateConfiguratorPrice();
    }

    [optAudio, optNightVision, optCeramicBrakes].forEach(checkbox => {
        checkbox.addEventListener('change', recalcOptions);
    });

    updateConfiguratorPrice();

    orderConfigBtn.addEventListener('click', () => {
        openModal('Бронирование конфигурации', 'Ваша индивидуальная сборка сохранена. Оставьте контакты для закрепления заказа.', 'Aurum GT Custom Build');
    });

    // --- Лизинговый калькулятор --- 
    const carPriceRange = document.getElementById('carPriceRange');
    const priceVal = document.getElementById('priceVal');
    const initialRange = document.getElementById('initialRange');
    const initialVal = document.getElementById('initialVal');
    const termRange = document.getElementById('termRange');
    const termVal = document.getElementById('termVal');
    const monthlyPayment = document.getElementById('monthlyPayment');
    const taxBenefit = document.getElementById('taxBenefit');
    const loanAmount = document.getElementById('loanAmount');
    const calcTabs = document.querySelectorAll('.calc-tab');
    const openCalcModal = document.getElementById('openCalcModal');

    let calcMode = 'leasing';

    calcTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            calcTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            calcMode = tab.getAttribute('data-type');
            updateCalculator();
        });
    });

    function updateCalculator() {
        const price = parseInt(carPriceRange.value);
        const initialPercent = parseInt(initialRange.value);
        const term = parseInt(termRange.value);

        priceVal.textContent = formatPrice(price);
        const initialSum = Math.round(price * (initialPercent / 100));
        initialVal.textContent = `${initialPercent}% (${formatPrice(initialSum)})`;
        termVal.textContent = `${term} месяцев`;

        const creditBody = price - initialSum;
        loanAmount.textContent = formatPrice(creditBody);

        // Расчет ежемесячного платежа
        const annualRate = calcMode === 'leasing' ? 0.12 : 0.14;
        const monthlyRate = annualRate / 12;
        const payment = (creditBody * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);

        monthlyPayment.textContent = formatPrice(Math.round(payment));
        taxBenefit.textContent = calcMode === 'leasing' ? formatPrice(Math.round(price * 0.2)) : 'Индивидуально';
    }

    carPriceRange.addEventListener('input', updateCalculator);
    initialRange.addEventListener('input', updateCalculator);
    termRange.addEventListener('input', updateCalculator);

    updateCalculator();

    openCalcModal.addEventListener('click', () => {
        openModal('Заявка на лизинг / кредит', 'Наши финансовые эксперты подготовят для вас персональное предложение.', 'Финансовая программа Aurum Finance');
    });

    // --- Форма Trade-In --- 
    const tradeInForm = document.getElementById('tradeInForm');
    tradeInForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Заявка на Trade-In отправлена! Оценщик свяжется с вами.');
        tradeInForm.reset();
    });

    // --- Универсальное модальное окно --- 
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const modalForm = document.getElementById('modalForm');
    const successMessage = document.getElementById('successMessage');
    const modalTitle = document.getElementById('modalTitle');
    const modalSubtitle = document.getElementById('modalSubtitle');
    const clientCar = document.getElementById('clientCar');
    const modalCarField = document.getElementById('modalCarField');

    function openModal(title, subtitle, carName = '') {
        modalTitle.textContent = title;
        modalSubtitle.textContent = subtitle;
        if (carName) {
            clientCar.value = carName;
            modalCarField.style.display = 'block';
        } else {
            modalCarField.style.display = 'none';
        }
        modalForm.style.display = 'flex';
        successMessage.style.display = 'none';
        modalForm.reset();
        if (carName) clientCar.value = carName;
        modalOverlay.classList.add('active');
        modalOverlay.setAttribute('aria-hidden', 'false');
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        modalOverlay.setAttribute('aria-hidden', 'true');
    }

    document.getElementById('openTestDriveBtn').addEventListener('click', () => {
        openModal('Запись на тест-драйв', 'Испытайте флагманские модели АУРУМ MOTORS в деле.', 'Aurum GT Performance');
    });

    document.getElementById('heroTestDriveBtn').addEventListener('click', () => {
        openModal('Запись на тест-драйв', 'Испытайте флагманские модели АУРУМ MOTORS в деле.', 'Aurum GT Performance');
    });

    document.getElementById('mobTestDriveBtn').addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        mobileMenu.setAttribute('aria-hidden', 'true');
        openModal('Запись на тест-драйв', 'Испытайте флагманские модели АУРУМ MOTORS в деле.', 'Aurum GT Performance');
    });

    document.getElementById('callbackBtn').addEventListener('click', () => {
        openModal('Заказать обратный звонок', 'Мы перезвоним вам в течение 5 минут.');
    });

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    modalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        modalForm.style.display = 'none';
        successMessage.style.display = 'block';
        setTimeout(() => {
            closeModal();
        }, 3500);
    });

    // --- Toast уведомления --- 
    const toastNotification = document.getElementById('toastNotification');
    const toastText = document.getElementById('toastText');

    function showToast(message) {
        toastText.textContent = message;
        toastNotification.classList.add('show');
        setTimeout(() => {
            toastNotification.classList.remove('show');
        }, 3500);
    }

    // --- Анимированные счетчики (GSAP) --- 
    if (typeof gsap !== 'undefined') {
        const counters = document.querySelectorAll('.spec-val');
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-count'));
            const suffix = counter.getAttribute('data-suffix') || '';
            
            gsap.fromTo(counter, 
                { innerText: 0 }, 
                {
                    innerText: target,
                    duration: 2,
                    snap: { innerText: 0.1 },
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: counter,
                        start: "top 85%"
                    },
                    onUpdate: function() {
                        let val = parseFloat(counter.innerText);
                        if (target % 1 !== 0) {
                            counter.innerText = val.toFixed(1) + suffix;
                        } else {
                            counter.innerText = Math.round(val) + suffix;
                        }
                    }
                }
            );
        });
    }
});