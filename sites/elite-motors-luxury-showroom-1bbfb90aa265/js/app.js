/* ==========================================================================
   ELITE MOTORS - APPLICATION LOGIC
   ========================================================================== */

// Car Inventory Data
const carsData = [
    {
        id: 'bmw-m8-competition',
        brand: 'BMW',
        model: 'M8 Competition Coupe',
        year: 2024,
        mileage: 150,
        power: '625 л.с.',
        engine: '4.4 л V8 TwinPower',
        transmission: 'АКПП 8 ст.',
        drive: 'Полный (xDrive)',
        price: 24500000,
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1000'
        ],
        description: 'Флагманское купе BMW M8 Competition сочетает в себе бескомпромиссную динамику суперкара и роскошь представительского класса. Цвет кузова: Frozen Marina Bay Blue.',
        status: 'В наличии'
    },
    {
        id: 'mercedes-amg-gt',
        brand: 'Mercedes-Benz',
        model: 'AMG GT 63 S 4-Door',
        year: 2023,
        mileage: 2400,
        power: '639 л.с.',
        engine: '4.0 л V8 Biturbo',
        transmission: 'АКПП 9 ст.',
        drive: 'Полный (4MATIC+)',
        price: 28900000,
        image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1000'
        ],
        description: 'Четырехдверный спорткар с характером гоночного болида. Эксклюзивный матовый серый цвет Designo Selenite Grey Magno, салон из черной кожи Nappa с желтой строчкой.',
        status: 'В наличии'
    },
    {
        id: 'porsche-911-gt3',
        brand: 'Porsche',
        model: '911 GT3 RS (992)',
        year: 2024,
        mileage: 50,
        power: '525 л.с.',
        engine: '4.0 л атмосферный',
        transmission: 'PDK 7 ст.',
        drive: 'Задний',
        price: 49500000,
        image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000'
        ],
        description: 'Трековый суперкар, допущенный для дорог общего пользования. Аэродинамический обвес с активным антикрылом DRS, карбон-керамические тормоза.',
        status: 'В наличии'
    },
    {
        id: 'audi-rs6-avant',
        brand: 'Audi',
        model: 'RS6 Avant Performance',
        year: 2023,
        mileage: 4100,
        power: '630 л.с.',
        engine: '4.0 л V8 TFSI',
        transmission: 'АКПП 8 ст.',
        drive: 'Полный (quattro)',
        price: 22800000,
        image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1541348263662-e0626628d0cf?auto=format&fit=crop&q=80&w=1000'
        ],
        description: 'Легендарный универсал повышенной мощности в лимитированной версии Performance. Матовый карбоновый пакет, аудиосистема Bang & Olufsen High-End.',
        status: 'В наличии'
    },
    {
        id: 'lamborghini-huracan',
        brand: 'Lamborghini',
        model: 'Huracan Tecnica',
        year: 2023,
        mileage: 850,
        power: '640 л.с.',
        engine: '5.2 л V10',
        transmission: 'Робот 7 ст.',
        drive: 'Задний',
        price: 38900000,
        image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=1000'
        ],
        description: 'Заднеприводный суперкар с бескомпромиссным звуком атмосферного V10. Цвет кузова: Verde Selvans. Идеальное состояние.',
        status: 'В наличии'
    },
    {
        id: 'ferrari-f8-tributo',
        brand: 'Ferrari',
        model: 'F8 Tributo',
        year: 2022,
        mileage: 3200,
        power: '720 л.с.',
        engine: '3.9 л V8 Turbo',
        transmission: 'Робот 7 ст.',
        drive: 'Задний',
        price: 45000000,
        image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=1000'
        ],
        description: 'Дань уважения самому мощному двигателю V8 в истории марки. Rosso Corsa, карбоновые элементы интерьера и рулевое колесо со светодиодным индикатором.',
        status: 'В наличии'
    },
    {
        id: 'bentley-continental-gt',
        brand: 'Bentley',
        model: 'Continental GT Speed',
        year: 2024,
        mileage: 100,
        power: '659 л.с.',
        engine: '6.0 л W12',
        transmission: 'Робот 8 ст.',
        drive: 'Полный',
        price: 42000000,
        image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1000'
        ],
        description: 'Роскошный гранд-турер с мотором W12. Двойное остекление, вращающийся дисплей Bentley Rotating Display, отделка кожей Beluga.',
        status: 'В наличии'
    },
    {
        id: 'rolls-royce-cullinan',
        brand: 'Rolls-Royce',
        model: 'Cullinan Black Badge',
        year: 2024,
        mileage: 300,
        power: '600 л.с.',
        engine: '6.75 л V12',
        transmission: 'АКПП 8 ст.',
        drive: 'Полный',
        price: 78000000,
        image: 'https://images.unsplash.com/photo-1631548483845-9831d0639d4f?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1631548483845-9831d0639d4f?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1000'
        ],
        description: 'Самый роскошный внедорожник в темном исполнении Black Badge. Темный хром, колеса из карбона, звездное небо Shooting Star Headliner.',
        status: 'В наличии'
    }
];

