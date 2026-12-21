const products = [
    { id: 1, name: 'Капучино', category: 'espresso', price: 250, weight: '300 мл', desc: 'Классический кофейный напиток с плотной молочной пенкой.', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=500&q=80' },
    { id: 2, name: 'Латте', category: 'espresso', price: 280, weight: '350 мл', desc: 'Нежный кофе с большим количеством молока и легкой пеной.', image: 'https://images.unsplash.com/photo-1561882468-9110e53a0f78?auto=format&fit=crop&w=500&q=80' },
    { id: 3, name: 'Флэт Уайт', category: 'espresso', price: 260, weight: '200 мл', desc: 'Двойная порция ристретто с бархатистым вспененным молоком.', image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=500&q=80' },
    { id: 4, name: 'Эспрессо Доппио', category: 'espresso', price: 180, weight: '60 мл', desc: 'Насыщенный двойной эспрессо для истинных ценителей крепости.', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=500&q=80' },
    { id: 5, name: 'Раф Апельсин', category: 'signature', price: 350, weight: '350 мл', desc: 'Авторский кофе на сливках с цитрусовым сиропом и цедрой.', image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=500&q=80' },
    { id: 6, name: 'Лавандовый Раф', category: 'signature', price: 360, weight: '350 мл', desc: 'Сливочный раф с натуральными цветками лаванды и сиропом.', image: 'https://images.unsplash.com/photo-1485808191679-edf86b7fd6cd?auto=format&fit=crop&w=500&q=80' },
    { id: 7, name: 'Кленовый Капучино', category: 'signature', price: 340, weight: '350 мл', desc: 'Капучино с кленовым сиропом и ореховой крошкой.', image: 'https://images.unsplash.com/photo-1530373239216-42518e6b4039?auto=format&fit=crop&w=500&q=80' },
    { id: 8, name: 'Матча Латте', category: 'tea', price: 320, weight: '350 мл', desc: 'Японская зеленая чайная матча высшего сорта на молоке.', image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=500&q=80' },
    { id: 9, name: 'Имбирный чай с облепихой', category: 'tea', price: 290, weight: '400 мл', desc: 'Согревающий витаминный чай с облепихой, имбирем и медом.', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=500&q=80' },
    { id: 10, name: 'Круассан классический', category: 'bakery', price: 190, weight: '80 г', desc: 'Свежеиспеченный хрустящий французский круассан со сливочным маслом.', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=500&q=80' },
    { id: 11, name: 'Миндальный круассан', category: 'bakery', price: 240, weight: '110 г', desc: 'Круассан с нежным миндальным кремом и лепестками миндаля.', image: 'https://images.unsplash.com/photo-1623341214825-9f4f963727da?auto=format&fit=crop&w=500&q=80' },
    { id: 12, name: 'Чизкейк Нью-Йорк', category: 'bakery', price: 320, weight: '130 г', desc: 'Классический нежный творожный десерт на песочной основе.', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=500&q=80' }
];

let cart = JSON.parse(localStorage.getItem('koff_cart')) || [];
let currentCategory = 'espresso';
let searchQuery = '';

const grid = document.getElementById('product-grid');
const cartCountEl = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalPriceEl = document.getElementById('cart-total-price');
const toast = document.getElementById('toast');

function renderProducts() {
    const filtered = products.filter(p => {
        const matchesCategory = p.category === currentCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.desc.toLowerCase().includes(searchQuery.toLowerCase());
        return searchQuery ? matchesSearch : matchesCategory;
    });

    if (filtered.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">Ничего не найдено по вашему запросу</div>';
        return;
    }

    grid.innerHTML = filtered.map(p => `
        <div class="card">
            <div class="card-img-wrap">
                <img src="${p.image}" alt="${p.name}" class="card-img" width="500" height="333" loading="lazy">
            </div>
            <div class="card-content">
                <div class="card-title-row">
                    <h3>${p.name}</h3>
                    <span class="card-weight">${p.weight}</span>
                </div>
                <p class="card-desc">${p.desc}</p>
                <div class="card-footer-row">
                    <span class="price">${p.price} ₽</span>
                    <button onclick="window.addToCart(${p.id})" class="btn btn-primary" style="padding: 10px 18px; font-size: 14px;" aria-label="Добавить ${p.name} в корзину">В корзину</button>
                </div>
            </div>
        </div>
    `).join('');
}

window.addToCart = (id) => {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    showToast(`Товар "${product.name}" добавлен в корзину`);
};

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.innerText = totalCount;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty-cart-msg">Ваша корзина пуста</p>';
        cartTotalPriceEl.innerText = '0 ₽';
        return;
    }

    cartItemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span>${item.price * item.quantity} ₽</span>
            </div>
            <div class="cart-item-actions">
                <button class="qty-btn" onclick="window.changeQty(${item.id}, -1)" aria-label="Уменьшить количество">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="window.changeQty(${item.id}, 1)" aria-label="Увеличить количество">+</button>
                <button class="remove-btn" onclick="window.removeFromCart(${item.id})" aria-label="Удалить товар">&times;</button>
            </div>
        </div>
    `).join('');

    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalPriceEl.innerText = `${totalPrice} ₽`;
}

window.changeQty = (id, delta) => {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== id);
    }

    saveCart();
    updateCartUI();
};

window.removeFromCart = (id) => {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCartUI();
};

function saveCart() {
    localStorage.setItem('koff_cart', JSON.stringify(cart));
}

function showToast(msg) {
    toast.innerText = msg;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// Табы меню
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelector('.tab-btn.active').classList.remove('active');
        e.target.classList.add('active');
        currentCategory = e.target.dataset.category;
        document.getElementById('search-input').value = '';
        searchQuery = '';
        renderProducts();
    });
});

// Поиск
document.getElementById('search-input').addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    renderProducts();
});

// Управление модалкой корзины
document.getElementById('open-cart').addEventListener('click', () => {
    cartModal.classList.add('open');
});

document.getElementById('close-cart').addEventListener('click', () => {
    cartModal.classList.remove('open');
});

document.getElementById('cart-backdrop').addEventListener('click', () => {
    cartModal.classList.remove('open');
});

document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) return;
    alert('Спасибо за заказ! В ближайшее время бариста начнет приготовление.');
    cart = [];
    saveCart();
    updateCartUI();
    cartModal.classList.remove('open');
});

// Бронирование столика
document.getElementById('booking-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('b-name').value;
    const date = document.getElementById('b-date').value;
    const time = document.getElementById('b-time').value;
    alert(`${name}, ваш столик успешно забронирован на ${date} в ${time}! Ждем вас в Koff & Bloom.`);
    e.target.reset();
});

// Инициализация при загрузке
renderProducts();
updateCartUI();