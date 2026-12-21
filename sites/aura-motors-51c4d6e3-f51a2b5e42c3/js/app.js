document.addEventListener('DOMContentLoaded', () => {
    // Данные автомобилей автосалона
    const carsData = [
        {
            id: 1,
            brand: "porsche",
            name: "Porsche Taycan Turbo S",
            category: "ev",
            status: "available",
            price: 21500000,
            oldPrice: 23000000,
            year: 2024,
            power: "761 л.с.",
            acceleration: "2.8 с",
            range: "628 км",
            image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80",
            description: "Флагманский электрический спорткар в эксклюзивном цвете Frozen Blue. Полный привод, максимальная комплектация с карбон-керамическими тормозами и панорамной крышей."
        },
        {
            id: 2,
            brand: "audi",
            name: "Audi RS e-tron GT",
            category: "ev",
            status: "available",
            price: 18900000,
            oldPrice: 19800000,
            year: 2024,
            power: "646 л.с.",
            acceleration: "3.3 с",
            range: "488 км",
            image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80",
            description: "Инновационный электрогранд-турер немецкого концерна. Невероятная динамика разгона и роскошный кожаный салон Valcona с карбоновыми вставками."
        },
        {
            id: 3,
            brand: "bmw",
            name: "BMW M5 Competition (F90 LCI)",
            category: "sedan",
            status: "available",
            price: 19200000,
            oldPrice: null,
            year: 2023,
            power: "625 л.с.",
            acceleration: "3.3 с",
            range: "Бензин",
            image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80",
            description: "Легендарный спортивный седан в цвете Indivudual Frozen Marina Bay Blue. Полный привод M xDrive, выхлоп Akrapovic, аудиосистема Bowers & Wilkins."
        },
        {
            id: 4,
            brand: "zeekr",
            name: "Zeekr 001 FR Performance",
            category: "ev",
            status: "available",
            price: 11500000,
            oldPrice: 12400000,
            year: 2024,
            power: "1300 л.с.",
            acceleration: "2.02 с",
            range: "550 км",
            image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80",
            description: "Квадромоторный электрический монстр мощностью 1300 лошадиных сил. Экстремальный аэродинамический обвес из углеволокна и танковый разворот."
        },
        {
            id: 5,
            brand: "mercedes",
            name: "Mercedes-AMG G 63 4x4²",
            category: "suv",
            status: "order",
            price: 38500000,
            oldPrice: null,
            year: 2024,
            power: "585 л.с.",
            acceleration: "4.5 с",
            range: "Бензин",
            image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&w=800&q=80",
            description: "Внедорожный эксклюзив на портальных мостах. Максимальный дорожный просвет, отделка салона эксклюзивной кожей Manufaktur и элементы интерьера из карбона."
        },
        {
            id: 6,
            brand: "lamborghini",
            name: "Lamborghini Urus S",
            category: "suv",
            status: "available",
            price: 42000000,
            oldPrice: 45000000,
            year: 2024,
            power: "666 л.с.",
            acceleration: "3.5 с",
            range: "Бензин",
            image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80",
            description: "Обновленный супер-кроссовер с бескомпромиссным характером. V8 битурбо, активные стабилизаторы крена и карбоновый капот в заводском исполнении."
        }
    ];

    // Состояние приложения
    let favorites = JSON.parse(localStorage.getItem('aura_favs')) || [];
    let compareList = JSON.parse(localStorage.getItem('aura_comp')) || [];
    let currentTab = 'all';
    let currentSearch = '';
    let currentSort = 'default';

    // Элементы DOM
    const carsGrid = document.getElementById('carsGrid');
    const searchInput = document.getElementById('searchInput');
    const sortSelect = document.getElementById('sortSelect');
    const tabButtons = document.querySelectorAll('.tab-btn');
    const emptyCatalog = document.getElementById('emptyCatalog');
    const resetFiltersBtn = document.getElementById('resetFilters');
    const favBadge = document.getElementById('favBadge');
    const compareBadge = document.getElementById('compareBadge');
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    // Модальные окна
    const carModal = document.getElementById('carModal');
    const closeModal = document.getElementById('closeModal');
    const modalBodyContent = document.getElementById('modalBodyContent');

    const callbackModal = document.getElementById('callbackModal');
    const openCallbackModal = document.getElementById('openCallbackModal');
    const closeCallbackModal = document.getElementById('closeCallbackModal');
    const openTestDriveHero = document.getElementById('openTestDriveHero');
    const openCreditModal = document.getElementById('openCreditModal');
    const modalTitleText = document.getElementById('modalTitleText');
    const modalDescText = document.getElementById('modalDescText');
    const generalModalForm = document.getElementById('generalModalForm');

    const favoritesModal = document.getElementById('favoritesModal');
    const openFavorites = document.getElementById('openFavorites');
    const closeFavoritesModal = document.getElementById('closeFavoritesModal');
    const favoritesListContainer = document.getElementById('favoritesListContainer');

    const compareModal = document.getElementById('compareModal');
    const openCompare = document.getElementById('openCompare');
    const closeCompareModal = document.getElementById('closeCompareModal');
    const compareTableContainer = document.getElementById('compareTableContainer');

    const toastNotification = document.getElementById('toastNotification');
    const toastText = document.getElementById('toastText');

    // Форма обратной связи на главной
    const feedbackForm = document.getElementById('feedbackForm');
    const quickFilterForm = document.getElementById('quickFilterForm');

    // Инициализация
    function init() {
        renderCars();
        updateBadges();
        setupEventListeners();
        setupCalculator();
        setupGsapAnimations();
    }

    // Анимации и счетчики через GSAP
    function setupGsapAnimations() {
        if (typeof gsap === 'undefined') return;
        
        // Регистрация плагина ScrollTrigger если доступен
        if (typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
        }

        // Автоматическая обработка элементов с data-count
        const counters = document.querySelectorAll('[data-count]');
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-count'));
            const decimals = parseInt(counter.getAttribute('data-decimals')) || 0;
            const suffix = counter.getAttribute('data-suffix') || '';
            const prefix = counter.getAttribute('data-prefix') || '';
            const duration = parseFloat(counter.getAttribute('data-duration')) || 2;

            const obj = { val: 0 };
            
            const updateCounter = () => {
                counter.textContent = prefix + obj.val.toFixed(decimals) + suffix;
            };

            if (typeof ScrollTrigger !== 'undefined') {
                gsap.to(obj, {
                    val: target,
                    duration: duration,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: counter,
                        start: 'top 85%',
                        once: true
                    },
                    onUpdate: updateCounter
                });
            } else {
                gsap.to(obj, {
                    val: target,
                    duration: duration,
                    ease: 'power2.out',
                    onUpdate: updateCounter
                });
            }
        });
    }

    // Рендер каталога автомобилей
    function renderCars() {
        let filtered = carsData.filter(car => {
            // Таб
            if (currentTab === 'available' && car.status !== 'available') return false;
            if (currentTab === 'order' && car.status !== 'order') return false;
            if (currentTab === 'ev' && car.category !== 'ev') return false;

            // Поиск
            if (currentSearch) {
                const query = currentSearch.toLowerCase();
                const matchName = car.name.toLowerCase().includes(query);
                const matchBrand = car.brand.toLowerCase().includes(query);
                const matchDesc = car.description.toLowerCase().includes(query);
                if (!matchName && !matchBrand && !matchDesc) return false;
            }
            return true;
        });

        // Сортировка
        if (currentSort === 'price-asc') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (currentSort === 'price-desc') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (currentSort === 'year-desc') {
            filtered.sort((a, b) => b.year - a.year);
        }

        if (filtered.length === 0) {
            carsGrid.style.display = 'none';
            emptyCatalog.style.display = 'block';
            return;
        }

        carsGrid.style.display = 'grid';
        emptyCatalog.style.display = 'none';

        carsGrid.innerHTML = filtered.map(car => {
            const isFav = favorites.includes(car.id);
            const isComp = compareList.includes(car.id);
            const statusText = car.status === 'available' ? 'В наличии' : 'Под заказ';
            const statusClass = car.status === 'available' ? 'highlight' : '';

            return `
                <div class="car-card" data-id="${car.id}">
                    <div class="car-image-container">
                        <img src="${car.image}" alt="${car.name}" class="car-img" loading="lazy">
                        <div class="car-badges">
                            <span class="badge-tag ${statusClass}">${statusText}</span>
                            <span class="badge-tag">${car.year} г.</span>
                        </div>
                        <div class="car-top-actions">
                            <button class="card-action-btn toggle-fav ${isFav ? 'active' : ''}" data-id="${car.id}" title="В избранное" aria-label="В избранное">
                                <svg width="16" height="16" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                            </button>
                            <button class="card-action-btn toggle-comp ${isComp ? 'active' : ''}" data-id="${car.id}" title="Сравнить" aria-label="Сравнить">
                                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 20V10M12 20V4M6 20v-6"></path></svg>
                            </button>
                        </div>
                    </div>
                    <div class="car-content">
                        <h3 class="car-title">${car.name}</h3>
                        <p class="car-desc" style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 15px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${car.description}</p>
                        <div class="car-specs">
                            <div class="spec-item">
                                <span class="spec-val">${car.power}</span>
                                <span class="spec-lbl">Мощность</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-val">${car.acceleration}</span>
                                <span class="spec-lbl">0-100 км/ч</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-val">${car.range}</span>
                                <span class="spec-lbl">Запас хода</span>
                            </div>
                        </div>
                        <div class="car-footer">
                            <div>
                                ${car.oldPrice ? `<span class="car-price-old">${formatPrice(car.oldPrice)}</span>` : ''}
                                <span class="car-price">${formatPrice(car.price)}</span>
                            </div>
                            <button class="btn btn-primary open-details" data-id="${car.id}" style="padding: 10px 18px; font-size: 0.85rem;">Подробнее</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        attachCardEvents();
    }

    function formatPrice(val) {
        return new Intl.NumberFormat('ru-RU').format(val) + ' ₽';
    }

    // Навешивание событий на карточки
    function attachCardEvents() {
        document.querySelectorAll('.open-details').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                openCarDetailsModal(id);
            });
        });

        document.querySelectorAll('.toggle-fav').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                toggleFavorite(id);
            });
        });

        document.querySelectorAll('.toggle-comp').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                toggleCompare(id);
            });
        });
    }

    // Избранное
    function toggleFavorite(id) {
        const index = favorites.indexOf(id);
        if (index > -1) {
            favorites.splice(index, 1);
            showToast('Автомобиль удален из избранного');
        } else {
            favorites.push(id);
            showToast('Автомобиль добавлен в избранное');
        }
        localStorage.setItem('aura_favs', JSON.stringify(favorites));
        updateBadges();
        renderCars();
    }

    // Сравнение
    function toggleCompare(id) {
        const index = compareList.indexOf(id);
        if (index > -1) {
            compareList.splice(index, 1);
            showToast('Автомобиль удален из сравнения');
        } else {
            if (compareList.length >= 3) {
                showToast('Для сравнения доступно максимум 3 автомобиля');
                return;
            }
            compareList.push(id);
            showToast('Автомобиль добавлен в сравнение');
        }
        localStorage.setItem('aura_comp', JSON.stringify(compareList));
        updateBadges();
        renderCars();
    }

    function updateBadges() {
        favBadge.textContent = favorites.length;
        compareBadge.textContent = compareList.length;
    }

    // Детали автомобиля
    function openCarDetailsModal(id) {
        const car = carsData.find(c => c.id === id);
        if (!car) return;

        modalBodyContent.innerHTML = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px; align-items: center;" class="modal-car-grid">
                <div>
                    <img src="${car.image}" alt="${car.name}" style="border-radius: 16px; width: 100%; height: 280px; object-fit: cover;">
                </div>
                <div>
                    <span class="section-tag">${car.brand.toUpperCase()}</span>
                    <h3 style="font-family: 'Syne', sans-serif; font-size: 1.75rem; margin-bottom: 10px;">${car.name}</h3>
                    <p style="color: var(--text-secondary); margin-bottom: 20px; font-size: 0.9rem;">${car.description}</p>
                    <div style="font-size: 1.5rem; font-weight: 700; font-family: 'Syne', sans-serif; margin-bottom: 20px;">${formatPrice(car.price)}</div>
                    <button class="btn btn-primary btn-block" id="bookCarBtn" data-name="${car.name}">Забронировать автомобиль</button>
                </div>
            </div>
        `;
        carModal.classList.add('active');

        document.getElementById('bookCarBtn').addEventListener('click', () => {
            carModal.classList.remove('active');
            openCallbackModalFn(`Бронирование: ${car.name}`, 'Заполните данные для закрепления автомобиля за вами.');
        });
    }

    // Калькулятор
    function setupCalculator() {
        const priceRange = document.getElementById('carPriceRange');
        const initialRange = document.getElementById('initialRange');
        const termRange = document.getElementById('termRange');

        const priceVal = document.getElementById('priceVal');
        const initialVal = document.getElementById('initialVal');
        const termVal = document.getElementById('termVal');

        const resultValue = document.getElementById('resultValue');
        const resLoanSum = document.getElementById('resLoanSum');

        function calculate() {
            const price = parseInt(priceRange.value);
            const initial = parseInt(initialRange.value);
            const term = parseInt(termRange.value);

            const loanSum = Math.max(0, price - initial);
            const annualRate = 0.049;
            const monthlyRate = annualRate / 12;
            
            // Аннуитетный платеж
            const monthlyPayment = (loanSum * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);

            priceVal.textContent = formatPrice(price);
            initialVal.textContent = formatPrice(initial);
            termVal.textContent = term + ' месяцев';

            resultValue.innerHTML = Math.round(monthlyPayment).toLocaleString('ru-RU') + ' ₽<small>/мес</small>';
            resLoanSum.textContent = formatPrice(loanSum);
        }

        if (priceRange) {
            priceRange.addEventListener('input', calculate);
            initialRange.addEventListener('input', calculate);
            termRange.addEventListener('input', calculate);
            calculate();
        }

        // Переключение табов калькулятора
        document.querySelectorAll('.calc-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                document.querySelectorAll('.calc-tab').forEach(t => t.classList.remove('active'));
                document.querySelectorAll('.calc-tab-content').forEach(c => c.classList.remove('active'));

                e.currentTarget.classList.add('active');
                const tabName = e.currentTarget.getAttribute('data-calc-tab');
                if (tabName === 'credit') {
                    document.getElementById('tabCredit').classList.add('active');
                    document.getElementById('resultLabelText').textContent = 'Ежемесячный платеж';
                } else {
                    document.getElementById('tabTradein').classList.add('active');
                    document.getElementById('resultLabelText').textContent = 'Оценочная стоимость (Trade-in)';
                    document.getElementById('resultValue').innerHTML = 'от 4 200 000 ₽';
                }
            });
        });
    }

    // Тост уведомления
    function showToast(text) {
        toastText.textContent = text;
        toastNotification.classList.add('show');
        setTimeout(() => {
            toastNotification.classList.remove('show');
        }, 3000);
    }

    // Обработчики событий интерфейса
    function setupEventListeners() {
        // Табы каталога
        tabButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                tabButtons.forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
                currentTab = e.currentTarget.getAttribute('data-tab');
                renderCars();
            });
        });

        // Быстрый фильтр по электрокарам
        document.querySelectorAll('[data-filter-ev]').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                currentTab = 'ev';
                tabButtons.forEach(b => {
                    if(b.getAttribute('data-tab') === 'ev') b.classList.add('active');
                    else b.classList.remove('active');
                });
                document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
                renderCars();
            });
        });

        // Поиск
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value.trim();
            renderCars();
        });

        // Сортировка
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderCars();
        });

        // Сброс фильтров
        resetFiltersBtn.addEventListener('click', () => {
            currentTab = 'all';
            currentSearch = '';
            currentSort = 'default';
            searchInput.value = '';
            sortSelect.value = 'default';
            tabButtons.forEach(b => {
                if(b.getAttribute('data-tab') === 'all') b.classList.add('active');
                else b.classList.remove('active');
            });
            renderCars();
        });

        // Быстрый фильтр из Hero
        quickFilterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const brand = document.getElementById('qBrand').value;
            const body = document.getElementById('qBody').value;
            
            if (body === 'ev') currentTab = 'ev';
            else currentTab = 'all';

            if (brand !== 'all') {
                currentSearch = brand;
                searchInput.value = brand;
            } else {
                currentSearch = '';
                searchInput.value = '';
            }

            document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
            renderCars();
        });

        // Мобильное меню
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });

        // Закрытие модальных окон
        closeModal.addEventListener('click', () => carModal.classList.remove('active'));
        closeCallbackModal.addEventListener('click', () => callbackModal.classList.remove('active'));
        closeFavoritesModal.addEventListener('click', () => favoritesModal.classList.remove('active'));
        closeCompareModal.addEventListener('click', () => compareModal.classList.remove('active'));

        window.addEventListener('click', (e) => {
            if (e.target === carModal) carModal.classList.remove('active');
            if (e.target === callbackModal) callbackModal.classList.remove('active');
            if (e.target === favoritesModal) favoritesModal.classList.remove('active');
            if (e.target === compareModal) compareModal.classList.remove('active');
        });

        // Кнопки вызова модалок
        openCallbackModal.addEventListener('click', () => openCallbackModalFn('Заказать звонок', 'Оставьте ваши контакты, и мы перезвоним через 2 минуты.'));
        openTestDriveHero.addEventListener('click', () => openCallbackModalFn('Запись на тест-драйв', 'Выберите удобное время посещения шоурума и тестирования авто.'));
        document.getElementById('openCreditModal').addEventListener('click', () => openCallbackModalFn('Заявка на автокредит', 'Специалист банка свяжется с вами для уточнения деталей.'));

        // Открытие избранного
        openFavorites.addEventListener('click', () => {
            renderFavoritesList();
            favoritesModal.classList.add('active');
        });

        // Открытие сравнения
        openCompare.addEventListener('click', () => {
            renderCompareTable();
            compareModal.classList.add('active');
        });

        // Отправка формы обратной связи
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Заявка успешно отправлена! Мы свяжемся с вами.');
            feedbackForm.reset();
        });

        generalModalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            callbackModal.classList.remove('active');
            showToast('Заявка принята! Ожидайте звонка менеджера.');
            generalModalForm.reset();
        });
    }

    function openCallbackModalFn(title, desc) {
        modalTitleText.textContent = title;
        modalDescText.textContent = desc;
        callbackModal.classList.add('active');
    }

    function renderFavoritesList() {
        if (favorites.length === 0) {
            favoritesListContainer.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 30px;">В избранном пока ничего нет.</p>';
            return;
        }
        const favCars = carsData.filter(c => favorites.includes(c.id));
        favoritesListContainer.innerHTML = favCars.map(car => `
            <div class="modal-car-item">
                <img src="${car.image}" alt="${car.name}" class="modal-car-thumb">
                <div style="flex: 1; margin-left: 15px;">
                    <h4 style="font-size: 1rem; margin-bottom: 4px;">${car.name}</h4>
                    <span style="color: var(--accent-primary); font-weight: 700;">${formatPrice(car.price)}</span>
                </div>
                <button class="btn btn-primary" style="padding: 8px 14px; font-size: 0.8rem;" onclick="window.openCarDetails(${car.id})">Подробнее</button>
            </div>
        `).join('');
    }

    window.openCarDetails = (id) => {
        favoritesModal.classList.remove('active');
        compareModal.classList.remove('active');
        openCarDetailsModal(id);
    };

    function compareTable() {
        if (compareList.length === 0) {
            compareTableContainer.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 30px;">Добавьте автомобили для сравнения (до 3 моделей).</p>';
            return;
        }
        const compCars = carsData.filter(c => compareList.includes(c.id));

        let html = '<table class="compare-table"><thead><tr><th>Характеристика</th>';
        compCars.forEach(car => html += `<th>${car.name}</th>`);
        html += '</tr></thead><tbody>';

        html += `<tr><td>Цена</td>${compCars.map(c => `<td><strong>${formatPrice(c.price)}</strong></td>`).join('')}</tr>`;
        html += `<tr><td>Год выпуска</td>${compCars.map(c => `<td>${c.year}</td>`).join('')}</tr>`;
        html += `<tr><td>Мощность</td>${compCars.map(c => `<td>${c.power}</td>`).join('')}</tr>`;
        html += `<tr><td>Разгон 0-100</td>${compCars.map(c => `<td>${c.acceleration}</td>`).join('')}</tr>`;
        html += `<tr><td>Запас хода / Топливо</td>${compCars.map(c => `<td>${c.range}</td>`).join('')}</tr>`;

        html += '</tbody></table>';
        compareTableContainer.innerHTML = html;
    }

    function renderCompareTable() {
        compareTable();
    }

    init();
});