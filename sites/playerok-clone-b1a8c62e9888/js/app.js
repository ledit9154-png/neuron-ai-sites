// Демо-данные товаров с уникальными качественными изображениями
const initialProducts = [
    {
        id: 1,
        title: 'Roblox 5000 Robux (Быстрый перевод через Gamepass)',
        category: 'currency',
        game: 'Roblox',
        price: 2490,
        seller: 'RobuxKing',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 2,
        title: 'Brawl Stars: Топовый аккаунт 45,000 кубков, все бойцы',
        category: 'accounts',
        game: 'Brawl Stars',
        price: 5900,
        seller: 'BrawlPro',
        rating: 5.0,
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 3,
        title: 'Genshin Impact: Raiden + C6 Sara + Primordial Jade Winged-Spear',
        category: 'accounts',
        game: 'Genshin Impact',
        price: 3400,
        seller: 'TeyvatShop',
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 4,
        title: 'CS2: Нож | Керамбит | Кровавая паутина (Поношенное)',
        category: 'accounts',
        game: 'CS2',
        price: 18500,
        seller: 'SkinMaster',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 5,
        title: 'Minecraft: Лицензионный аккаунт Java & Bedrock Edition + Почта',
        category: 'accounts',
        game: 'Minecraft',
        price: 350,
        seller: 'MineStore',
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1627856013091-fed6e4e30e7d?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 6,
        title: 'Бустинг ранга в CS2 до Global Elite за 3 дня',
        category: 'services',
        game: 'CS2',
        price: 2990,
        seller: 'ProBoost',
        rating: 5.0,
        image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 7,
        title: 'Roblox Adopt Me: Мега Неоновый Дракон (Mega Neon Dragon)',
        category: 'accounts',
        game: 'Roblox',
        price: 1200,
        seller: 'PetShop',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 8,
        title: 'Brawl Stars: Пропуск Brawl Pass Plus (Мгновенная покупка)',
        category: 'currency',
        game: 'Brawl Stars',
        price: 650,
        seller: 'DonatExpress',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?auto=format&fit=crop&w=400&q=80'
    }
];

let products = [...initialProducts];

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    initUI();
    initGSAPCounters();
});

// GSAP Animated Counters and Motion Engine
function initGSAPCounters() {
    if (typeof gsap === 'undefined') return;
    
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        const suffix = counter.getAttribute('data-suffix') || '';
        const obj = { val: 0 };

        gsap.to(obj, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => {
                counter.textContent = Math.floor(obj.val).toLocaleString() + suffix;
            }
        });
    });
}

function renderProducts(items) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    if (items.length === 0) {
        grid.innerHTML = '<p class="text-muted" style="grid-column: span 4; text-align: center; padding: 40px;">Товары не найдены</p>';
        return;
    }

    grid.innerHTML = items.map(item => `
        <div class="product-card" onclick="openBuyModal(${item.id})">
            <div class="pc-image">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                <span class="pc-tag">${item.game}</span>
            </div>
            <div class="pc-body">
                <h3 class="pc-title">${item.title}</h3>
                <div class="pc-seller">
                    <div class="seller-avatar">${item.seller[0]}</div>
                    <span>${item.seller}</span>
                    <span style="margin-left: auto; color: var(--accent-warning);">★ ${item.rating}</span>
                </div>
                <div class="pc-footer">
                    <span class="price">${item.price.toLocaleString()} ₽</span>
                    <button class="btn btn-sm btn-primary" onclick="event.stopPropagation(); openBuyModal(${item.id});">Купить</button>
                </div>
            </div>
        </div>
    `).join('');
}

