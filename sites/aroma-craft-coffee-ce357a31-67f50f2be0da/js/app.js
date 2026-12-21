const menuData = {
    coffee: [
        { id: 'c1', name: 'Капучино', desc: 'Классический кофейный напиток с нежной молочной пенкой', price: 250, image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80' },
        { id: 'c2', name: 'Флэт Уайт', desc: 'Двойной эспрессо с микропеной молока и насыщенным вкусом', price: 290, image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80' },
        { id: 'c3', name: 'Раф Лаванда', desc: 'Авторский раф с натуральным лавандовым сиропом и сливками', price: 340, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80' },
        { id: 'c4', name: 'Эспрессо', desc: 'Плотный шот сбалансированного эспрессо с яркой кислинкой', price: 170, image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80' }
    ],
    desserts: [
        { id: 'd1', name: 'Круассан классический', desc: 'Свежеиспеченный слоеный круассан на французском масле', price: 190, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80' },
        { id: 'd2', name: 'Чизкейк Нью-Йорк', desc: 'Нежный творожный десерт по классическому рецепту', price: 320, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80' },
        { id: 'd3', name: 'Морковный торт', desc: 'Пряный бисквит с грецкими орехами и кремом чиз', price: 280, image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=600&q=80' }
    ],
    tea: [
        { id: 't1', name: 'Матча Латте', desc: 'Японский зеленый чай матча на кокосовом молоке', price: 330, image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80' },
        { id: 't2', name: 'Облепиховый чай с апельсином', desc: 'Согревающий витаминный напиток с ягодами и розмарином', price: 290, image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80' }
    ]
};

const beansData = [
    { id: 'b1', name: 'Эфиопия Иргачеффе', desc: 'Ноты жасмина, бергамота и спелого персика. Мытая обработка.', price: 850, image: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=600&q=80' },
    { id: 'b2', name: 'Колумбия Уила', desc: 'Какао, карамель, красное яблоко. Плотное тело.', price: 790, image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80' },
    { id: 'b3', name: 'Бразилия Серрадо', desc: 'Ореховый профиль, молочный шоколад, низкая кислотность.', price: 720, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80' }
];

let cart = [];

// DOM Elements
const menuGrid = document.getElementById('menu-grid');
const beansGrid = document.getElementById('beans-grid');
const cartCount = document.getElementById('cart-count');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalClose = document.getElementById('modal-close');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartFooter = document.getElementById('cart-footer');
const cartTotalPrice = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');
const toast = document.getElementById('toast');
const mobileToggle = document.getElementById('mobile-toggle');
const mainNav = document.getElementById('main-nav');
const contactForm = document.getElementById('contact-form');

// Render Menu
function renderMenu(category = 'coffee') {
    if (!menuGrid) return;
    const items = menuData[category] || [];
    menuGrid.innerHTML = items.map(item => `
        <div class="card">
            <img src="${item.image}" alt="${item.name}" class="card-image" loading="lazy">
            <div class="card-body">
                <h3 class="card-title">${item.name}</h3>
                <p class="card-desc">${item.desc}</p>
                <div class="card-footer">
                    <span class="card-price">${item.price} ₽</span>
                    <button class="btn btn-primary" onclick="window.addToCart('${item.id}', '${item.name}', ${item.price})">В корзину</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Render Beans
function renderBeans() {
    if (!beansGrid) return;
    beansGrid.innerHTML = beansData.map(item => `
        <div class="card">
            <img src="${item.image}" alt="${item.name}" class="card-image" loading="lazy">
            <div class="card-body">
                <h3 class="card-title">${item.name}</h3>
                <p class="card-desc">${item.desc}</p>
                <div class="card-footer">
                    <span class="card-price">${item.price} ₽ / 250г</span>
                    <button class="btn btn-primary" onclick="window.addToCart('${item.id}', '${item.name} (зерна)', ${item.price})">В корзину</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Cart Logic
window.addToCart = (id, name, price) => {
    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id, name, price, qty: 1 });
    }
    updateCartUI();
    showToast(`Добавлено в корзину: ${name}`);
};

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalItems;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Ваша корзина пока пуста</p>';
        cartFooter.style.display = 'none';
        return;
    }

    cartFooter.style.display = 'block';
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span>${item.price} ₽ × ${item.qty} = ${item.price * item.qty} ₽</span>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="window.changeQty('${item.id}', -1)">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="window.changeQty('${item.id}', 1)">+</button>
                <button class="remove-btn" onclick="window.removeFromCart('${item.id}')">Удалить</button>
            </div>
        </div>
    `).join('');

    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    cartTotalPrice.textContent = `${totalPrice} ₽`;
}

window.changeQty = (id, delta) => {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    updateCartUI();
};

window.removeFromCart = (id) => {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
};

// Toast UI
function showToast(text) {
    toast.textContent = text;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    renderMenu('coffee');
    renderBeans();

    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.tab-btn').forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            e.target.classList.add('active');
            e.target.setAttribute('aria-selected', 'true');
            renderMenu(e.target.dataset.cat);
        });
    });

    // Mobile menu toggle
    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open');
        });
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => mainNav.classList.remove('open'));
        });
    }

    // Modal toggle
    if (cartBtn && cartModal) {
        cartBtn.addEventListener('click', () => cartModal.classList.add('open'));
    }
    if (modalClose && cartModal) {
        modalClose.addEventListener('click', () => cartModal.classList.remove('open'));
    }
    if (modalBackdrop && cartModal) {
        modalBackdrop.addEventListener('click', () => cartModal.classList.remove('open'));
    }

    // Checkout
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) return;
            alert('Спасибо за заказ! Заказ успешно оформлен и передан бариста.');
            cart = [];
            updateCartUI();
            cartModal.classList.remove('open');
        });
    }

    // Contact Form
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Спасибо! Ваше сообщение отправлено.');
            contactForm.reset();
        });
    }
});
