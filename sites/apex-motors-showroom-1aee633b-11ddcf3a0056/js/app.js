/* ========================================== */
// APEX MOTORS - APP LOGIC & INTERACTIVITY
/* ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- CARS DATA --- //
    const carsData = [
        {
            id: 1,
            brand: "Porsche",
            name: "Porsche 911 GT3 RS",
            category: "Суперкар",
            year: 2024,
            price: 32500000,
            priceFormatted: "32 500 000 ₽",
            power: "525 л.с.",
            acceleration: "3.2 с",
            engine: "4.0 л Boxer",
            maxSpeed: "296 км/ч",
            image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1000&q=80",
            description: "Бескомпромиссный трековый суперкар, допущенный для дорог общего пользования. Активная аэродинамика и гоночные технологии в каждой детали."
        },
        {
            id: 2,
            brand: "Ferrari",
            name: "Ferrari Roma",
            category: "Гранд Турер",
            year: 2023,
            price: 28900000,
            priceFormatted: "28 900 000 ₽",
            power: "620 л.с.",
            acceleration: "3.4 с",
            engine: "3.9 л V8 Turbo",
            maxSpeed: "320 км/ч",
            image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1000&q=80",
            description: "Элегантный и мощный гран-турер, вдохновленный культовым стилем Рима 1960-х годов. Идеальный баланс эстетики и бешеной динамики."
        },
        {
            id: 3,
            brand: "Lamborghini",
            name: "Lamborghini Huracan EVO",
            category: "Суперкар",
            year: 2023,
            price: 34000000,
            priceFormatted: "34 000 000 ₽",
            power: "640 л.с.",
            acceleration: "2.9 с",
            engine: "5.2 л V10",
            maxSpeed: "325 км/ч",
            image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=80",
            description: "Атмосферный V10 ревет на оборотах до 8500 об/мин. Полный привод и передовая система динамики LDVI превращают каждую поездку в событие."
        },
        {
            id: 4,
            brand: "Aston Martin",
            name: "Aston Martin DB12",
            category: "Гранд Турер",
            year: 2024,
            price: 29500000,
            priceFormatted: "29 500 000 ₽",
            power: "680 л.с.",
            acceleration: "3.6 с",
            engine: "4.0 л V8 Twin-Turbo",
            maxSpeed: "325 км/ч",
            image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=80",
            description: "Первый в мире Super Tourer. Невероятная роскошь британской ручной сборки объединена с бескомпромиссной мощностью нового поколения."
        },
        {
            id: 5,
            brand: "Mercedes-Benz",
            name: "Mercedes-Benz S-Class Maybach",
            category: "Седан",
            year: 2024,
            price: 26000000,
            priceFormatted: "26 000 000 ₽",
            power: "503 л.с.",
            acceleration: "4.8 с",
            engine: "4.0 л V8 Biturbo",
            maxSpeed: "250 км/ч",
            image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80",
            description: "Эталон абсолютного комфорта и представительского статуса. Изысканный салон, инновационные мультимедиа и плавной ход."
        },
        {
            id: 6,
            brand: "BMW",
            name: "BMW M760e xDrive",
            category: "Седан",
            year: 2024,
            price: 21500000,
            priceFormatted: "21 500 000 ₽",
            power: "571 л.с.",
            acceleration: "4.3 с",
            engine: "3.0 л Hybrid",
            maxSpeed: "250 км/ч",
            image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80",
            description: "Инновационный флагман баварского концерна. Передовые гибридные технологии и безупречная динамика M-серии в кузове люкс."
        },
        {
            id: 7,
            brand: "Range Rover",
            name: "Range Rover SV Autobiography",
            category: "SUV / Кроссовер",
            year: 2024,
            price: 27500000,
            priceFormatted: "27 500 000 ₽",
            power: "530 л.с.",
            acceleration: "4.6 с",
            engine: "4.4 л V8",
            maxSpeed: "250 км/ч",
            image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80",
            description: "Вершина британского инженерного искусства. Роскошный внедорожник для любых дорог с непревзойденным уровнем отделки."
        },
        {
            id: 8,
            brand: "Audi",
            name: "Audi RS7 Performance",
            category: "Купе",
            year: 2024,
            price: 19800000,
            priceFormatted: "19 800 000 ₽",
            power: "630 л.с.",
            acceleration: "3.4 с",
            engine: "4.0 л V8 TFSI",
            maxSpeed: "305 км/ч",
            image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80",
            description: "Спортивный фастбек с сумасшедшим разгоном и агрессивным дизайном. Идеален для динамичной повседневной езды."
        },
        {
            id: 9,
            brand: "Bentley",
            name: "Bentley Continental GT Speed",
            category: "Гранд Турер",
            year: 2024,
            price: 35000000,
            priceFormatted: "35 000 000 ₽",
            power: "659 л.с.",
            acceleration: "3.6 с",
            engine: "6.0 л W12",
            maxSpeed: "335 км/ч",
            image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80",
            description: "Мощнейший британский гран-турер с легендарным двигателем W12 и ручной отделкой кожей и ценными породами дерева."
        },
        {
            id: 10,
            brand: "Porsche",
            name: "Porsche Cayenne Turbo GT",
            category: "SUV / Кроссовер",
            year: 2024,
            price: 24500000,
            priceFormatted: "24 500 000 ₽",
            power: "650 л.с.",
            acceleration: "3.3 с",
            engine: "4.0 л V8",
            maxSpeed: "300 км/ч",
            image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
            description: "Самый быстрый и бескомпромиссный кроссовер Нюрбургринга. Рекордсмен в своем классе с динамикой спорткара."
        }
    ];

    // State
    let favorites = JSON.parse(localStorage.getItem('apex_favorites')) || [];
    
    // DOM Elements
    const header = document.getElementById('header');
    const carsGrid = document.getElementById('carsGrid');
    const searchInput = document.getElementById('searchInput');
    const brandFilter = document.getElementById('brandFilter');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortSelect = document.getElementById('sortSelect');
    const emptyState = document.getElementById('emptyState');
    const resetFiltersBtn = document.getElementById('resetFilters');
    
    const favoritesBtn = document.getElementById('favoritesBtn');
    const favoritesCount = document.getElementById('favoritesCount');
    const favoritesDrawer = document.getElementById('favoritesDrawer');
    const drawerBackdrop = document.getElementById('drawerBackdrop');
    const drawerClose = document.getElementById('drawerClose');
    const favoritesList = document.getElementById('favoritesList');
    const bookAllFavorites = document.getElementById('bookAllFavorites');

    const carModal = document.getElementById('carModal');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const modalClose = document.getElementById('modalClose');
    const modalBody = document.getElementById('modalBody');

    const storyModal = document.getElementById('storyModal');
    const storyModalBackdrop = document.getElementById('storyModalBackdrop');
    const storyModalClose = document.getElementById('storyModalClose');
    const storyModalBody = document.getElementById('storyModalBody');

    const mobileToggle = document.getElementById('mobileToggle');
    const openTestDriveBtn = document.getElementById('openTestDrive');

    // Notification Helper
    function showNotification(text) {
        const notif = document.getElementById('notification');
        const notifText = document.getElementById('notification-text');
        notifText.textContent = text;
        notif.classList.add('show');
        setTimeout(() => {
            notif.classList.remove('show');
        }, 3000);
    }

    if (openTestDriveBtn) {
        openTestDriveBtn.addEventListener('click', () => {
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // --- HEADER SCROLL EFFECT --- //
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- HERO SLIDER --- //
    const heroImages = document.querySelectorAll('.hero-image');
    const heroDots = document.querySelectorAll('.hero-slider-dots .dot');
    let currentSlide = 0;
    let slideInterval;

    function setSlide(index) {
        heroImages.forEach(img => img.classList.remove('active'));
        heroDots.forEach(dot => dot.classList.remove('active'));
        
        currentSlide = index;
        heroImages[currentSlide].classList.add('active');
        heroDots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        let next = (currentSlide + 1) % heroImages.length;
        setSlide(next);
    }

    slideInterval = setInterval(nextSlide, 5000);

    heroDots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            setSlide(idx);
            slideInterval = setInterval(nextSlide, 5000);
        });
    });

    // --- RENDER CARDS --- //
    function renderCars(data) {
        carsGrid.innerHTML = '';
        if (data.length === 0) {
            emptyState.style.display = 'block';
            return;
        }
        emptyState.style.display = 'none';

        data.forEach(car => {
            const isFav = favorites.includes(car.id);
            const card = document.createElement('div');
            card.className = 'car-card';
            card.innerHTML = `
                <div class="car-image-wrap">
                    <img src="${car.image}" alt="${car.name}" loading="lazy">
                    <span class="car-badge">${car.category}</span>
                    <button class="favorite-car-btn ${isFav ? 'active' : ''}" data-id="${car.id}" aria-label="В избранное">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                    </button>
                </div>
                <div class="car-body">
                    <div class="car-title-row">
                        <h3 class="car-title">${car.name}</h3>
                        <span class="car-year">${car.year}</span>
                    </div>
                    <div class="car-specs">
                        <div class="spec-item">
                            <span class="spec-label">Мощность</span>
                            <span class="spec-val">${car.power}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Разгон</span>
                            <span class="spec-val">${car.acceleration}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Двигатель</span>
                            <span class="spec-val">${car.engine.split(' ')[0]}</span>
                        </div>
                    </div>
                    <div class="car-footer">
                        <div class="car-price">${car.priceFormatted}</div>
                        <button class="btn-outline view-car-btn" data-id="${car.id}">Подробнее</button>
                    </div>
                </div>
            `;
            carsGrid.appendChild(card);
        });

        attachCardEvents();
    }

    // --- FILTER & SEARCH LOGIC --- //
    function filterCars() {
        let query = searchInput.value.toLowerCase().trim();
        let brand = brandFilter.value;
        let category = categoryFilter.value;
        let sort = sortSelect.value;

        let result = carsData.filter(car => {
            let matchQuery = car.name.toLowerCase().includes(query) || car.brand.toLowerCase().includes(query);
            let matchBrand = brand === 'all' || car.brand === brand;
            let matchCat = category === 'all' || car.category === category;
            return matchQuery && matchBrand && matchCat;
        });

        if (sort === 'price-asc') {
            result.sort((a, b) => a.price - b.price);
        } else if (sort === 'price-desc') {
            result.sort((a, b) => b.price - a.price);
        } else if (sort === 'power') {
            result.sort((a, b) => parseInt(b.power) - parseInt(a.power));
        }

        renderCars(result);
    }

    searchInput.addEventListener('input', filterCars);
    brandFilter.addEventListener('change', filterCars);
    categoryFilter.addEventListener('change', filterCars);
    sortSelect.addEventListener('change', filterCars);

    resetFiltersBtn.addEventListener('click', () => {
        searchInput.value = '';
        brandFilter.value = 'all';
        categoryFilter.value = 'all';
        sortSelect.value = 'default';
        renderCars(carsData);
    });

    window.filterByBrand = function(brandName) {
        brandFilter.value = brandName;
        filterCars();
        window.location.hash = '#catalog';
    };

    // --- CARD EVENTS (Favorites & Details) --- //
    function attachCardEvents() {
        // Favorite toggles
        document.querySelectorAll('.favorite-car-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                toggleFavorite(id);
            });
        });

        // View details
        document.querySelectorAll('.view-car-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.dataset.id);
                openCarModal(id);
            });
        });
    }

    function toggleFavorite(id) {
        const index = favorites.indexOf(id);
        if (index > -1) {
            favorites.splice(index, 1);
            showNotification('Автомобиль удален из избранного');
        } else {
            favorites.push(id);
            showNotification('Автомобиль добавлен в избранное');
        }
        localStorage.setItem('apex_favorites', JSON.stringify(favorites));
        updateFavoritesCount();
        filterCars();
        renderFavoritesDrawer();
    }

    function updateFavoritesCount() {
        favoritesCount.textContent = favorites.length;
    }
    updateFavoritesCount();

    // --- DETAILS MODAL --- //
    function openCarModal(id) {
        const car = carsData.find(c => c.id === id);
        if (!car) return;

        modalBody.innerHTML = `
            <div class="detail-grid">
                <div class="detail-gallery">
                    <img src="${car.image}" alt="${car.name}">
                </div>
                <div class="detail-info">
                    <span class="section-subtitle">${car.brand} • ${car.category}</span>
                    <h2>${car.name} (${car.year})</h2>
                    <div class="detail-price">${car.priceFormatted}</div>
                    <p style="color: var(--text-muted); margin-bottom: 24px;">${car.description}</p>
                    
                    <div class="detail-specs-grid">
                        <div class="ds-card">
                            <span class="ds-label">Мощность</span>
                            <div class="ds-val">${car.power}</div>
                        </div>
                        <div class="ds-card">
                            <span class="ds-label">Разгон 0-100</span>
                            <div class="ds-val">${car.acceleration}</div>
                        </div>
                        <div class="ds-card">
                            <span class="ds-label">Двигатель</span>
                            <div class="ds-val">${car.engine}</div>
                        </div>
                        <div class="ds-card">
                            <span class="ds-label">Макс. скорость</span>
                            <div class="ds-val">${car.maxSpeed}</div>
                        </div>
                    </div>

                    <div style="display: flex; gap: 16px;">
                        <button class="btn-gold" style="flex: 1;" onclick="bookTestDriveWithCar('${car.name}')">Записаться на показ</button>
                        <button class="btn-outline" onclick="toggleFavoriteModal(${car.id})">${favorites.includes(car.id) ? 'В избранном' : 'В избранное'}</button>
                    </div>
                </div>
            </div>
        `;

        carModal.classList.add('open');
        carModal.setAttribute('aria-hidden', 'false');
    }

    function closeCarModal() {
        carModal.classList.remove('open');
        carModal.setAttribute('aria-hidden', 'true');
    }

    modalClose.addEventListener('click', closeCarModal);
    modalBackdrop.addEventListener('click', closeCarModal);

    window.toggleFavoriteModal = function(id) {
        toggleFavorite(id);
        openCarModal(id);
    };

    window.bookTestDriveWithCar = function(carName) {
        closeCarModal();
        document.getElementById('clientCar').value = carName;
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        showNotification(`Выбран автомобиль: ${carName}`);
    };

    // --- FAVORITES DRAWER --- //
    function renderFavoritesDrawer() {
        favoritesList.innerHTML = '';
        if (favorites.length === 0) {
            favoritesList.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 40px 0;">Список избранного пуст</p>';
            return;
        }

        favorites.forEach(id => {
            const car = carsData.find(c => c.id === id);
            if (car) {
                const item = document.createElement('div');
                item.className = 'drawer-item';
                item.innerHTML = `
                    <img src="${car.image}" alt="${car.name}">
                    <div class="drawer-item-info">
                        <h4>${car.name}</h4>
                        <span>${car.priceFormatted}</span>
                    </div>
                    <button class="remove-fav" onclick="removeFromFav(${car.id})" aria-label="Удалить из избранного">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                `;
                favoritesList.appendChild(item);
            }
        });
    }

    window.removeFromFav = function(id) {
        toggleFavorite(id);
        renderFavoritesDrawer();
    };

    favoritesBtn.addEventListener('click', () => {
        renderFavoritesDrawer();
        favoritesDrawer.classList.add('open');
        favoritesDrawer.setAttribute('aria-hidden', 'false');
    });

    function closeFavoritesDrawer() {
        favoritesDrawer.classList.remove('open');
        favoritesDrawer.setAttribute('aria-hidden', 'true');
    }

    drawerClose.addEventListener('click', closeFavoritesDrawer);
    drawerBackdrop.addEventListener('click', closeFavoritesDrawer);

    bookAllFavorites.addEventListener('click', () => {
        closeFavoritesDrawer();
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        showNotification('Переход к заявке по избранным авто');
    });

    // --- CONFIGURATOR LOGIC --- //
    const configSteps = document.querySelectorAll('.config-steps .step');
    const configQuestionTitle = document.getElementById('configQuestionTitle');
    const configOptions = document.getElementById('configOptions');
    const configNextBtn = document.getElementById('configNextBtn');
    const configFormContainer = document.getElementById('configFormContainer');
    const configResult = document.getElementById('configResult');
    const configRestartBtn = document.getElementById('configRestartBtn');
    const configViewCarBtn = document.getElementById('configViewCarBtn');

    let currentConfigStep = 1;
    let userSelections = {};

    const questions = [
        {
            title: "Шаг 1: Для каких целей вам нужен автомобиль?",
            options: [
                { text: "Трек-дни и адреналин", val: "track" },
                { text: "Повседневные поездки по городу", val: "city" },
                { text: "Комфортные путешествия", val: "travel" }
            ]
        },
        {
            title: "Шаг 2: Какой стиль вождения вы предпочитаете?",
            options: [
                { text: "Агрессивный, спортивный", val: "sport" },
                { text: "Динамичный и уверенный", val: "dynamic" },
                { text: "Статусный комфорт и плавной ход", val: "comfort" }
            ]
        },
        {
            title: "Шаг 3: Предпочтительный тип кузова?",
            options: [
                { text: "Суперкар / Купе", val: "supercar" },
                { text: "Седан представительского класса", val: "sedan" },
                { text: "Премиальный SUV / Внедорожник", val: "suv" }
            ]
        }
    ];

    let selectedOptionVal = "track";

    function loadConfigStep(stepIndex) {
        currentConfigStep = stepIndex;
        configSteps.forEach(s => {
            if (parseInt(s.dataset.step) === stepIndex) {
                s.classList.add('active');
            } else {
                s.classList.remove('active');
            }
        });

        const q = questions[stepIndex - 1];
        configQuestionTitle.textContent = q.title;
        configOptions.innerHTML = '';

        q.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = `config-option ${idx === 0 ? 'active' : ''}`;
            btn.textContent = opt.text;
            btn.dataset.val = opt.val;
            selectedOptionVal = q.options[0].val;

            btn.addEventListener('click', () => {
                document.querySelectorAll('.config-option').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                selectedOptionVal = opt.val;
            });

            configOptions.appendChild(btn);
        });

        if (stepIndex === 3) {
            configNextBtn.textContent = 'Подобрать автомобиль';
        } else {
            configNextBtn.textContent = 'Далее';
        }
    }

    configNextBtn.addEventListener('click', () => {
        userSelections[`step${currentConfigStep}`] = selectedOptionVal;
        if (currentConfigStep < 3) {
            loadConfigStep(currentConfigStep + 1);
        } else {
            showConfigResult();
        }
    });

    function showConfigResult() {
        configFormContainer.style.display = 'none';
        configResult.style.display = 'block';

        // Pick recommended car based on selection
        let recommended = carsData[0];
        if (userSelections.step3 === 'sedan') recommended = carsData[4];
        else if (userSelections.step3 === 'suv') recommended = carsData[6];
        else if (userSelections.step1 === 'travel') recommended = carsData[3];

        document.getElementById('resCarName').textContent = recommended.name;
        document.getElementById('resCarImg').src = recommended.image;
        document.getElementById('resCarSpecs').innerHTML = `
            <span>Мощность: ${recommended.power}</span>
            <span>Разгон: ${recommended.acceleration}</span>
            <span>Цена: ${recommended.priceFormatted}</span>
        `;

        configViewCarBtn.onclick = () => openCarModal(recommended.id);
    }

    configRestartBtn.addEventListener('click', () => {
        configResult.style.display = 'none';
        configFormContainer.style.display = 'block';
        loadConfigStep(1);
    });

    // --- STORIES MODAL --- //
    const storiesData = {
        1: {
            title: "Анатомия скорости: почему атмосферные V12 возвращаются в моду",
            date: "12 Октября 2024",
            image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80",
            text: "В эпоху электрификации и тотального турбонаддува истинные ценители автомобильного искусства продолжают искать чистые эмоции. Атмосферные двигатели V12 от легендарных итальянских и британских марок остаются вершиной инженерной мысли. Звук выхлопа, линейная тяга без турбоямы и тепло механического совершенства создают неповторимую магию, неподвластную времени."
        },
        2: {
            title: "Искусство инвестиций в классические коллекционные авто",
            date: "28 Сентября 2024",
            image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1000&q=80",
            text: "Редкие лимитированные суперкары давно стали альтернативным классом активов для венчурных инвесторов и коллекционеров. Модели серий GT3 RS и ограниченные тиражи Ferrari демонстрируют стабильный рост стоимости на 10-15% ежегодно, превосходя многие традиционные фондовые индексы."
        },
        3: {
            title: "Закрытый трек-день APEX Club на Nürburgring",
            date: "14 Сентября 2024",
            image: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1000&q=80",
            text: "Программа APEX Track Experience предоставляет нашим клиентам возможность испытать предел возможностей своих суперкаров на легендарной Нордшляйфе под руководством профессиональных пилотов GT-серии. Безопасность, телеметрия и незабываемый адреналин."
        }
    };

    document.querySelectorAll('.story-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sId = link.dataset.story;
            const story = storiesData[sId];
            if (story) {
                storyModalBody.innerHTML = `
                    <img src="${story.image}" alt="${story.title}" style="width:100%; height:300px; object-fit:cover; border-radius:8px; margin-bottom:20px;">
                    <span class="section-subtitle">${story.date}</span>
                    <h2 style="font-family:var(--font-heading); font-size:1.8rem; margin-bottom:16px;">${story.title}</h2>
                    <p style="color:var(--text-muted); line-height:1.8;">${story.text}</p>
                `;
                storyModal.classList.add('open');
                storyModal.setAttribute('aria-hidden', 'false');
            }
        });
    });

    function closeStoryModal() {
        storyModal.classList.remove('open');
        storyModal.setAttribute('aria-hidden', 'true');
    }

    storyModalClose.addEventListener('click', closeStoryModal);
    storyModalBackdrop.addEventListener('click', closeStoryModal);

    // --- MOBILE MENU --- //
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    mobileMenu.innerHTML = `
        <button class="mobile-menu-close" id="mobileMenuClose" aria-label="Закрыть меню">&times;</button>
        <a href="#catalog" class="mob-link">Модельный ряд</a>
        <a href="#configurator" class="mob-link">Конфигуратор</a>
        <a href="#stories" class="mob-link">Истории</a>
        <a href="#advantages" class="mob-link">Преимущества</a>
        <a href="#contact" class="mob-link">Контакты</a>
    `;
    document.body.appendChild(mobileMenu);

    mobileToggle.addEventListener('click', () => {
        mobileMenu.classList.add('open');
    });

    document.getElementById('mobileMenuClose').addEventListener('click', () => {
        mobileMenu.classList.remove('open');
    });

    mobileMenu.querySelectorAll('.mob-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
        });
    });

    // --- FORMS & DEMO SUBMISSION --- //
    const testDriveForm = document.getElementById('testDriveForm');
    testDriveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('clientName').value;
        showNotification(`Спасибо, ${name}! Заявка принята. (Демонстрационный режим)`);
        testDriveForm.reset();
    });

    const newsletterForm = document.getElementById('newsletterForm');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Вы успешно подписаны на закрытый дайджест!');
        newsletterForm.reset();
    });

    // --- STATS COUNTER ANIMATION --- //
    const statNums = document.querySelectorAll('.stat-num');
    let animated = false;

    function animateStats() {
        if (animated) return;
        const heroSection = document.getElementById('hero');
        
        if (heroSection) {
            statNums.forEach(num => {
                const target = parseInt(num.dataset.count);
                const suffix = num.dataset.suffix || '';
                let count = 0;
                const inc = target / 50;

                const updateCount = () => {
                    count += inc;
                    if (count < target) {
                        num.textContent = Math.ceil(count) + suffix;
                        setTimeout(updateCount, 30);
                    } else {
                        num.textContent = target + suffix;
                    }
                };
                updateCount();
            });
            animated = true;
        }
    }

    // Initial render
    renderCars(carsData);
    setTimeout(animateStats, 500);
});