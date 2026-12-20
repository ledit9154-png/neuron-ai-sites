/* AURA MOTORS - Application Logic */

const carsData = [
    {
        id: 1,
        name: "Aura GT-S Lightning",
        subtitle: "Флагманский электроседан",
        type: "ev",
        body: "sedan",
        price: 14500000,
        power: "850 л.с.",
        range: "850 км",
        accel: "2.1 с",
        img: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80",
        badge: "Хит продаж"
    },
    {
        id: 2,
        name: "Aura X-Crypt SUV",
        subtitle: "Премиальный электрокроссовер",
        type: "ev",
        body: "suv",
        price: 18900000,
        power: "750 л.с.",
        range: "720 км",
        accel: "3.4 с",
        img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80",
        badge: "Новинка"
    },
    {
        id: 3,
        name: "Aura Roadster V12",
        subtitle: "Гибридный гиперкар",
        type: "hybrid",
        body: "supercar",
        price: 28000000,
        power: "980 л.с.",
        range: "650 км",
        accel: "2.5 с",
        img: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80",
        badge: "Эксклюзив"
    },
    {
        id: 4,
        name: "Aura Aero Sedan",
        subtitle: "Бизнес-седан дальнего радиуса",
        type: "ev",
        body: "sedan",
        price: 11200000,
        power: "520 л.с.",
        range: "900 км",
        accel: "4.1 с",
        img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80",
        badge: "В наличии"
    },
    {
        id: 5,
        name: "Aura Horizon SUV",
        subtitle: "Семейный электровнедорожник",
        type: "ev",
        body: "suv",
        price: 16400000,
        power: "640 л.с.",
        range: "780 км",
        accel: "3.9 с",
        img: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80",
        badge: "Популярное"
    },
    {
        id: 6,
        name: "Aura Phantom Coupe",
        subtitle: "Спортивное купе",
        type: "hybrid",
        body: "supercar",
        price: 21500000,
        power: "820 л.с.",
        range: "700 км",
        accel: "2.8 с",
        img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80",
        badge: "Лимитированная серия"
    }
];

// State
let cart = JSON.parse(localStorage.getItem('aura_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('aura_wishlist')) || [];
let currentFilter = 'all';
let currentSearch = '';
let currentSort = 'default';

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initCatalog();
    initFilters();
    initConfigurator();
    initModals();
    initForms();
    updateBadges();
});

// Mobile Menu
function initMobileMenu() {
    const burger = document.getElementById('burgerBtn');
    const nav = document.getElementById('navMenu');
    
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        nav.classList.toggle('active');
    });

    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            nav.classList.remove('active');
        });
    });
}

// Catalog Rendering & Filtering
function initCatalog() {
    renderCatalog();
}

