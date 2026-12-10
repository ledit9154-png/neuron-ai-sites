const initialProducts = [
    {
        id: 1,
        title: "Смартфон Apple iPhone 15 Pro 256GB, натуральный титан",
        price: 115000,
        category: "electronics",
        location: "Москва, м. Арбатская",
        date: "Сегодня, 14:20",
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80",
        description: "Состояние идеальное, полный комплект, чек, гарантия. Аккумулятор 100%."
    },
    {
        id: 2,
        title: "BMW 5 серии, 2.0 дт АКПП, 2020, 78 000 км",
        price: 3450000,
        category: "auto",
        location: "Санкт-Петербург, пр. Стачек",
        date: "Вчера, 19:10",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80",
        description: "Автомобиль в отличном техническом состоянии. Обслуживание у официального дилера. Без ДТП."
    },
    {
        id: 3,
        title: "2-к. квартира, 54 м², 7/12 эт.",
        price: 12500000,
        category: "realty",
        location: "Москва, Раменки",
        date: "Сегодня, 11:05",
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80",
        description: "Просторная квартира с евроремонтом в тихом зеленом районе. Рядом метро и парк."
    },
    {
        id: 4,
        title: "Игровой ноутбук MSI Katana 15 i7 / RTX 4070 / 16GB",
        price: 105000,
        category: "electronics",
        location: "Казань, ул. Баумана",
        date: "Сегодня, 09:40",
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80",
        description: "Мощный игровой ноутбук. Тянет любые современные игры на ультра-настройках. Коробка в наличии."
    },
    {
        id: 5,
        title: "Услуги профессионального ремонта квартир под ключ",
        price: 5000,
        category: "services",
        location: "Екатеринбург, Центр",
        date: "3 дня назад",
        image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80",
        description: "Бригада мастеров выполнит качественный ремонт любой сложности. Заключаем договор, гарантия 3 года."
    },
    {
        id: 6,
        title: "Диван современный прямой, новый",
        price: 32000,
        category: "home",
        location: "Новосибирск, Красный проспект",
        date: "Сегодня, 12:00",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",
        description: "Удобный раскладной диван с ортопедическим основанием. Ткань антивандальный велюр."
    },
    {
        id: 7,
        title: "Куртка кожаная мужская, размер L",
        price: 8500,
        category: "hobby",
        location: "Краснодар, ул. Красная",
        date: "Вчера, 16:30",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
        description: "Натуральная мягкая кожа, производство Турция. Одевалась пару раз, состояние новой."
    },
    {
        id: 8,
        title: "Sony PlayStation 5 с двумя геймпадами + 3 игры",
        price: 49990,
        category: "electronics",
        location: "Москва, м. Сокол",
        date: "Сегодня, 15:15",
        image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80",
        description: "Версия с дисководом. Не шумит, не греется, в PSN не забанена. Любые проверки на месте."
    }
];

// Состояние приложения
let products = JSON.parse(localStorage.getItem('avito_products')) || initialProducts;
let favorites = JSON.parse(localStorage.getItem('avito_favorites')) || [];
let currentCity = localStorage.getItem('avito_city') || 'Москва';

// DOM элементы
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const searchBtn = document.getElementById('searchBtn');
const sortSelect = document.getElementById('sortSelect');
const favoritesCount = document.getElementById('favoritesCount');

// Модалки
const productModal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');
const closeModalBtn = document.getElementById('closeModalBtn');

const createModal = document.getElementById('createModal');
const createAdBtn = document.getElementById('createAdBtn');
const closeCreateModal = document.getElementById('closeCreateModal');
const createAdForm = document.getElementById('createAdForm');

const favoritesModal = document.getElementById('favoritesModal');
const favoritesBtn = document.getElementById('favoritesBtn');
const closeFavoritesModal = document.getElementById('closeFavoritesModal');
const favoritesList = document.getElementById('favoritesList');

const cityModal = document.getElementById('cityModal');
const citySelectorBtn = document.getElementById('citySelectorBtn');
const closeCityModal = document.getElementById('closeCityModal');
const currentCitySpan = document.getElementById('currentCity');

const infoModal = document.getElementById('infoModal');
const infoModalTitle = document.getElementById('infoModalTitle');
const infoModalText = document.getElementById('infoModalText');
const closeInfoModal = document.getElementById('closeInfoModal');
const closeInfoBtn = document.getElementById('closeInfoBtn');

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const toastNotification = document.getElementById('toastNotification');

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    currentCitySpan.textContent = currentCity;
    renderProducts(products);
    updateFavoritesCount();
    initEventListeners();
});

