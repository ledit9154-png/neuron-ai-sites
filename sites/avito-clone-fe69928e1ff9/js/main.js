const initialProducts = [
    {
        id: 1,
        title: "Смартфон Apple iPhone 14 Pro 128GB Deep Purple",
        price: 89900,
        category: "electronics",
        city: "Москва",
        date: "Сегодня, 14:20",
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80",
        safeDeal: true
    },
    {
        id: 2,
        title: "BMW 3 серия 2.0 л, 2020 г., седан",
        price: 2650000,
        category: "auto",
        city: "Санкт-Петербург",
        date: "Вчера, 18:05",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80",
        safeDeal: false
    },
    {
        id: 3,
        title: "2-к. квартира, 54 м², 8/17 эт.",
        price: 11500000,
        category: "realty",
        city: "Москва",
        date: "Сегодня, 11:10",
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80",
        safeDeal: true
    },
    {
        id: 4,
        title: "Ноутбук MacBook Pro 16 M1 Max / 32GB / 1TB",
        price: 185000,
        category: "electronics",
        city: "Казань",
        date: "Сегодня, 09:45",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
        safeDeal: true
    },
    {
        id: 5,
        title: "Услуги профессионального репетитора по математике",
        price: 1500,
        category: "services",
        city: "Новосибирск",
        date: "Три часа назад",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80",
        safeDeal: false
    },
    {
        id: 6,
        title: "Кожаная куртка Zara, размер M",
        price: 4500,
        category: "clothing",
        city: "Екатеринбург",
        date: "Вчера, 22:15",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
        safeDeal: true
    },
    {
        id: 7,
        title: "Диван угловой раскладной в отличном состоянии",
        price: 24000,
        category: "home",
        city: "Нижний Новгород",
        date: "Сегодня, 12:00",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",
        safeDeal: true
    },
    {
        id: 8,
        title: "Sony PlayStation 5 с двумя геймпадами",
        price: 46000,
        category: "electronics",
        city: "Москва",
        date: "Только что",
        image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80",
        safeDeal: true
    }
];

let products = JSON.parse(localStorage.getItem('avito_products')) || initialProducts;
let favorites = JSON.parse(localStorage.getItem('avito_favorites')) || [];

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateFavoritesCount();

    // Элементы управления
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    const categorySelect = document.getElementById('categorySelect');
    const sortSelect = document.getElementById('sortSelect');
    
    // Модальное окно
    const adModal = document.getElementById('adModal');
    const addAdBtn = document.getElementById('addAdBtn');
    const closeModal = document.getElementById('closeModal');
    const adForm = document.getElementById('adForm');

    // Поиск
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
    categorySelect.addEventListener('change', performSearch);

    // Сортировка
    sortSelect.addEventListener('change', (e) => {
        sortProducts(e.target.value);
    });

    // Клики по тегам
    document.querySelectorAll('.tag-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            searchInput.value = btn.getAttribute('data-tag');
            performSearch();
        });
    });

    // Клики по категориям
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.getAttribute('data-cat');
            categorySelect.value = cat;
            performSearch();
        });
    });

    // Управление модальным окном
    addAdBtn.addEventListener('click', () => adModal.classList.add('active'));
    const mobAdd = document.getElementById('mobAdd');
    if (mobAdd) {
        mobAdd.addEventListener('click', (e) => {
            e.preventDefault();
            adModal.classList.add('active');
        });
    }
    closeModal.addEventListener('click', () => adModal.classList.remove('active'));
    window.addEventListener('click', (e) => {
        if (e.target === adModal) adModal.classList.remove('active');
    });

    // Добавление нового объявления
    adForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newAd = {
            id: Date.now(),
            title: document.getElementById('adTitle').value,
            price: Number(document.getElementById('adPrice').value),
            category: document.getElementById('adCategory').value,
            city: document.getElementById('adCity').value,
            date: "Только что",
            image: document.getElementById('adImage').value,
            safeDeal: true
        };

        products.unshift(newAd);
        saveToStorage();
        renderProducts(products);
        adForm.reset();
        adModal.classList.remove('active');
        alert('Объявление успешно опубликовано!');
    });
});

function saveToStorage() {
    localStorage.setItem('avito_products', JSON.stringify(products));
}

function renderProducts(items) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    if (items.length === 0) {
        grid.innerHTML = '<p style="grid-column: span 4; text-align: center; padding: 40px; color: var(--muted);">Объявления не найдены</p>';
        return;
    }

    items.forEach(product => {
        const isFav = favorites.includes(product.id);
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.title}" class="product-img" loading="lazy">
                ${product.safeDeal ? '<span class="badge-safe">Безопасная сделка</span>' : ''}
                <button class="favorite-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(${product.id})">
                    <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
                </button>
            </div>
            <div class="product-content">
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">${product.price.toLocaleString('ru-RU')} ₽</div>
                <div class="product-meta">
                    <span>${product.city}</span>
                    <span>${product.date}</span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function performSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categorySelect').value;

    let filtered = products.filter(product => {
        const matchesQuery = product.title.toLowerCase().includes(query) || product.city.toLowerCase().includes(query);
        const matchesCat = category === 'all' || product.category === category;
        return matchesQuery && matchesCat;
    });

    renderProducts(filtered);
}

function sortProducts(type) {
    let sorted = [...products];
    if (type === 'cheap') {
        sorted.sort((a, b) => a.price - b.price);
    } else if (type === 'expensive') {
        sorted.sort((a, b) => b.price - a.price);
    } else if (type === 'new') {
        sorted.sort((a, b) => b.id - a.id);
    }
    renderProducts(sorted);
}

window.toggleFavorite = function(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(favId => favId !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem('avito_favorites', JSON.stringify(favorites));
    updateFavoritesCount();
    renderProducts(products);
}

function updateFavoritesCount() {
    const countEl = document.getElementById('favCount');
    countEl.textContent = favorites.length;
}