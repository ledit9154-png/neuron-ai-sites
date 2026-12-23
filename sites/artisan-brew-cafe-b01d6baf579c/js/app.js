/* ========================================== */
/* ARTISAN BREW — MAIN APPLICATION SCRIPT     */
/* ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // Mock product database for the Artisan Brew shop
    const products = [
        {
            id: 1,
            title: "Эфиопия Иргачефф",
            category: "beans",
            price: 890,
            unit: "250г",
            desc: "Ноты жасмина, бергамота и спелого персика. Мытая обработка.",
            tag: "Хит продаж",
            image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 2,
            title: "Колумбия Супремо",
            category: "beans",
            price: 820,
            unit: "250г",
            desc: "Сбалансированный вкус с нотами молочного шоколада и карамели.",
            tag: "Классика",
            image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 3,
            title: "Кения АА (Спешелти)",
            category: "beans",
            price: 990,
            unit: "250г",
            desc: "Яркая цитрусовая кислинка, черная смородина и пряности.",
            tag: "Премиум",
            image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 4,
            title: "Авторский Раф «Лаванда»",
            category: "drinks",
            price: 350,
            unit: "350 мл",
            desc: "Нежные сливки, лавандовый сироп ручной работы и двойной эспрессо.",
            tag: "В зале",
            image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 5,
            title: "Фильтр-кофе (Суточный)",
            category: "drinks",
            price: 240,
            unit: "400 мл",
            desc: "Чистый и объемный вкус зерна дня через воронку V60.",
            tag: "В зале",
            image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 6,
            title: "Дрип-пакеты «Эфиопия» (5 шт)",
            category: "drip",
            price: 650,
            unit: "5 шт",
            desc: "Свежий спешелти кофе прямо у вас дома или в офисе. Нужна только чашка и кипяток.",
            tag: "Удобно",
            image: "https://images.unsplash.com/photo-1587049352847-4a222e784d38?auto=format&fit=crop&w=600&q=80"
        }
    ];

    let cart = [];
    let activeCategory = 'all';
    let currentSort = 'default';

    // DOM Elements
    const productsGrid = document.getElementById('productsGrid');
    const categoryFilters = document.getElementById('categoryFilters');
    const sortSelect = document.getElementById('sortSelect');
    const cartBtn = document.getElementById('cartBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const cartBadge = document.getElementById('cartBadge');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const searchBtn = document.getElementById('searchBtn');
    const searchModal = document.getElementById('searchModal');
    const closeSearchBtn = document.getElementById('closeSearchBtn');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const burgerBtn = document.getElementById('burgerBtn');
    const mainNav = document.getElementById('mainNav');

    // Render Products
    function renderProducts() {
        let filtered = products.filter(item => {
            if (activeCategory === 'all') return true;
            return item.category === activeCategory;
        });

        if (currentSort === 'price-asc') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (currentSort === 'price-desc') {
            filtered.sort((a, b) => b.price - a.price);
        }

        if (filtered.length === 0) {
            productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">Товары не найдены</p>';
            return;
        }

        productsGrid.innerHTML = filtered.map(item => `
            <div class="product-card">
                <div class="product-image">
                    <span class="product-tag">${item.tag}</span>
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                </div>
                <div class="product-info">
                    <h3>${item.title}</h3>
                    <p class="product-desc">${item.desc}</p>
                    <div class="product-footer">
                        <span class="product-price">${item.price} ₽ <small style="font-size:0.8rem; color:var(--text-muted);">/ ${item.unit}</small></span>
                        <button class="add-to-cart-btn" data-id="${item.id}" aria-label="Добавить ${item.title} в корзину">В корзину</button>
                    </div>
                </div>
            </div>
        `).join('');

        // Attach event listeners to new add-to-cart buttons
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                addToCart(id);
            });
        });
    }

    // Cart functionality
    function addToCart(id) {
        const product = products.find(p => p.id === id);
        if (!product) return;

        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCartUI();
        openCart();

        // Micro-animation for cart badge
        if (window.gsap) {
            gsap.fromTo(cartBadge, { scale: 1.4 }, { scale: 1, duration: 0.3, ease: "power2.out" });
        }
    }

    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateCartUI();
    }

    function changeQuantity(id, delta) {
        const item = cart.find(i => i.id === id);
        if (!item) return;
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateCartUI();
        }
    }

    function updateCartUI() {
        const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        cartBadge.textContent = totalCount;
        cartTotalPrice.textContent = totalPrice + ' ₽';

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart">Ваша корзина пока пуста</p>';
            return;
        }

        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h5>${item.title}</h5>
                    <span>${item.price} ₽ × ${item.quantity}</span>
                </div>
                <div class="cart-item-actions">
                    <button type="button" onclick="window.adjustQty(${item.id}, -1)" aria-label="Уменьшить количество">-</button>
                    <span>${item.quantity}</span>
                    <button type="button" onclick="window.adjustQty(${item.id}, 1)" aria-label="Увеличить количество">+</button>
                </div>
            </div>
        `).join('');
    }

    // Expose helper for inline quantity buttons
    window.adjustQty = (id, delta) => {
        changeQuantity(id, delta);
    };

    function openCart() {
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    // Event listeners for cart
    cartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Корзина пуста');
            return;
        }
        alert('Демо-режим: заказ успешно сформирован! (Бэкенд-сервер не подключен, данные не отправлялись)');
        cart = [];
        updateCartUI();
        closeCart();
    });

    // Filter & Sort listeners
    categoryFilters.addEventListener('click', (e) => {
        const chip = e.target.closest('.filter-chip');
        if (chip) {
            document.querySelectorAll('.filter-chip').forEach(c => {
                c.classList.remove('active');
                c.setAttribute('aria-selected', 'false');
            });
            chip.classList.add('active');
            chip.setAttribute('aria-selected', 'true');
            activeCategory = chip.getAttribute('data-filter');
            renderProducts();
        }
    });

    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    // Search Modal listeners
    searchBtn.addEventListener('click', () => {
        searchModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        setTimeout(() => searchInput.focus(), 100);
    });

    closeSearchBtn.addEventListener('click', () => {
        searchModal.classList.remove('open');
        document.body.style.overflow = '';
    });

    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            searchModal.classList.remove('open');
            document.body.style.overflow = '';
        }
    });

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (!query) {
            searchResults.innerHTML = '';
            return;
        }
        const matched = products.filter(p => p.title.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query));
        if (matched.length === 0) {
            searchResults.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 20px;">Ничего не найдено</p>';
            return;
        }
        searchResults.innerHTML = matched.map(item => `
            <div class="search-result-item">
                <div>
                    <strong>${item.title}</strong>
                    <div style="font-size: 0.85rem; color: var(--text-muted);">${item.price} ₽ / ${item.unit}</div>
                </div>
                <button class="btn btn-primary" style="padding: 6px 12px; font-size: 0.85rem;" onclick="window.addItemFromSearch(${item.id})">В корзину</button>
            </div>
        `).join('');
    });

    window.addItemFromSearch = (id) => {
        addToCart(id);
        searchModal.classList.remove('open');
        document.body.style.overflow = '';
    };

    // Mobile Burger Menu
    burgerBtn.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        burgerBtn.classList.toggle('open', isOpen);
        burgerBtn.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mainNav.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('open');
            burgerBtn.classList.remove('open');
            burgerBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // GSAP numeric counters animation
    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
    }

    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        const suffix = counter.getAttribute('data-suffix') || '';
        
        const updateCount = () => {
            const count = +counter.innerText.replace(/[^0-9]/g, '');
            const increment = target / 50;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment) + suffix;
                setTimeout(updateCount, 30);
            } else {
                counter.innerText = target + suffix;
            }
        };

        // Trigger on scroll or immediate if in viewport
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCount();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counter);
    });

    // Initial render
    renderProducts();
});