// Рендер товаров
function renderProducts(items) {
    productsGrid.innerHTML = '';
    if (items.length === 0) {
        productsGrid.innerHTML = '<p class="no-results" style="grid-column: 1/-1; text-align: center; padding: 40px; color: #64748B;">Объявлений не найдено. Попробуйте изменить параметры поиска.</p>';
        return;
    }

    items.forEach(product => {
        const isFav = favorites.includes(product.id);
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.title}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80'">
                <button class="favorite-icon-btn ${isFav ? 'active' : ''}" data-id="${product.id}" title="В избранное" aria-label="В избранное">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </button>
            </div>
            <div class="product-info">
                <button type="button" class="product-title" data-id="${product.id}">${product.title}</button>
                <div class="product-price">${product.price.toLocaleString('ru-RU')} ₽</div>
                <div class="product-location">${product.location}</div>
                <div class="product-date">${product.date}</div>
            </div>
        `;
        productsGrid.appendChild(card);
    });

    // Навешиваем обработчики на карточки
    document.querySelectorAll('.product-title, .product-image-container img').forEach(el => {
        el.addEventListener('click', (e) => {
            const card = e.target.closest('.product-card');
            const id = card.querySelector('.favorite-icon-btn').dataset.id;
            openProductModal(Number(id));
        });
    });

    document.querySelectorAll('.favorite-icon-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(Number(btn.dataset.id));
        });
    });
}

// Фильтрация и поиск
function filterAndSearch() {
    const query = searchInput.value.toLowerCase().trim();
    const selectedCat = categorySelect.value;
    const sortType = sortSelect.value;

    let filtered = products.filter(item => {
        const matchesQuery = item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
        const matchesCat = selectedCat === 'all' || item.category === selectedCat;
        return matchesQuery && matchesCat;
    });

    if (sortType === 'cheap') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortType === 'expensive') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortType === 'date') {
        filtered.sort((a, b) => b.id - a.id);
    }

    renderProducts(filtered);
}

// Избранное
function toggleFavorite(id) {
    const index = favorites.indexOf(id);
    if (index > -1) {
        favorites.splice(index, 1);
        showToast('Удалено из избранного');
    } else {
        favorites.push(id);
        showToast('Добавлено в избранное');
    }
    localStorage.setItem('avito_favorites', JSON.stringify(favorites));
    updateFavoritesCount();
    renderProducts(products);
    if (favoritesModal.classList.contains('active')) {
        renderFavoritesList();
    }
}

function updateFavoritesCount() {
    favoritesCount.textContent = favorites.length;
}

function showToast(text) {
    toastNotification.textContent = text;
    toastNotification.classList.add('show');
    setTimeout(() => {
        toastNotification.classList.remove('show');
    }, 2500);
}

// Модалка товара
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    modalBody.innerHTML = `
        <div class="modal-product-details">
            <img src="${product.image}" alt="${product.title}" class="modal-product-img">
            <div class="modal-product-info">
                <h2>${product.title}</h2>
                <div class="modal-product-price">${product.price.toLocaleString('ru-RU')} ₽</div>
                <p class="modal-product-desc"><strong>Описание:</strong><br>${product.description}</p>
                <p class="product-location" style="margin-bottom: 8px;"><strong>Местоположение:</strong> ${product.location}</p>
                <p class="product-date" style="margin-bottom: 24px;"><strong>Дата публикации:</strong> ${product.date}</p>
                <button class="btn-primary full-width" id="contactSellerBtn">Написать продавцу</button>
            </div>
        </div>
    `;
    productModal.classList.add('active');

    document.getElementById('contactSellerBtn').addEventListener('click', () => {
        showToast('Сообщение отправлено продавцу!');
        productModal.classList.remove('active');
    });
}

// Рендер списка избранного
function renderFavoritesList() {
    favoritesList.innerHTML = '';
    const favProducts = products.filter(p => favorites.includes(p.id));

    if (favProducts.length === 0) {
        favoritesList.innerHTML = '<p style="color: #64748B; text-align: center; padding: 20px;">В избранном пока ничего нет.</p>';
        return;
    }

    favProducts.forEach(product => {
        const item = document.createElement('div');
        item.style.cssText = 'display: flex; gap: 16px; align-items: center; margin-bottom: 16px; padding-bottom: 16px; border-bottom: 1px solid #E2E8F0;';
        item.innerHTML = `
            <img src="${product.image}" alt="${product.title}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">
            <div style="flex: 1;">
                <h4 style="font-size: 15px; font-weight: 600; margin-bottom: 4px;">${product.title}</h4>
                <div style="font-weight: 700; color: #00AAFF;">${product.price.toLocaleString('ru-RU')} ₽</div>
            </div>
            <button class="btn-primary" style="padding: 8px 12px; font-size: 12px; background: #EF4444;" onclick="removeFromFav(${product.id})">Удалить</button>
        `;
        favoritesList.appendChild(item);
    });
}

window.removeFromFav = function(id) {
    toggleFavorite(id);
    renderFavoritesList();
};

// Открытие инфо модалки
function showInfoModal(title, text) {
    infoModalTitle.textContent = title;
    infoModalText.textContent = text;
    infoModal.classList.add('active');
}

// Обработчики событий
function initEventListeners() {
    searchBtn.addEventListener('click', filterAndSearch);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') filterAndSearch();
    });
    categorySelect.addEventListener('change', filterAndSearch);
    sortSelect.addEventListener('change', filterAndSearch);

    // Мобильное меню
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });

    // Клик по тегам
    document.querySelectorAll('.tag-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            searchInput.value = chip.dataset.tag;
            filterAndSearch();
        });
    });

    // Клик по плитке категорий
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const cat = card.dataset.category;
            categorySelect.value = cat;
            filterAndSearch();
            window.scrollTo({ top: 500, behavior: 'smooth' });
        });
    });

    // Модалка создания объявления
    createAdBtn.addEventListener('click', () => createModal.classList.add('active'));
    closeCreateModal.addEventListener('click', () => createModal.classList.remove('active'));

    createAdForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newProduct = {
            id: Date.now(),
            title: document.getElementById('newTitle').value,
            category: document.getElementById('newCategory').value,
            price: Number(document.getElementById('newPrice').value),
            location: document.getElementById('newLocation').value,
            image: document.getElementById('newImage').value,
            description: document.getElementById('newDescription').value,
            date: 'Только что'
        };

        products.unshift(newProduct);
        localStorage.setItem('avito_products', JSON.stringify(products));
        renderProducts(products);
        createModal.classList.remove('active');
        createAdForm.reset();
        showToast('Объявление успешно опубликовано!');
    });

    // Модалка избранного
    favoritesBtn.addEventListener('click', () => {
        renderFavoritesList();
        favoritesModal.classList.add('active');
    });
    closeFavoritesModal.addEventListener('click', () => favoritesModal.classList.remove('active'));

    // Модалка города
    citySelectorBtn.addEventListener('click', () => cityModal.classList.add('active'));
    closeCityModal.addEventListener('click', () => cityModal.classList.remove('active'));

    document.querySelectorAll('.city-option').forEach(btn => {
        btn.addEventListener('click', () => {
            currentCity = btn.dataset.city;
            currentCitySpan.textContent = currentCity;
            localStorage.setItem('avito_city', currentCity);
            cityModal.classList.remove('active');
            showToast(`Город изменен на: ${currentCity}`);
        });
    });

    // Инфо модалка закрытие
    closeInfoModal.addEventListener('click', () => infoModal.classList.remove('active'));
    closeInfoBtn.addEventListener('click', () => infoModal.classList.remove('active'));

    // Закрытие модалок по клику вне контента
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
        }
    });

    closeModalBtn.addEventListener('click', () => productModal.classList.remove('active'));

    // Кнопка сообщений
    document.getElementById('messagesBtn').addEventListener('click', () => {
        showToast('У вас нет новых сообщений');
    });

    // Профиль
    document.getElementById('profileBtn').addEventListener('click', () => {
        showToast('Авторизация выполнена: Пользователь Авито');
    });

    // Безопасная сделка
    document.getElementById('learnMoreSafety').addEventListener('click', () => {
        showInfoModal(
            'Безопасная сделка Авито',
            'Покупатель оплачивает товар онлайн, деньги замораживаются на специальном счете. Продавец получает средства только после того, как покупатель осмотрел и забрал товар в отделении.'
        );
    });

    // Ссылки футера
    document.querySelector('.footer-safety-link').addEventListener('click', () => {
        showInfoModal('Безопасная сделка', 'Вся информация о защите покупателей и продавцов на платформе.');
    });
    document.querySelector('.footer-rules-link').addEventListener('click', () => {
        showInfoModal('Правила объявлений', 'Список запрещенных товаров и услуг, требования к качеству фото и описания.');
    });
    document.querySelector('.footer-vin-link').addEventListener('click', () => {
        showInfoModal('Проверка по VIN', 'Сервис проверки истории автомобилей: ДТП, залоги, ограничения, пробег.');
    });
    document.querySelector('.footer-help-link').addEventListener('click', () => {
        showInfoModal('Служба поддержки', 'Часто задаваемые вопросы и чат с поддержкой пользователей 24/7.');
    });
    document.querySelector('.footer-about-link').addEventListener('click', () => {
        showInfoModal('О компании', 'Авитолон — ведущий классифайд для безопасной торговли между частными лицами и компаниями.');
    });
    document.querySelector('.footer-business-link').addEventListener('click', () => {
        showInfoModal('Для бизнеса', 'Тарифы для магазинов, автодилеров, агентств недвижимости и профессиональных продавцов.');
    });
    document.querySelector('.footer-jobs-link').addEventListener('click', () => {
        showInfoModal('Вакансии', 'Присоединяйтесь к нашей команде инженеров, дизайнеров и продукт-менеджеров.');
    });
    document.querySelector('.footer-contacts-link').addEventListener('click', () => {
        showInfoModal('Контакты', 'Главный офис: г. Москва, ул. Лесная, д. 7. Телефон: 8 (800) 555-35-35.');
    });

    document.getElementById('appStoreBtn').addEventListener('click', () => showToast('Переход в App Store...'));
    document.getElementById('googlePlayBtn').addEventListener('click', () => showToast('Переход в Google Play...'));
}