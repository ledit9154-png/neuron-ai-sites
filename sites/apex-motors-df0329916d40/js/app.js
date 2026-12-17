/* ==================================================================
   APEX MOTORS - JAVASCRIPT ARCHITECTURE & INTERACTIVITY ENGINE
   ================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- CAR DATA REPOSITORY --- 
    const carsData = [
        {
            id: 'apex-v12-r',
            name: 'Apex V12-R',
            category: 'track',
            tag: 'Флагман Трека',
            desc: 'Бескомпромиссный атмосферный V12 с сухим картером и активной аэродинамикой карбонового антикрыла.',
            horsepower: '1250 л.с.',
            acceleration: '2.1 с',
            topSpeed: '390 км/ч',
            price: 2450000,
            formattedPrice: '€2,450,000',
            image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=1200&auto=format&fit=crop'
        },
        {
            id: 'apex-phantom-gt',
            name: 'Apex Phantom GT',
            category: 'gt',
            tag: 'Люкс Гранд Туризмо',
            desc: 'Роскошный гиперкар для дальних путешествий с битурбо двигателем и салоном ручной выделки из кожи.',
            horsepower: '1100 л.с.',
            acceleration: '2.4 с',
            topSpeed: '360 км/ч',
            price: 1890000,
            formattedPrice: '€1,890,000',
            image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=1200&auto=format&fit=crop'
        },
        {
            id: 'apex-estream-ev',
            name: 'Apex E-Stream EV',
            category: 'ev',
            tag: 'Электро Гиперкар',
            desc: 'Четыре независимых электродвигателя с векторизацией тяги и батареей нового твердотельного типа.',
            horsepower: '1420 л.с.',
            acceleration: '1.8 с',
            topSpeed: '410 км/ч',
            price: 2100000,
            formattedPrice: '€2,100,000',
            image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200&auto=format&fit=crop'
        },
        {
            id: 'apex-nurburgring',
            name: 'Apex Nürburgring Edition',
            category: 'track',
            tag: 'Лимитированная серия 1/15',
            desc: 'Специальная модификация для абсолютного рекорда Северной петли Нюрбургринга.',
            horsepower: '1350 л.с.',
            acceleration: '1.9 с',
            topSpeed: '405 км/ч',
            price: 3200000,
            formattedPrice: '€3,200,000',
            image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop'
        },
        {
            id: 'apex-spyder-rs',
            name: 'Apex Spyder RS',
            category: 'gt',
            tag: 'Открытый Кокпит',
            desc: 'Аэродинамический родстер с жесткой карбоновой крышей, убирающейся за 12 секунд.',
            horsepower: '1180 л.с.',
            acceleration: '2.2 с',
            topSpeed: '375 км/ч',
            price: 2300000,
            formattedPrice: '€2,300,000',
            image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop'
        },
        {
            id: 'apex-zero-concept',
            name: 'Apex Zero Concept',
            category: 'ev',
            tag: 'Концепт 2026',
            desc: 'Визионерский прототип водородного гиперкара с запасом хода 1200 километров.',
            horsepower: '1500 л.с.',
            acceleration: '1.7 с',
            topSpeed: '430 км/ч',
            price: 3800000,
            formattedPrice: '€3,800,000',
            image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=1200&auto=format&fit=crop'
        }
    ];

    // --- CART STATE --- 
    let cart = [];

    // --- DOM ELEMENTS --- 
    const header = document.getElementById('header');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const modelsGrid = document.getElementById('modelsGrid');
    const carSearchInput = document.getElementById('carSearchInput');
    const filterTabs = document.querySelectorAll('.filter-tab');
    
    // Cart Drawer Elements
    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartBadge = document.getElementById('cartBadge');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');

    // Test Drive Modal Elements
    const openTestDriveModal = document.getElementById('openTestDriveModal');
    const testDriveModal = document.getElementById('testDriveModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const testDriveForm = document.getElementById('testDriveForm');

    // Info Modal Elements
    const infoModal = document.getElementById('infoModal');
    const closeInfoModalBtn = document.getElementById('closeInfoModalBtn');
    const infoModalCloseAction = document.getElementById('infoModalCloseAction');
    const infoModalTag = document.getElementById('infoModalTag');
    const infoModalTitle = document.getElementById('infoModalTitle');
    const infoModalBody = document.getElementById('infoModalBody');

    const footerPrivacyBtn = document.getElementById('footerPrivacyBtn');
    const footerTermsBtn = document.getElementById('footerTermsBtn');

    // Configurator Elements
    const configCarImage = document.getElementById('configCarImage');
    const confModelName = document.getElementById('confModelName');
    const confPriceTag = document.getElementById('confPriceTag');
    const colorNameDisplay = document.getElementById('colorNameDisplay');
    const addToCartConfigBtn = document.getElementById('addToCartConfigBtn');
    
    // Toast Notification
    const toastNotification = document.getElementById('toastNotification');
    const toastMessage = document.getElementById('toastMessage');

    // --- HEADER SCROLLED EFFECT --- 
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- MOBILE MENU TOGGLE --- 
    hamburgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // --- RENDER MODELS CATALOG --- 
    function renderModels(items) {
        if (!modelsGrid) return;
        if (items.length === 0) {
            modelsGrid.innerHTML = `<div class="empty-cart-msg" style="grid-column: 1/-1;"><p>По вашему запросу гиперкаров не найдено.</p></div>`;
            return;
        }

        modelsGrid.innerHTML = items.map(car => `
            <div class="car-card" data-neuron-tilt>
                <div class="car-img-wrap">
                    <span class="car-badge-tag">${car.tag}</span>
                    <img src="${car.image}" alt="${car.name}" loading="lazy">
                </div>
                <div class="car-body">
                    <h3 class="car-title">${car.name}</h3>
                    <p class="car-desc">${car.desc}</p>
                    <div class="car-specs-grid">
                        <div class="car-spec-item">
                            <span>Мощность</span>
                            <span>${car.horsepower}</span>
                        </div>
                        <div class="car-spec-item">
                            <span>0-100 км/ч</span>
                            <span>${car.acceleration}</span>
                        </div>
                        <div class="car-spec-item">
                            <span>Макс. ск.</span>
                            <span>${car.topSpeed}</span>
                        </div>
                    </div>
                    <div class="car-footer">
                        <span class="car-price">${car.formattedPrice}</span>
                        <button class="btn btn-primary magnetic-btn add-to-cart-btn" data-id="${car.id}">
                            <i class="fa-solid fa-cart-plus"><span> Заказать</span></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        bindAddToCartButtons();
        init3DTilt();
    }

    renderModels(carsData);

    // --- FILTER & SEARCH --- 
    filterTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            filterTabs.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            const filter = e.target.getAttribute('data-filter');
            
            if (filter === 'all') {
                renderModels(carsData);
            } else {
                const filtered = carsData.filter(car => car.category === filter);
                renderModels(filtered);
            }
        });
    });

    if (carSearchInput) {
        carSearchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const filtered = carsData.filter(car => 
                car.name.toLowerCase().includes(term) || 
                car.desc.toLowerCase().includes(term) ||
                car.tag.toLowerCase().includes(term)
            );
            renderModels(filtered);
        });
    }

    // --- CART FUNCTIONALITY --- 
    function toggleCart(isOpen) {
        if (isOpen) {
            cartDrawer.classList.add('active');
            cartOverlay.classList.add('active');
        } else {
            cartDrawer.classList.remove('active');
            cartOverlay.classList.remove('active');
        }
    }

    cartToggleBtn.addEventListener('click', () => toggleCart(true));
    closeCartBtn.addEventListener('click', () => toggleCart(false));
    cartOverlay.addEventListener('click', () => toggleCart(false));

    function addToCart(item) {
        cart.push(item);
        updateCartUI();
        showToast(`Гиперкар ${item.name} добавлен в корзину резерва!`);
        toggleCart(true);
    }

    function removeFromCart(index) {
        cart.splice(index, 1);
        updateCartUI();
    }

    function updateCartUI() {
        cartBadge.textContent = cart.length;
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart-msg">
                    <i class="fa-solid fa-car-side"></i>
                    <p>Ваша корзина пока пуста. Выберите гиперкар в каталоге или конфигураторе.</p>
                </div>
            `;
            cartTotalPrice.textContent = '€0';
            return;
        }

        let total = 0;
        cartItemsContainer.innerHTML = cart.map((item, idx) => {
            total += item.price;
            return `
                <div class="cart-item-card">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p>${item.details || 'Базовая комплектация'}</p>
                        <span class="cart-item-price">€${item.price.toLocaleString()}</span>
                    </div>
                    <button class="remove-cart-item" data-index="${idx}" aria-label="Удалить товар">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
        }).join('');

        cartTotalPrice.textContent = `€${total.toLocaleString()}`;

        // Bind remove buttons
        document.querySelectorAll('.remove-cart-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.currentTarget.getAttribute('data-index'));
                removeFromCart(idx);
            });
        });
    }

    function bindAddToCartButtons() {
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                const car = carsData.find(c => c.id === id);
                if (car) {
                    addToCart({
                        name: car.name,
                        price: car.price,
                        image: car.image,
                        details: car.tag
                    });
                }
            });
        });
    }

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Корзина пуста. Добавьте автомобиль для заказа.');
            return;
        }
        showToast('Запрос на бронирование успешно направлен в главный офис Монако!');
        cart = [];
        updateCartUI();
        toggleCart(false);
    });

    // --- CONFIGURATOR LOGIC --- 
    let currentConfig = {
        model: 'Apex V12-R',
        price: 2450000,
        image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=1200&auto=format&fit=crop',
        color: 'Пламенный Красный',
        wheel: 'Кованый Матовый Карбон'
    };

    const modelBtns = document.querySelectorAll('.model-select-group .config-option-btn');
    modelBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            modelBtns.forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            currentConfig.model = e.currentTarget.getAttribute('data-model');
            currentConfig.price = parseInt(e.currentTarget.getAttribute('data-price'));
            currentConfig.image = e.currentTarget.getAttribute('data-img');
            updateConfiguratorUI();
        });
    });

    const swatches = document.querySelectorAll('.swatch');
    swatches.forEach(swatch => {
        swatch.addEventListener('click', (e) => {
            swatches.forEach(s => s.classList.remove('active'));
            e.currentTarget.classList.add('active');
            currentConfig.color = e.currentTarget.getAttribute('data-color-name');
            colorNameDisplay.textContent = currentConfig.color;
        });
    });

    const wheelBtns = document.querySelectorAll('.wheel-select-group .config-option-btn');
    wheelBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            wheelBtns.forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            currentConfig.wheel = e.currentTarget.getAttribute('data-wheel');
        });
    });

    function updateConfiguratorUI() {
        configCarImage.style.opacity = '0.3';
        setTimeout(() => {
            configCarImage.src = currentConfig.image;
            configCarImage.style.opacity = '1';
        }, 200);

        confModelName.textContent = currentConfig.model;
        confPriceTag.textContent = `от €${currentConfig.price.toLocaleString()}`;
    }

    addToCartConfigBtn.addEventListener('click', () => {
        addToCart({
            name: currentConfig.model,
            price: currentConfig.price,
            image: currentConfig.image,
            details: `${currentConfig.color}, Диски: ${currentConfig.wheel}`
        });
    });

    // --- TEST DRIVE MODAL --- 
    openTestDriveModal.addEventListener('click', () => {
        testDriveModal.classList.add('active');
    });

    closeModalBtn.addEventListener('click', () => {
        testDriveModal.classList.remove('active');
    });

    testDriveModal.addEventListener('click', (e) => {
        if (e.target === testDriveModal) {
            testDriveModal.classList.remove('active');
        }
    });

    testDriveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        testDriveModal.classList.remove('active');
        showToast('Заявка на тест-драйв принята! Менеджер свяжется с вами.');
        testDriveForm.reset();
    });

    // --- INFO MODAL (PRIVACY / TERMS) --- 
    function openInfoModal(tag, title, text) {
        infoModalTag.textContent = tag;
        infoModalTitle.textContent = title;
        infoModalBody.innerHTML = `<p>${text}</p>`;
        infoModal.classList.add('active');
    }

    if (footerPrivacyBtn) {
        footerPrivacyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openInfoModal('Юридическая защита', 'Политика конфиденциальности', 'Компания APEX MOTORS строго соблюдает конфиденциальность персональных данных владельцев эксклюзивных гиперкаров. Все запросы на бронирование и телеметрические данные защищены сквозным шифрованием высочайшего класса.');
        });
    }

    if (footerTermsBtn) {
        footerTermsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openInfoModal('Регламент заказа', 'Условия заказа и резервирования', 'Заказ гиперкаров лимитированных серий сопровождается подписанием персонального контракта в центральном шоуруме Монако или через защищенный шлюз с внесением возвратного депозита.');
        });
    }

    if (closeInfoModalBtn) {
        closeInfoModalBtn.addEventListener('click', () => {
            infoModal.classList.remove('active');
        });
    }

    if (infoModalCloseAction) {
        infoModalCloseAction.addEventListener('click', () => {
            infoModal.classList.remove('active');
        });
    }

    if (infoModal) {
        infoModal.addEventListener('click', (e) => {
            if (e.target === infoModal) {
                infoModal.classList.remove('active');
            }
        });
    }

    // --- NEWSLETTER --- 
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Вы успешно подписаны на закрытый клуб APEX!');
            newsletterForm.reset();
        });
    }

    // --- TOAST NOTIFICATION HELPER --- 
    function showToast(msg) {
        toastMessage.textContent = msg;
        toastNotification.classList.add('active');
        setTimeout(() => {
            toastNotification.classList.remove('active');
        }, 4000);
    }

    // --- 3D TILT EFFECT FOR CARDS --- 
    function init3DTilt() {
        const cards = document.querySelectorAll('.car-card');
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const xc = rect.width / 2;
                const yc = rect.height / 2;
                const dx = (x - xc) / xc;
                const dy = (y - yc) / yc;

                card.style.transform = `perspective(1000px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg) translateY(-6px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0)';
            });
        });
    }

    // --- ANIMATED NUMERIC COUNTERS (Intersection Observer) --- 
    const counters = document.querySelectorAll('.metric-value, .counter-target');
    let animated = false;

    const runCounters = () => {
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-count'));
            const decimals = parseInt(counter.getAttribute('data-decimals')) || 0;
            const prefix = counter.getAttribute('data-prefix') || '';
            const suffix = counter.getAttribute('data-suffix') || '';
            let duration = 2000;
            let startTime = null;

            const updateCounter = (currentTime) => {
                if (!startTime) startTime = currentTime;
                let progress = currentTime - startTime;
                let current = Math.min(progress / duration, 1) * target;
                
                counter.textContent = prefix + current.toFixed(decimals) + suffix;

                if (progress < duration) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = prefix + target.toFixed(decimals) + suffix;
                }
            };

            requestAnimationFrame(updateCounter);
        });
    };

    const observerOptions = {
        root: null,
        threshold: 0.3
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                runCounters();
                animated = true;
            }
        });
    }, observerOptions);

    const heroMetrics = document.querySelector('.hero-metrics');
    if (heroMetrics) {
        observer.observe(heroMetrics);
    }
});