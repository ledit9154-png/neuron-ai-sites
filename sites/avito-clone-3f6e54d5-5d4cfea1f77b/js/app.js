const defaultProducts = [
    {
        id: 1,
        title: 'Apple iPhone 13 128GB (Красный)',
        category: 'electronics',
        price: 45000,
        condition: 'used',
        delivery: true,
        city: 'Москва',
        img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
        date: 'Сегодня, 14:20',
        desc: 'Телефон в отличном состоянии, батарея 88%, носили в чехле и с защитным стеклом. Полный комплект.'
    },
    {
        id: 2,
        title: 'Новый электросамокат Kugoo Kirin M4 Pro',
        category: 'transport',
        price: 38900,
        condition: 'new',
        delivery: true,
        city: 'Санкт-Петербург',
        img: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80',
        date: 'Вчера, 19:10',
        desc: 'Мощный электросамокат для города. Запас хода до 45 км, максимальная скорость 45 км/ч. Гарантия 1 год.'
    },
    {
        id: 3,
        title: '1-комнатная квартира, 38 м², 9/16 эт.',
        category: 'realty',
        price: 35000,
        condition: 'new',
        delivery: false,
        city: 'Москва',
        img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
        date: 'Сегодня, 10:05',
        desc: 'Сдается уютная квартира со свежим ремонтом и всей необходимой мебелью и техникой. Рядом метро.'
    },
    {
        id: 4,
        title: 'Услуги профессионального репетитора по математике',
        category: 'services',
        price: 1500,
        condition: 'new',
        delivery: false,
        city: 'Казань',
        img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80',
        date: 'Сегодня, 08:30',
        desc: 'Подготовка к ОГЭ и ЕГЭ, повышение успеваемости. Стаж работы более 8 лет. Занятия онлайн.'
    },
    {
        id: 5,
        title: 'Горный велосипед Format 29 дюймов',
        category: 'hobby',
        price: 29900,
        condition: 'used',
        delivery: true,
        city: 'Новосибирск',
        img: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80',
        date: '3 дня назад',
        desc: 'Рама алюминиевая, дисковые гидравлические тормоза, 24 скорости Shimano. Отличное состояние.'
    },
    {
        id: 6,
        title: 'Игровая консоль Sony PlayStation 5 с дисководом',
        category: 'electronics',
        price: 52000,
        condition: 'used',
        delivery: true,
        city: 'Москва',
        img: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80',
        date: 'Сегодня, 12:40',
        desc: 'Консоль ревизии CFI-1216A. В комплекте два геймпада и две игры на дисках (FIFA 23, Cyberpunk 2077).'
    }
];

let products = JSON.parse(localStorage.getItem('avito_products')) || defaultProducts;
let favorites = JSON.parse(localStorage.getItem('avito_favs')) || [];
let activeCategory = 'all';
let isFavoritesView = false;

const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const searchBtn = document.getElementById('searchBtn');
const favCount = document.getElementById('favCount');
const favoritesBtn = document.getElementById('favoritesBtn');
const chatsBtn = document.getElementById('chatsBtn');
const addProductBtn = document.getElementById('addProductBtn');
const cityModalBtn = document.getElementById('cityModalBtn');
const selectedCity = document.getElementById('selectedCity');

const priceMin = document.getElementById('priceMin');
const priceMax = document.getElementById('priceMax');
const conditionFilter = document.getElementById('conditionFilter');
const deliveryFilter = document.getElementById('deliveryFilter');
const applyFiltersBtn = document.getElementById('applyFiltersBtn');
const sortSelect = document.getElementById('sortSelect');

const productModal = document.getElementById('productModal');
const closeProductModal = document.getElementById('closeProductModal');
const productModalBody = document.getElementById('productModalBody');

const addModal = document.getElementById('addModal');
const closeAddModal = document.getElementById('closeAddModal');
const addForm = document.getElementById('addForm');

const cityModal = document.getElementById('cityModal');
const closeCityModal = document.getElementById('closeCityModal');

function saveProducts() {
    localStorage.setItem('avito_products', JSON.stringify(products));
}

