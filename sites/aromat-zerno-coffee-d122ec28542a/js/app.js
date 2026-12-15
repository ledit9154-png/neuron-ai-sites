const products = [
    {
        id: 1,
        name: "Эфиопия Иргачеффе",
        description: "Ноты жасмина, бергамота и спелого персика. Легкое тело, яркая кислинка.",
        price: 790,
        emoji: "☕"
    },
    {
        id: 2,
        name: "Колумбия Супремо",
        description: "Сбалансированный вкус с нотами молочного шоколада, карамели и орехов.",
        price: 690,
        emoji: "☕"
    },
    {
        id: 3,
        name: "Гватемала Антигуа",
        description: "Плотный насыщенный вкус с оттенками темного шоколада и пряностей.",
        price: 750,
        emoji: "☕"
    },
    {
        id: 4,
        name: "Бразилия Серрадо",
        description: "Низкая кислинка, ноты жареного фундука, какао и сладкого апельсина.",
        price: 620,
        emoji: "☕"
    }
];

let cart = [];

const catalogGrid = document.getElementById('catalogGrid');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeModal = document.getElementById('closeModal');
const cartItemsContainer = document.getElementById('cartItems');
const cartBadge = document.getElementById('cartBadge');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const burgerBtn = document.getElementById('burgerBtn');
const nav = document.getElementById('nav');
const toast = document.getElementById('toast');

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

function initCatalog() {
    if (!catalogGrid) return;
    catalogGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-card__img" role="img" aria-label="Иллюстрация сорта кофе ${product.name}">${product.emoji}</div>
            <div class="product-card__content">
                <h3 class="product-card__title">${product.name}</h3>
                <p class="product-card__desc">${product.description}</p>
                <div class="product-card__footer">
                    <span class="product-card__price">${product.price} ₽</span>
                    <button class="btn btn--primary" onclick="window.addToCart(${product.id})">В корзину</button>
                </div>
            </div>
        </div>
    `).join('');
}

window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showToast(`Товар "${product.name}" добавлен в корзину`);
}

window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

window.changeQuantity = function(productId, delta) {
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity += delta;
        if (cartItem.quantity <= 0) {
            window.removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

function updateCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (cartBadge) cartBadge.textContent = totalCount;
    if (cartTotal) cartTotal.textContent = `${totalPrice} ₽`;

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 40px 0;">Корзина пуста</p>';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item__info">
                <h4>${item.name}</h4>
                <div class="cart-item__price">${item.price} ₽ × ${item.quantity} = ${item.price * item.quantity} ₽</div>
            </div>
            <div class="cart-item__controls">
                <button onclick="window.changeQuantity(${item.id}, -1)" aria-label="Уменьшить">-</button>
                <span>${item.quantity}</span>
                <button onclick="window.changeQuantity(${item.id}, 1)" aria-label="Увеличить">+</button>
                <button class="cart-item__remove" onclick="window.removeFromCart(${item.id})" aria-label="Удалить">&times;</button>
            </div>
        </div>
    `).join('');
}

// Events
if (cartBtn && cartModal) {
    cartBtn.addEventListener('click', () => {
        cartModal.classList.add('active');
        cartModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    });
}

function closeCartModal() {
    if (cartModal) {
        cartModal.classList.remove('active');
        cartModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }
}

if (closeModal) {
    closeModal.addEventListener('click', closeCartModal);
}

window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        closeCartModal();
    }
});

// Mobile menu toggle
if (burgerBtn && nav) {
    burgerBtn.addEventListener('click', () => {
        const isExpanded = burgerBtn.classList.toggle('active');
        nav.classList.toggle('active');
        burgerBtn.setAttribute('aria-expanded', isExpanded);
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });

    // Close nav on link click
    nav.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            burgerBtn.classList.remove('active');
            burgerBtn.setAttribute('aria-expanded', 'false');
            nav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Ваша корзина пуста');
            return;
        }
        showToast('Спасибо за заказ! Наш менеджер свяжется с вами.');
        cart = [];
        updateCart();
        closeCartModal();
    });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    initCatalog();
    updateCart();
});