// State Management
let favorites = JSON.parse(localStorage.getItem('elite_favorites')) || [];
let currentFilter = 'all';
let currentPrice = 'all';
let currentSort = 'default';
let currentSearch = '';

// DOM Elements
let carGrid, resultCount, emptyState, searchInput, brandFilter, priceFilter, sortSelect, resetFiltersBtn;

// Toast notification helper
function showToast(message, icon = 'fa-circle-check') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.3s ease reverse forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// Format Currency
function formatPrice(price) {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
}

// Render Cars Catalog
function renderCars() {
    if (!carGrid) return;
    
    let filtered = carsData.filter(car => {
        const matchesBrand = currentFilter === 'all' || car.brand === currentFilter;
        
        let matchesPrice = true;
        if (currentPrice !== 'all') {
            const [min, max] = currentPrice.split('-').map(Number);
            matchesPrice = car.price >= min && car.price <= max;
        }

        const matchesSearch = currentSearch === '' || 
            car.brand.toLowerCase().includes(currentSearch.toLowerCase()) ||
            car.model.toLowerCase().includes(currentSearch.toLowerCase()) ||
            car.engine.toLowerCase().includes(currentSearch.toLowerCase());

        return matchesBrand && matchesPrice && matchesSearch;
    });

    // Sorting
    if (currentSort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'year-desc') {
        filtered.sort((a, b) => b.year - a.year);
    }

    if (resultCount) resultCount.textContent = filtered.length;

    if (filtered.length === 0) {
        carGrid.innerHTML = '';
        if (emptyState) emptyState.classList.remove('hidden');
        return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    carGrid.innerHTML = filtered.map(car => {
        const isFav = favorites.includes(car.id);
        return `
            <div class="car-card" data-id="${car.id}">
                <div class="car-image-wrap">
                    <img src="${car.image}" alt="${car.brand} ${car.model}" loading="lazy">
                    <span class="car-status-badge">${car.status}</span>
                    <button class="car-fav-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite('${car.id}', event)" aria-label="В избранное">
                        <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
                    </button>
                </div>
                <div class="car-body">
                    <span class="car-brand">${car.brand}</span>
                    <h3 class="car-title">${car.model}</h3>
                    <div class="car-specs-grid">
                        <div class="car-spec-item">
                            <span class="car-spec-label">Год</span>
                            <span class="car-spec-val">${car.year}</span>
                        </div>
                        <div class="car-spec-item">
                            <span class="car-spec-label">Пробег</span>
                            <span class="car-spec-val">${car.mileage} км</span>
                        </div>
                        <div class="car-spec-item">
                            <span class="car-spec-label">Мощность</span>
                            <span class="car-spec-val">${car.power}</span>
                        </div>
                        <div class="car-spec-item">
                            <span class="car-spec-label">КПП</span>
                            <span class="car-spec-val">${car.transmission}</span>
                        </div>
                    </div>
                    <div class="car-footer">
                        <div class="car-price">${formatPrice(car.price)}</div>
                        <button class="btn btn-primary" onclick="openCarModal('${car.id}')">Подробнее</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Toggle Favorites
window.toggleFavorite = function(carId, event) {
    if (event) event.stopPropagation();
    const index = favorites.indexOf(carId);
    if (index > -1) {
        favorites.splice(index, 1);
        showToast('Автомобиль удален из избранного', 'fa-heart-circle-minus');
    } else {
        favorites.push(carId);
        showToast('Автомобиль добавлен в избранное', 'fa-heart-circle-plus');
    }
    localStorage.setItem('elite_favorites', JSON.stringify(favorites));
    updateFavoritesUI();
    renderCars();
};

function updateFavoritesUI() {
    const badge = document.getElementById('favorites-badge');
    const headerBadge = document.getElementById('favorites-count-header');
    if (badge) badge.textContent = favorites.length;
    if (headerBadge) headerBadge.textContent = favorites.length;
}

// Car Detail Modal
window.openCarModal = function(carId) {
    const car = carsData.find(c => c.id === carId);
    if (!car) return;

    const modalBody = document.getElementById('modal-body');
    if (!modalBody) return;
    
    modalBody.innerHTML = `
        <div class="car-detail-grid">
            <div class="car-detail-gallery">
                <img src="${car.image}" alt="${car.model}" id="main-detail-img">
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.5rem;">
                    ${car.gallery.map(img => `<img src="${img}" alt="thumb" style="height: 100px; cursor: pointer; object-fit: cover; border-radius: 6px;" onclick="document.getElementById('main-detail-img').src='${img}'">`).join('')}
                </div>
            </div>
            <div class="car-detail-info">
                <span class="car-brand">${car.brand}</span>
                <h2>${car.model}</h2>
                <div class="car-detail-price">${formatPrice(car.price)}</div>
                <p style="color: var(--text-muted); margin-bottom: 1.5rem; font-size: 0.95rem;">${car.description}</p>
                
                <div class="car-detail-specs">
                    <div class="car-detail-spec-item">
                        <span class="car-detail-spec-label">Год выпуска</span>
                        <span class="car-detail-spec-val">${car.year}</span>
                    </div>
                    <div class="car-detail-spec-item">
                        <span class="car-detail-spec-label">Пробег</span>
                        <span class="car-detail-spec-val">${car.mileage} км</span>
                    </div>
                    <div class="car-detail-spec-item">
                        <span class="car-detail-spec-label">Мощность</span>
                        <span class="car-detail-spec-val">${car.power}</span>
                    </div>
                    <div class="car-detail-spec-item">
                        <span class="car-detail-spec-label">Двигатель</span>
                        <span class="car-detail-spec-val">${car.engine}</span>
                    </div>
                    <div class="car-detail-spec-item">
                        <span class="car-detail-spec-label">Коробка</span>
                        <span class="car-detail-spec-val">${car.transmission}</span>
                    </div>
                    <div class="car-detail-spec-item">
                        <span class="car-detail-spec-label">Привод</span>
                        <span class="car-detail-spec-val">${car.drive}</span>
                    </div>
                </div>

                <form onsubmit="handleModalForm(event, '${car.model}')" class="contact-form">
                    <div class="form-group">
                        <input type="text" placeholder="Ваше имя" required style="background: var(--surface-alt); padding: 0.75rem; border: 1px solid rgba(255,255,255,0.1); border-radius: 6px; color: #fff;">
                    </div>
                    <div class="form-group">
                        <input type="tel" placeholder="Номер телефона (+7 ...)" required style="background: var(--surface-alt); padding: 0.75rem; border: 1px solid rgba(255,255,255,0.1); border-radius: 6px; color: #fff;">
                    </div>
                    <button type="submit" class="btn btn-gold w-100">Забронировать тест-драйв / показ</button>
                </form>
            </div>
        </div>
    `;

    const carModal = document.getElementById('car-modal');
    if (carModal) {
        carModal.classList.add('active');
        carModal.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden';
};

window.handleModalForm = function(event, modelName) {
    event.preventDefault();
    const carModal = document.getElementById('car-modal');
    if (carModal) {
        carModal.classList.remove('active');
        carModal.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
    showToast(`Заявка на ${modelName} успешно принята! Менеджер свяжется с вами.`);
};

// Event Listeners Setup
document.addEventListener('DOMContentLoaded', () => {
    carGrid = document.getElementById('car-grid');
    resultCount = document.getElementById('result-count');
    emptyState = document.getElementById('empty-state');
    searchInput = document.getElementById('search-input');
    brandFilter = document.getElementById('brand-filter');
    priceFilter = document.getElementById('price-filter');
    sortSelect = document.getElementById('sort-select');
    resetFiltersBtn = document.getElementById('reset-filters');

    renderCars();
    updateFavoritesUI();

    // Search & Filters
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value.trim();
            renderCars();
        });
    }

    if (brandFilter) {
        brandFilter.addEventListener('change', (e) => {
            currentFilter = e.target.value;
            renderCars();
        });
    }

    if (priceFilter) {
        priceFilter.addEventListener('change', (e) => {
            currentPrice = e.target.value;
            renderCars();
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderCars();
        });
    }

    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            if (brandFilter) brandFilter.value = 'all';
            if (priceFilter) priceFilter.value = 'all';
            if (sortSelect) sortSelect.value = 'default';
            currentSearch = '';
            currentFilter = 'all';
            currentPrice = 'all';
            currentSort = 'default';
            renderCars();
        });
    }

    // Mobile Menu Toggle
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // Modals Control
    const carModal = document.getElementById('car-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalClose = document.getElementById('modal-close');

    const closeModal = () => {
        if (carModal) {
            carModal.classList.remove('active');
            carModal.setAttribute('aria-hidden', 'true');
        }
        document.body.style.overflow = '';
    };

    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
    if (modalClose) modalClose.addEventListener('click', closeModal);

    // Favorites Drawer
    const favoritesModal = document.getElementById('favorites-modal');
    const favoritesToggle = document.getElementById('favorites-toggle');
    const favoritesBackdrop = document.getElementById('favorites-backdrop');
    const favoritesClose = document.getElementById('favorites-close');

    const openFavorites = () => {
        const listContainer = document.getElementById('favorites-list');
        const favCars = carsData.filter(c => favorites.includes(c.id));
        
        if (listContainer) {
            if (favCars.length === 0) {
                listContainer.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 2rem;">Список избранного пуст</p>';
            } else {
                listContainer.innerHTML = favCars.map(car => `
                    <div class="fav-item-card">
                        <img src="${car.image}" alt="${car.model}" class="fav-item-img">
                        <div class="fav-item-info">
                            <span style="font-size: 0.75rem; color: var(--gold);">${car.brand}</span>
                            <h4>${car.model}</h4>
                            <div class="fav-item-price">${formatPrice(car.price)}</div>
                        </div>
                        <button class="fav-item-remove" onclick="toggleFavorite('${car.id}'); openFavorites();" title="Удалить">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                `).join('');
            }
        }

        if (favoritesModal) {
            favoritesModal.classList.add('active');
            favoritesModal.setAttribute('aria-hidden', 'false');
        }
        document.body.style.overflow = 'hidden';
    };

    const closeFavorites = () => {
        if (favoritesModal) {
            favoritesModal.classList.remove('active');
            favoritesModal.setAttribute('aria-hidden', 'true');
        }
        document.body.style.overflow = '';
    };

    window.openFavorites = openFavorites;

    if (favoritesToggle) favoritesToggle.addEventListener('click', openFavorites);
    if (favoritesBackdrop) favoritesBackdrop.addEventListener('click', closeFavorites);
    if (favoritesClose) favoritesClose.addEventListener('click', closeFavorites);

    const requestAllFavsBtn = document.getElementById('request-all-favorites');
    if (requestAllFavsBtn) {
        requestAllFavsBtn.addEventListener('click', () => {
            if (favorites.length === 0) {
                showToast('Добавьте автомобили в избранное', 'fa-triangle-exclamation');
                return;
            }
            closeFavorites();
            showToast('Заявка по выбранным автомобилям отправлена! Менеджер свяжется с вами.');
        });
    }

    // Hero contact trigger
    const heroTrigger = document.getElementById('hero-contact-trigger');
    if (heroTrigger) {
        heroTrigger.addEventListener('click', () => {
            const contactsSec = document.getElementById('contacts');
            if (contactsSec) contactsSec.scrollIntoView({ behavior: 'smooth' });
        });
    }

    const consultationBtn = document.getElementById('consultation-btn');
    if (consultationBtn) {
        consultationBtn.addEventListener('click', () => {
            const contactsSec = document.getElementById('contacts');
            if (contactsSec) contactsSec.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // FAQ Accordion
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const isActive = item.classList.contains('active');
            
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Credit Calculator Logic
    const calcPrice = document.getElementById('calc-price');
    const calcInitial = document.getElementById('calc-initial');
    const calcTerm = document.getElementById('calc-term');

    const calcPriceVal = document.getElementById('calc-price-val');
    const calcInitialVal = document.getElementById('calc-initial-val');
    const calcTermVal = document.getElementById('calc-term-val');
    const calcMonthlyResult = document.getElementById('calc-monthly-result');

    function updateCreditCalc() {
        if (!calcPrice || !calcInitial || !calcTerm) return;
        const price = Number(calcPrice.value);
        const initial = Number(calcInitial.value);
        const term = Number(calcTerm.value);

        if (calcPriceVal) calcPriceVal.textContent = (price / 1000000).toFixed(0) + ' млн ₽';
        if (calcInitialVal) calcInitialVal.textContent = (initial / 1000000).toFixed(0) + ' млн ₽';
        if (calcTermVal) calcTermVal.textContent = term + ' мес.';

        const loanAmount = price - initial;
        const monthlyRate = 0.12 / 12; // 12% annual
        const monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);

        if (calcMonthlyResult) {
            calcMonthlyResult.textContent = new Intl.NumberFormat('ru-RU').format(Math.round(monthlyPayment)) + ' ₽ / мес';
        }
    }

    if (calcPrice) calcPrice.addEventListener('input', updateCreditCalc);
    if (calcInitial) calcInitial.addEventListener('input', updateCreditCalc);
    if (calcTerm) calcTerm.addEventListener('input', updateCreditCalc);
    updateCreditCalc();

    const creditApplyBtn = document.getElementById('credit-apply-btn');
    if (creditApplyBtn) {
        creditApplyBtn.addEventListener('click', () => {
            showToast('Заявка на кредит/лизинг отправлена! Финансовый эксперт готовит расчет.');
        });
    }

    // Trade-in form submission
    const tradeinForm = document.getElementById('tradein-form');
    if (tradeinForm) {
        tradeinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Заявка на Trade-in принята! Предварительная оценка отправлена в SMS.');
            e.target.reset();
        });
    }

    // Contact form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Спасибо за обращение! Менеджер свяжется с вами в течение 5 минут.');
            e.target.reset();
        });
    }

    // Special offer button
    const specialOfferBtn = document.getElementById('special-offer-btn');
    if (specialOfferBtn) {
        specialOfferBtn.addEventListener('click', () => {
            openCarModal('rolls-royce-cullinan');
        });
    }
});