function renderProducts(itemsToRender = products) {
    productsGrid.innerHTML = '';
    
    if (itemsToRender.length === 0) {
        productsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">Объявлений не найдено</div>';
        updateFavBadge();
        return;
    }

    itemsToRender.forEach(prod => {
        const isFav = favorites.includes(prod.id);
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img-wrapper">
                <img src="${prod.img}" alt="${prod.title}" loading="lazy">
                <button class="fav-btn ${isFav ? 'active' : ''}" data-id="${prod.id}" aria-label="В избранное">
                    <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart" aria-hidden="true"></i>
                </button>
            </div>
            <div class="product-info">
                <div>
                    <h3 class="product-title">${prod.title}</h3>
                    <div class="product-price">${prod.price.toLocaleString()} ₽</div>
                </div>
                <div class="product-meta">
                    <div>${prod.city}</div>
                    <div>${prod.date}</div>
                </div>
            </div>
        `;
        
        card.addEventListener('click', (e) => {
            if (e.target.closest('.fav-btn')) return;
            openProductDetail(prod);
        });

        card.querySelector('.fav-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(prod.id);
        });

        productsGrid.appendChild(card);
    });

    updateFavBadge();
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(f => f !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem('avito_favs', JSON.stringify(favorites));
    
    if (isFavoritesView) {
        renderProducts(products.filter(p => favorites.includes(p.id)));
    } else {
        renderProducts(getFilteredProducts());
    }
}

function updateFavBadge() {
    favCount.textContent = favorites.length;
}

function getFilteredProducts() {
    let list = [...products];

    if (isFavoritesView) {
        list = list.filter(p => favorites.includes(p.id));
    }

    const query = searchInput.value.trim().toLowerCase();
    if (query) {
        list = list.filter(p => p.title.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query));
    }

    if (activeCategory !== 'all') {
        list = list.filter(p => p.category === activeCategory);
    }

    const min = parseFloat(priceMin.value);
    const max = parseFloat(priceMax.value);
    if (!isNaN(min)) list = list.filter(p => p.price >= min);
    if (!isNaN(max)) list = list.filter(p => p.price <= max);

    const cond = conditionFilter.value;
    if (cond !== 'all') {
        list = list.filter(p => p.condition === cond);
    }

    if (deliveryFilter.checked) {
        list = list.filter(p => p.delivery === true);
    }

    const sort = sortSelect.value;
    if (sort === 'cheap') {
        list.sort((a, b) => a.price - b.price);
    } else if (sort === 'expensive') {
        list.sort((a, b) => b.price - a.price);
    }

    return list;
}

function filterAndRender() {
    renderProducts(getFilteredProducts());
}

searchBtn.addEventListener('click', filterAndRender);
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') filterAndRender();
});
categorySelect.addEventListener('change', (e) => {
    activeCategory = e.target.value;
    filterAndRender();
});
applyFiltersBtn.addEventListener('click', filterAndRender);
sortSelect.addEventListener('change', filterAndRender);

document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('click', () => {
        searchInput.value = tag.dataset.query;
        isFavoritesView = false;
        favoritesBtn.style.color = 'inherit';
        filterAndRender();
    });
});

document.querySelectorAll('.cat-card').forEach(card => {
    const triggerCategory = () => {
        const cat = card.dataset.category;
        activeCategory = cat;
        categorySelect.value = cat;
        isFavoritesView = false;
        favoritesBtn.style.color = 'inherit';
        filterAndRender();
    };
    card.addEventListener('click', triggerCategory);
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerCategory();
        }
    });
});

favoritesBtn.addEventListener('click', () => {
    isFavoritesView = !isFavoritesView;
    if (isFavoritesView) {
        favoritesBtn.style.color = 'var(--primary)';
        renderProducts(products.filter(p => favorites.includes(p.id)));
    } else {
        favoritesBtn.style.color = 'inherit';
        filterAndRender();
    }
});

chatsBtn.addEventListener('click', () => {
    alert('У вас пока нет активных диалогов. Напишите продавцу со страницы товара!');
});

function openProductDetail(prod) {
    const isFav = favorites.includes(prod.id);
    productModalBody.innerHTML = `
        <div class="detail-grid">
            <div>
                <img src="${prod.img}" alt="${prod.title}" class="detail-img">
            </div>
            <div class="detail-info">
                <h2>${prod.title}</h2>
                <div class="detail-price">${prod.price.toLocaleString()} ₽</div>
                <div class="seller-card">
                    <strong>Продавец:</strong> Частное лицо<br>
                    <strong>Город:</strong> ${prod.city}<br>
                    <strong>Дата публикации:</strong> ${prod.date}
                </div>
                <p class="detail-desc">${prod.desc}</p>
                <div style="display: flex; gap: 10px;">
                    <button class="btn-primary" id="modalChatBtn"><i class="fa-regular fa-comment" aria-hidden="true"></i> Написать</button>
                    <button class="action-btn" id="modalFavBtn" style="border: 1px solid var(--border);" aria-label="В избранное">
                        <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
        </div>
    `;

    productModalBody.querySelector('#modalChatBtn').addEventListener('click', () => {
        alert('Сообщение отправлено продавцу!');
        productModal.classList.remove('open');
    });

    productModalBody.querySelector('#modalFavBtn').addEventListener('click', () => {
        toggleFavorite(prod.id);
        openProductDetail(prod);
    });

    productModal.classList.add('open');
}

closeProductModal.addEventListener('click', () => productModal.classList.remove('open'));
productModal.addEventListener('click', (e) => {
    if (e.target === productModal) productModal.classList.remove('open');
});

addProductBtn.addEventListener('click', () => addModal.classList.add('open'));
closeAddModal.addEventListener('click', () => addModal.classList.remove('open'));
addModal.addEventListener('click', (e) => {
    if (e.target === addModal) addModal.classList.remove('open');
});

addForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newProd = {
        id: Date.now(),
        title: document.getElementById('addTitle').value,
        category: document.getElementById('addCategory').value,
        price: parseFloat(document.getElementById('addPrice').value),
        condition: 'new',
        delivery: true,
        city: document.getElementById('addCity').value,
        img: document.getElementById('addImg').value,
        date: 'Только что',
        desc: document.getElementById('addDesc').value
    };

    products.unshift(newProd);
    saveProducts();
    addForm.reset();
    addModal.classList.remove('open');
    filterAndRender();
    alert('Объявление успешно опубликовано!');
});

cityModalBtn.addEventListener('click', () => cityModal.classList.add('open'));
closeCityModal.addEventListener('click', () => cityModal.classList.remove('open'));
cityModal.addEventListener('click', (e) => {
    if (e.target === cityModal) cityModal.classList.remove('open');
});

document.querySelectorAll('.city-option').forEach(btn => {
    btn.addEventListener('click', () => {
        selectedCity.textContent = btn.textContent;
        cityModal.classList.remove('open');
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        productModal.classList.remove('open');
        addModal.classList.remove('open');
        cityModal.classList.remove('open');
    }
});

renderProducts();