function initUI() {
    const burger = document.getElementById('burgerBtn');
    const closeMenuBtn = document.getElementById('closeMenu');
    const mobileMenu = document.getElementById('mobileMenu');

    if (burger && mobileMenu) {
        burger.addEventListener('click', () => mobileMenu.classList.add('active'));
        if (closeMenuBtn) closeMenuBtn.addEventListener('click', () => mobileMenu.classList.remove('active'));
    }

    const mobLinks = document.querySelectorAll('.mobile-menu__links a');
    mobLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu) mobileMenu.classList.remove('active');
        });
    });

    const sellModal = document.getElementById('sellModal');
    const openSellBtn = document.getElementById('openSellModal');
    const heroSellBtn = document.getElementById('heroSellBtn');
    const mobSellBtn = document.getElementById('mobSellBtn');
    const closeSellModal = document.getElementById('closeSellModal');

    const toggleSellModal = (isOpen) => {
        if (sellModal) {
            sellModal.classList.toggle('active', isOpen);
            if (mobileMenu) mobileMenu.classList.remove('active');
        }
    };

    if (openSellBtn) openSellBtn.addEventListener('click', () => toggleSellModal(true));
    if (heroSellBtn) heroSellBtn.addEventListener('click', () => toggleSellModal(true));
    if (mobSellBtn) mobSellBtn.addEventListener('click', () => toggleSellModal(true));
    if (closeSellModal) closeSellModal.addEventListener('click', () => toggleSellModal(false));

    const sellForm = document.getElementById('sellForm');
    if (sellForm) {
        sellForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = document.getElementById('itemTitle').value.trim();
            const game = document.getElementById('gameSelect').value;
            const category = document.getElementById('itemCategory').value;
            const price = Number(document.getElementById('itemPrice').value);

            if (!title || price <= 0) {
                showToast('Пожалуйста, заполните все поля корректно', 'error');
                return;
            }

            const newProduct = {
                id: Date.now(),
                title,
                category,
                game,
                price,
                seller: 'Вы',
                rating: 5.0,
                image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=400&q=80'
            };

            products.unshift(newProduct);
            renderProducts(products);
            toggleSellModal(false);
            sellForm.reset();
            showToast('Товар успешно выставлен на продажу!', 'success');
        });
    }

    window.addEventListener('click', (e) => {
        const sellModal = document.getElementById('sellModal');
        const buyModal = document.getElementById('buyModal');
        if (e.target === sellModal) sellModal.classList.remove('active');
        if (e.target === buyModal) buyModal.classList.remove('active');
    });

    const closeBuyModal = document.getElementById('closeBuyModal');
    if (closeBuyModal) {
        closeBuyModal.addEventListener('click', () => {
            document.getElementById('buyModal').classList.remove('active');
        });
    }

    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            if (filter === 'all') {
                renderProducts(products);
            } else {
                renderProducts(products.filter(p => p.category === filter));
            }
        });
    });

    const gameCards = document.querySelectorAll('.game-card');
    gameCards.forEach(card => {
        card.addEventListener('click', () => {
            const gameName = card.querySelector('h3').textContent;
            const filtered = products.filter(p => p.game.toLowerCase().includes(gameName.toLowerCase().split(' ')[0]));
            renderProducts(filtered.length > 0 ? filtered : products);
            const catalogEl = document.getElementById('catalog');
            if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
        });
    });

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            const filtered = products.filter(p => 
                p.title.toLowerCase().includes(query) || 
                p.game.toLowerCase().includes(query) ||
                p.seller.toLowerCase().includes(query)
            );
            renderProducts(filtered);
        });
    }
}

function openBuyModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const buyModal = document.getElementById('buyModal');
    const modalBody = document.getElementById('buyModalBody');

    modalBody.innerHTML = `
        <h2>Покупка товара</h2>
        <p>${product.title}</p>
        <div style="background: var(--bg-base); padding: 16px; border-radius: 8px; margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="color: var(--text-muted);">Продавец:</span>
                <strong>${product.seller} (★ ${product.rating})</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
                <span style="color: var(--text-muted);">К оплате:</span>
                <strong style="color: var(--accent); font-size: 18px;">${product.price.toLocaleString()} ₽</strong>
            </div>
        </div>
        <button class="btn btn-primary w-100" onclick="confirmPurchase(${product.price})">Оплатить безопасной сделкой</button>
    `;

    buyModal.classList.add('active');
}

function quickBuy(title, price) {
    const buyModal = document.getElementById('buyModal');
    const modalBody = document.getElementById('buyModalBody');

    modalBody.innerHTML = `
        <h2>Покупка товара</h2>
        <p>${title}</p>
        <div style="background: var(--bg-base); padding: 16px; border-radius: 8px; margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between;">
                <span style="color: var(--text-muted);">К оплате:</span>
                <strong style="color: var(--accent); font-size: 18px;">${price.toLocaleString()} ₽</strong>
            </div>
        </div>
        <button class="btn btn-primary w-100" onclick="confirmPurchase(${price})">Оплатить безопасной сделкой</button>
    `;

    buyModal.classList.add('active');
}

function confirmPurchase(price) {
    const buyModal = document.getElementById('buyModal');
    if (buyModal) buyModal.classList.remove('active');
    showToast(`Успешно! Списано ${price.toLocaleString()} ₽ через защищенный Escrow.`, 'success');
}

function openSellModalFunc() {
    const sellModal = document.getElementById('sellModal');
    if (sellModal) sellModal.classList.add('active');
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${type === 'success' ? '✓' : '⚠️'}</span> <span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}