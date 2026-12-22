const products = [
    {
        id: 1,
        title: "Фильтр-кофе",
        price: 250,
        category: "drink",
        desc: "Эфиопия Иргачеффе, яркие цветочные и цитрусовые ноты",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600"
    },
    {
        id: 2,
        title: "Капучино",
        price: 320,
        category: "drink",
        desc: "Двойной эспрессо и нежное фермерское молоко с бархатной пенкой",
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=600"
    },
    {
        id: 3,
        title: "Колумбия Supremo (250г)",
        price: 1200,
        category: "bean",
        desc: "Зерно спешелти сбалансированного шоколадно-орехового профиля",
        image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?q=80&w=600"
    },
    {
        id: 4,
        title: "Флэт Уайт",
        price: 290,
        category: "drink",
        desc: "Интенсивный двойной эспрессо с шелковистым микропена молоком",
        image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?q=80&w=600"
    },
    {
        id: 5,
        title: "Бразилия Сантос (250г)",
        price: 950,
        category: "bean",
        desc: "Классическое зерно с нотами жареного фундука и какао",
        image: "https://images.unsplash.com/photo-1610632380989-68fef40dda8d?q=80&w=600"
    },
    {
        id: 6,
        title: "Раф Цитрусовый",
        price: 380,
        category: "drink",
        desc: "Авторский согревающий напиток со сливками и апельсиновой цедрой",
        image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600"
    }
];

let cart = [];

// DOM Elements
const productGrid = document.getElementById('productGrid');
const cartTrigger = document.getElementById('cartTrigger');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartClose = document.getElementById('cartClose');
const cartItemsList = document.getElementById('cartItemsList');
const cartFooter = document.getElementById('cartFooter');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const filterBtns = document.querySelectorAll('.filter-btn');
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

// Render Products
function renderProducts(filter = 'all') {
    const filtered = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    productGrid.innerHTML = filtered.map(p => `
        <div class="card">
            <img src="${p.image}" alt="${p.title}" class="card-image" loading="lazy" width="600" height="220">
            <div class="card-body">
                <h3 class="card-title">${p.title}</h3>
                <p class="card-desc">${p.desc}</p>
                <div class="card-footer">
                    <span class="card-price">${p.price} ₽</span>
                    <button class="btn-primary" onclick="addToCart(${p.id})">Добавить</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Cart Management
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    
    // Visual feedback on button
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "Добавлено!";
    btn.style.background = "var(--success)";
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = "var(--primary)";
    }, 1200);
}

function updateQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    updateCartUI();
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p class="cart-empty">Корзина пуста</p>';
        cartFooter.style.display = 'none';
        return;
    }

    cartFooter.style.display = 'block';
    cartItemsList.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <span>${item.price * item.quantity} ₽</span>
            </div>
            <div class="cart-item-controls">
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join('');

    const totalSum = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalPrice.innerText = `${totalSum} ₽`;
}

// Event Listeners
cartTrigger.addEventListener('click', () => {
    cartModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

const closeCart = () => {
    cartModal.classList.remove('active');
    document.body.style.overflow = 'auto';
};

cartClose.addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);

// Mobile Menu
mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Filtering
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderProducts(e.target.dataset.filter);
    });
});

// Contact Form Submission
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        formSuccess.style.display = 'block';
        contactForm.reset();
        setTimeout(() => {
            formSuccess.style.display = 'none';
        }, 4000);
    });
}

// Checkout simulation
document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) return;
    alert('Спасибо за заказ! Наш бариста уже начал готовить ваш кофе.');
    cart = [];
    updateCartUI();
    closeCart();
});

// Initial Render
renderProducts();