const initialProducts = [
    {
        id: 1,
        title: 'iPhone 13 Pro 128GB',
        category: 'electronics',
        price: 65000,
        location: 'Москва',
        date: 'Сегодня, 14:20',
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80',
        description: 'Телефон в идеальном состоянии, полный комплект, аккумулятор 88%.'
    },
    {
        id: 2,
        title: 'Куртка зимняя мужская, размер L',
        category: 'clothing',
        price: 4500,
        location: 'Санкт-Петербург',
        date: 'Вчера, 19:10',
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80',
        description: 'Теплая куртка известного бренда, надевали пару раз.'
    },
    {
        id: 3,
        title: 'Диван угловой раскладной',
        category: 'home',
        price: 22000,
        location: 'Казань',
        date: 'Сегодня, 10:05',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=500&q=80',
        description: 'Удобный диван в хорошем состоянии, есть ящик для белья.'
    },
    {
        id: 4,
        title: 'BMW 3 серия, 2018',
        category: 'transport',
        price: 2150000,
        location: 'Краснодар',
        date: '3 дня назад',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=500&q=80',
        description: 'Отличное состояние, своевременное обслуживание у официального дилера.'
    },
    {
        id: 5,
        title: 'Услуги репетитора по математике',
        category: 'services',
        price: 1500,
        location: 'Новосибирск',
        date: 'Сегодня, 12:00',
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=500&q=80',
        description: 'Подготовка к ОГЭ и ЕГЭ, стаж более 10 лет.'
    },
    {
        id: 6,
        title: 'Sony PlayStation 5',
        category: 'electronics',
        price: 48000,
        location: 'Екатеринбург',
        date: 'Сегодня, 16:45',
        image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=500&q=80',
        description: 'Ревизия с дисководом, два геймпада и игры в комплекте.'
    }
];

let products = JSON.parse(localStorage.getItem('avito_products')) || initialProducts;
let favorites = JSON.parse(localStorage.getItem('avito_favorites')) || [];
let currentCategory = 'all';
let searchQuery = '';
let onlyFavorites = false;

const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const sortSelect = document.getElementById('sortSelect');
const favCount = document.getElementById('favCount');
const favoriteBtn = document.getElementById('favoriteBtn');
const addAdBtn = document.getElementById('addAdBtn');
const addModal = document.getElementById('addModal');
const closeAddModal = document.getElementById('closeAddModal');
const addAdForm = document.getElementById('addAdForm');
const productModal = document.getElementById('productModal');
const closeModal = document.getElementById('closeModal');
const modalBody = document.getElementById('modalBody');
const sectionTitle = document.getElementById('sectionTitle');
const loginBtn = document.getElementById('loginBtn');
const authModal = document.getElementById('authModal');
const closeAuthModal = document.getElementById('closeAuthModal');
const authForm = document.getElementById('authForm');
const categoryBtn = document.getElementById('categoryBtn');

function renderProducts() {
    let filtered = products.filter(item => {
        const matchesCat = currentCategory === 'all' || item.category === currentCategory;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFav = !onlyFavorites || favorites.includes(item.id);
        return matchesCat && matchesSearch && matchesFav;
    });

    const sortVal = sortSelect.value;
    if (sortVal === 'cheap') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'expensive') {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (onlyFavorites) {
        sectionTitle.textContent = 'Избранные товары';
    } else if (searchQuery) {
        sectionTitle.textContent = `Результаты поиска: "${searchQuery}"`;
    } else {
        sectionTitle.textContent = 'Рекомендации для вас';
    }

    productsGrid.innerHTML = '';
    if (filtered.length === 0) {
        productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">${onlyFavorites ? 'В избранном пока ничего нет' : 'Ничего не найдено'}</p>`;
        favCount.textContent = favorites.length;
        return;
    }

    filtered.forEach(item => {
        const isFav = favorites.includes(item.id);
        const card = document.createElement('div');
        card.className = 'product-card';
        card.tabIndex = 0;
        card.setAttribute('role', 'article');
        card.setAttribute('aria-label', item.title);
        card.innerHTML = `
            <button class="favorite-icon ${isFav ? 'active' : ''}" data-id="${item.id}" title="${isFav ? 'Удалить из избранного' : 'В избранное'}" aria-label="${isFav ? 'Удалить из избранного' : 'В избранное'}">
                <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart" aria-hidden="true"></i>
            </button>
            <div class="product-img-wrap">
                <img src="${item.image}" alt="${item.title}" class="product-img" loading="lazy">
            </div>
            <div class="product-info">
                <div>
                    <h3 class="product-title">${item.title}</h3>
                    <div class="product-price">${item.price.toLocaleString()} ₽</div>
                </div>
                <div>
                    <div class="product-location">${item.location}</div>
                    <div class="product-date">${item.date}</div>
                </div>
            </div>
        `;

        card.addEventListener('click', (e) => {
            if (!e.target.closest('.favorite-icon')) {
                openProductModal(item);
            }
        });

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.target.closest('.favorite-icon')) {
                openProductModal(item);
            }
        });

        const favBtn = card.querySelector('.favorite-icon');
        favBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(item.id);
        });

        productsGrid.appendChild(card);
    });

    favCount.textContent = favorites.length;
    if (favorites.length > 0) {
        favoriteBtn.classList.add('active');
    } else {
        favoriteBtn.classList.remove('active');
    }

    localStorage.setItem('avito_products', JSON.stringify(products));
    localStorage.setItem('avito_favorites', JSON.stringify(favorites));
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(favId => favId !== id);
    } else {
        favorites.push(id);
    }
    renderProducts();
}