function renderCatalog() {
    const grid = document.getElementById('carGrid');
    const emptyState = document.getElementById('emptyState');
    
    let filtered = carsData.filter(car => {
        const matchesFilter = currentFilter === 'all' || 
            (currentFilter === 'ev' && car.type === 'ev') ||
            (currentFilter === 'hybrid' && car.type === 'hybrid') ||
            (currentFilter === 'suv' && car.body === 'suv') ||
            (currentFilter === 'sedan' && car.body === 'sedan') ||
            (currentFilter === 'supercar' && car.body === 'supercar');
            
        const matchesSearch = car.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
            car.subtitle.toLowerCase().includes(currentSearch.toLowerCase());
            
        return matchesFilter && matchesSearch;
    });

    // Sorting
    if (currentSort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'power-desc') {
        filtered.sort((a, b) => parseInt(b.power) - parseInt(a.power));
    }

    grid.innerHTML = '';
    
    if (filtered.length === 0) {
        emptyState.style.display = 'block';
        return;
    } else {
        emptyState.style.display = 'none';
    }

    filtered.forEach(car => {
        const isWishlisted = wishlist.includes(car.id);
        const card = document.createElement('div');
        card.className = 'car-card';
        card.innerHTML = `
            <div class="car-img-wrap">
                <span class="car-tag">${car.badge}</span>
                <button class="wishlist-card-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${car.id})" aria-label="В избранное">
                    <svg width="18" height="18" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </button>
                <img src="${car.img}" alt="${car.name}" loading="lazy">
            </div>
            <div class="car-content">
                <h3 class="car-title">${car.name}</h3>
                <p class="car-subtitle">${car.subtitle}</p>
                <div class="car-specs-grid">
                    <div class="car-spec">
                        <span class="val">${car.power}</span>
                        <span class="lbl">Мощность</span>
                    </div>
                    <div class="car-spec">
                        <span class="val">${car.accel}</span>
                        <span class="lbl">0-100 км/ч</span>
                    </div>
                    <div class="car-spec">
                        <span class="val">${car.range}</span>
                        <span class="lbl">Запас хода</span>
                    </div>
                </div>
                <div class="car-footer">
                    <div class="car-price">${formatPrice(car.price)}</div>
                    <button class="btn btn--outline" onclick="openCarModal(${car.id})">Подробнее</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function initFilters() {
    const chips = document.querySelectorAll('.chip');
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentFilter = chip.getAttribute('data-filter');
            renderCatalog();
        });
    });

    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        renderCatalog();
    });

    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderCatalog();
    });

    const resetBtn = document.getElementById('resetFiltersBtn');
    resetBtn.addEventListener('click', () => {
        currentFilter = 'all';
        currentSearch = '';
        currentSort = 'default';
        searchInput.value = '';
        sortSelect.value = 'default';
        chips.forEach(c => c.classList.remove('active'));
        document.querySelector('.chip[data-filter="all"]').classList.add('active');
        renderCatalog();
    });
}

// Configurator Logic
let confState = {
    basePrice: 14500000,
    interiorAdd: 0,
    modelName: "Aura GT-S Lightning",
    color: "Квантовый черный",
    interior: "Карбон + Алькантара"
};

function initConfigurator() {
    const modelBtns = document.querySelectorAll('#confModelGroup .opt-btn');
    const colorBtns = document.querySelectorAll('#confColorGroup .color-btn');
    const interiorBtns = document.querySelectorAll('#confInteriorGroup .opt-btn');
    
    modelBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modelBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            confState.modelName = btn.getAttribute('data-model');
            confState.basePrice = parseInt(btn.getAttribute('data-price'));
            document.getElementById('confModelName').innerText = confState.modelName;
            document.getElementById('confPower').innerText = btn.getAttribute('data-power');
            document.getElementById('confAccel').innerText = btn.getAttribute('data-accel');
            document.getElementById('configImage').src = btn.getAttribute('data-img');
            
            updateConfigTotal();
        });
    });

    colorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            colorBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            confState.color = btn.getAttribute('data-color');
            document.getElementById('selectedColorText').innerText = confState.color;
        });
    });

    interiorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            interiorBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            confState.interior = btn.getAttribute('data-interior');
            confState.interiorAdd = parseInt(btn.getAttribute('data-price-add'));
            updateConfigTotal();
        });
    });

    document.getElementById('orderConfigBtn').addEventListener('click', () => {
        const total = confState.basePrice + confState.interiorAdd;
        const itemKey = `${confState.modelName} | Цвет: ${confState.color} | Салон: ${confState.interior}`;
        
        const existing = cart.find(i => i.name === itemKey);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({
                id: Date.now(),
                name: itemKey,
                price: total,
                qty: 1
            });
        }
        saveCart();
        openCartModal();
    });
}

function updateConfigTotal() {
    const total = confState.basePrice + confState.interiorAdd;
    document.getElementById('totalConfigPrice').innerText = formatPrice(total);
}

// Wishlist & Cart Actions
window.toggleWishlist = function(carId) {
    const index = wishlist.indexOf(carId);
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        wishlist.push(carId);
    }
    localStorage.setItem('aura_wishlist', JSON.stringify(wishlist));
    updateBadges();
    renderCatalog();
};

function updateBadges() {
    document.getElementById('wishlistBadge').innerText = wishlist.length;
    const totalQty = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
    document.getElementById('cartBadge').innerText = totalQty;
}

function saveCart() {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
    updateBadges();
}

// Modals
function initModals() {
    const carModal = document.getElementById('carModal');
    const testDriveModal = document.getElementById('testDriveModal');
    const cartModal = document.getElementById('cartModal');

    document.getElementById('closeCarModal').addEventListener('click', () => carModal.classList.remove('active'));
    document.getElementById('closeTestDriveModal').addEventListener('click', () => testDriveModal.classList.remove('active'));
    document.getElementById('closeCartModal').addEventListener('click', () => cartModal.classList.remove('active'));

    // Triggers for test drive
    document.querySelectorAll('.test-drive-trigger').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const model = e.currentTarget.getAttribute('data-model') || 'Aura GT-S Lightning';
            document.getElementById('tdModel').value = model;
            testDriveModal.classList.add('active');
        });
    });

    document.getElementById('openCartBtn').addEventListener('click', () => {
        openCartModal(false);
    });

    document.getElementById('openWishlistBtn').addEventListener('click', () => {
        openCartModal(true);
    });

    window.addEventListener('click', (e) => {
        if (e.target === carModal) carModal.classList.remove('active');
        if (e.target === testDriveModal) testDriveModal.classList.remove('active');
        if (e.target === cartModal) cartModal.classList.remove('active');
    });
}

window.openCarModal = function(carId) {
    const car = carsData.find(c => c.id === carId);
    if (!car) return;
    
    const modalBody = document.getElementById('carModalBody');
    modalBody.innerHTML = `
        <img src="${car.img}" alt="${car.name}" style="width:100%; height:260px; object-fit:cover; border-radius:8px; margin-bottom:20px;">
        <h2 style="margin-bottom:8px;">${car.name}</h2>
        <p style="color:var(--text-muted); margin-bottom:16px;">${car.subtitle}</p>
        <div class="car-specs-grid" style="margin-bottom:20px;">
            <div class="car-spec"><span class="val">${car.power}</span><span class="lbl">Мощность</span></div>
            <div class="car-spec"><span class="val">${car.accel}</span><span class="lbl">0-100</span></div>
            <div class="car-spec"><span class="val">${car.range}</span><span class="lbl">Запас</span></div>
        </div>
        <div style="font-size:24px; font-family:var(--font-mono); font-weight:700; margin-bottom:20px; color:var(--accent);">${formatPrice(car.price)}</div>
        <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <button class="btn btn--primary btn--glow" onclick="addToCartFromModal(${car.id})">Добавить в корзину</button>
            <button class="btn btn--outline" onclick="openTestDriveFromModal('${car.name}')">Записаться на тест-драйв</button>
        </div>
    `;
    document.getElementById('carModal').classList.add('active');
};

window.addToCartFromModal = function(carId) {
    const car = carsData.find(c => c.id === carId);
    if (car) {
        const existing = cart.find(i => i.id === car.id && !i.name.includes('|'));
        if (existing) {
            existing.qty = (existing.qty || 1) + 1;
        } else {
            cart.push({ id: car.id, name: car.name, price: car.price, qty: 1 });
        }
        saveCart();
        document.getElementById('carModal').classList.remove('active');
        openCartModal();
    }
};

window.openTestDriveFromModal = function(modelName) {
    document.getElementById('carModal').classList.remove('active');
    document.getElementById('tdModel').value = modelName;
    document.getElementById('testDriveModal').classList.add('active');
};

function openCartModal(isWishlistMode = false) {
    const cartModal = document.getElementById('cartModal');
    const list = document.getElementById('cartItemsList');
    const title = document.getElementById('cartModalTitle');
    const footer = document.getElementById('cartFooter');
    
    if (isWishlistMode) {
        title.innerText = 'Избранные автомобили';
        footer.style.display = 'none';
        list.innerHTML = '';
        if (wishlist.length === 0) {
            list.innerHTML = '<p style="color:var(--text-muted); text-align:center; padding:40px;">Список избранного пуст</p>';
        } else {
            wishlist.forEach(id => {
                const car = carsData.find(c => c.id === id);
                if (car) {
                    list.innerHTML += `
                        <div class="cart-item">
                            <div class="cart-item-info">
                                <h4>${car.name}</h4>
                                <span>${formatPrice(car.price)}</span>
                            </div>
                            <button class="remove-cart-item" onclick="removeFromWishlist(${car.id})" aria-label="Удалить">&times;</button>
                        </div>
                    `;
                }
            });
        }
    } else {
        title.innerText = 'Корзина заказа';
        footer.style.display = 'block';
        list.innerHTML = '';
        let total = 0;
        
        if (cart.length === 0) {
            list.innerHTML = '<p style="color:var(--text-muted); text-align:center; padding:40px;">Корзина пуста</p>';
        } else {
            cart.forEach((item, index) => {
                const qty = item.qty || 1;
                total += item.price * qty;
                list.innerHTML += `
                    <div class="cart-item">
                        <div class="cart-item-info">
                            <h4>${item.name}</h4>
                            <span>${formatPrice(item.price)} × ${qty}</span>
                        </div>
                        <div class="cart-item-controls">
                            <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
                            <span>${qty}</span>
                            <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
                            <button class="remove-cart-item" onclick="removeFromCart(${index})" aria-label="Удалить">&times;</button>
                        </div>
                    </div>
                `;
            });
        }
        document.getElementById('cartTotalPrice').innerText = formatPrice(total);
    }
    
    cartModal.classList.add('active');
}

window.changeQty = function(index, delta) {
    if (!cart[index]) return;
    cart[index].qty = (cart[index].qty || 1) + delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    openCartModal(false);
};

window.removeFromCart = function(index) {
    cart.splice(index, 1);
    saveCart();
    openCartModal(false);
};

window.removeFromWishlist = function(id) {
    const idx = wishlist.indexOf(id);
    if (idx > -1) wishlist.splice(idx, 1);
    localStorage.setItem('aura_wishlist', JSON.stringify(wishlist));
    updateBadges();
    renderCatalog();
    openCartModal(true);
};

// Forms Handling
function initForms() {
    const tradeinForm = document.getElementById('tradeinForm');
    tradeinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('tradeinSuccess').style.display = 'block';
        tradeinForm.reset();
        setTimeout(() => {
            document.getElementById('tradeinSuccess').style.display = 'none';
        }, 5000);
    });

    const testDriveForm = document.getElementById('testDriveForm');
    testDriveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('tdSuccess').style.display = 'block';
        setTimeout(() => {
            document.getElementById('testDriveModal').classList.remove('active');
            document.getElementById('tdSuccess').style.display = 'none';
            testDriveForm.reset();
        }, 3000);
    });

    const callbackForm = document.getElementById('callbackForm');
    callbackForm.appendChild || true;
    callbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('callbackMsg').style.display = 'block';
        callbackForm.reset();
        setTimeout(() => {
            document.getElementById('callbackMsg').style.display = 'none';
        }, 4000);
    });

    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (cart.length === 0) return;
        alert('Спасибо за заказ! Персональный менеджер автосалона AURA MOTORS свяжется с вами для подтверждения бронирования и деталей оплаты.');
        cart = [];
        saveCart();
        document.getElementById('cartModal').classList.remove('active');
    });
}

function formatPrice(price) {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
}