function openProductModal(item) {
    const isFav = favorites.includes(item.id);
    modalBody.innerHTML = `
        <img src="${item.image}" alt="${item.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 15px; background: #eee;">
        <h2>${item.title}</h2>
        <div style="font-size: 24px; font-weight: 700; color: #111; margin: 10px 0;">${item.price.toLocaleString()} ₽</div>
        <p style="color: var(--text-muted); margin-bottom: 10px;"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${item.location} • ${item.date}</p>
        <hr style="border: none; border-top: 1px solid var(--border-color); margin: 15px 0;">
        <h3 style="font-size: 16px; margin-bottom: 6px;">Описание</h3>
        <p style="margin-top: 8px; line-height: 1.5; color: #444; white-space: pre-wrap;">${item.description}</p>
        <button class="btn-submit" style="margin-top: 20px; background: ${isFav ? '#e5e5e5' : 'var(--primary-dark)'}; color: ${isFav ? '#333' : '#fff'};" id="modalFavBtn">
            ${isFav ? 'Убрать из избранного' : 'Добавить в избранное'}
        </button>
    `;

    document.getElementById('modalFavBtn').addEventListener('click', () => {
        toggleFavorite(item.id);
        openProductModal(item);
    });

    openModal(productModal);
}

function openModal(modal) {
    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
    setTimeout(() => modal.classList.add('open'), 10);
    document.body.style.overflow = 'hidden';
    const firstInput = modal.querySelector('input, button, textarea');
    if (firstInput) firstInput.focus();
}

function closeModalWindow(modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }, 250);
}

searchBtn.addEventListener('click', () => {
    searchQuery = searchInput.value.trim();
    onlyFavorites = false;
    renderProducts();
});

searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        searchQuery = searchInput.value.trim();
        onlyFavorites = false;
        renderProducts();
    }
});

sortSelect.addEventListener('change', renderProducts);

document.querySelectorAll('.sub-nav-list .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelectorAll('.sub-nav-list .nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        currentCategory = link.getAttribute('data-cat');
        onlyFavorites = false;
        renderProducts();
    });
});

categoryBtn.addEventListener('click', () => {
    window.scrollTo({ top: 400, behavior: 'smooth' });
    searchInput.focus();
});

favoriteBtn.addEventListener('click', () => {
    onlyFavorites = !onlyFavorites;
    document.querySelectorAll('.sub-nav-list .nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector('.sub-nav-list .nav-link[data-cat="all"]').classList.add('active');
    currentCategory = 'all';
    renderProducts();
});

addAdBtn.addEventListener('click', () => {
    openModal(addModal);
});

closeAddModal.addEventListener('click', () => {
    closeModalWindow(addModal);
});

closeModal.addEventListener('click', () => {
    closeModalWindow(productModal);
});

loginBtn.addEventListener('click', () => {
    openModal(authModal);
});

closeAuthModal.addEventListener('click', () => {
    closeModalWindow(authModal);
});

window.addEventListener('click', (e) => {
    if (e.target === addModal) closeModalWindow(addModal);
    if (e.target === productModal) closeModalWindow(productModal);
    if (e.target === authModal) closeModalWindow(authModal);
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (addModal.classList.contains('open')) closeModalWindow(addModal);
        if (productModal.classList.contains('open')) closeModalWindow(productModal);
        if (authModal.classList.contains('open')) closeModalWindow(authModal);
    }
});

addAdForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newProduct = {
        id: Date.now(),
        title: document.getElementById('newTitle').value.trim(),
        category: document.getElementById('newCategory').value,
        price: Number(document.getElementById('newPrice').value),
        location: document.getElementById('newLocation').value.trim(),
        date: 'Только что',
        image: document.getElementById('newImage').value.trim(),
        description: document.getElementById('newDescription').value.trim()
    };

    products.unshift(newProduct);
    closeModalWindow(addModal);
    addAdForm.reset();
    onlyFavorites = false;
    currentCategory = 'all';
    document.querySelectorAll('.sub-nav-list .nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector('.sub-nav-list .nav-link[data-cat="all"]').classList.add('active');
    renderProducts();
});

authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = document.getElementById('authPhone').value.trim();
    alert(`Код подтверждения отправлен на номер ${phone}`);
    closeModalWindow(authModal);
    authForm.reset();
});

renderProducts();