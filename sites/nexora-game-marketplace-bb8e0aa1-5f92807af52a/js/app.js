/* NEXORA GAMING MARKETPLACE — ADVANCED APP ENGINE */

const productsData = [
    {
        id: 1,
        title: "Cyberpunk 2077: Ultimate Edition",
        category: "action",
        platform: "Steam",
        price: 1999,
        oldPrice: 3499,
        discount: "-43%",
        rating: 4.9,
        reviewsCount: 1420,
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
        description: "Погрузитесь в мрачное будущее Найт-Сити с полным изданием игры, включающим дополнение Phantom Liberty и все патчи 2.0.",
        sysReqs: "ОС: Windows 10/11 (64-bit), Процессор: Core i7-6700 / Ryzen 5 1600, ОЗУ: 16 ГБ, Видеокарта: GTX 1060 6GB"
    },
    {
        id: 2,
        title: "Elden Ring: Shadow of the Erdtree",
        category: "rpg",
        platform: "Steam",
        price: 2499,
        oldPrice: 2999,
        discount: "-17%",
        rating: 4.8,
        reviewsCount: 980,
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
        description: "Отправляйтесь в Земли Теней в грандиозном сюжетном дополнении к игре года. Новое оружие, боссы и неизведанные тайны.",
        sysReqs: "ОС: Windows 10, Процессор: i5-8400 / Ryzen 3 3300X, ОЗУ: 12 ГБ, Видеокарта: GTX 1060 3GB"
    },
    {
        id: 3,
        title: "Baldur's Gate 3 Digital Deluxe",
        category: "rpg",
        platform: "Steam",
        price: 2899,
        oldPrice: 3999,
        discount: "-28%",
        rating: 5.0,
        reviewsCount: 2350,
        image: "https://images.unsplash.com/photo-1612287233002-b1d3ba767558?q=80&w=800&auto=format&fit=crop",
        description: "Ролевая игра нового поколения по вселенной D&D. Соберите отряд и вернитесь в Забытые Королевства.",
        sysReqs: "ОС: Windows 10 64-bit, Процессор: i7 4770k / Ryzen 5 1500X, ОЗУ: 16 ГБ, Видеокарта: GTX 1060 6GB"
    },
    {
        id: 4,
        title: "Sid Meier's Civilization VII",
        category: "strategy",
        platform: "Steam",
        price: 3199,
        oldPrice: 3999,
        discount: "-20%",
        rating: 4.7,
        reviewsCount: 610,
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
        description: "Возглавьте цивилизацию сквозь века в долгожданной стратегии с улучшенной дипломатией и масштабными войнами.",
        sysReqs: "ОС: Windows 10/11, Процессор: i5-10400, ОЗУ: 16 ГБ, Видеокарта: RTX 2060"
    },
    {
        id: 5,
        title: "Hades II (Early Access Key)",
        category: "indie",
        platform: "Epic Games",
        price: 890,
        oldPrice: 1100,
        discount: "-19%",
        rating: 4.9,
        reviewsCount: 890,
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop",
        description: "Сразитесь за пределы Андромирского царства в роли Бессмертной Принцессы Подземного мира.",
        sysReqs: "ОС: Windows 10, Процессор: Dual Core 2.4 GHz, ОЗУ: 4 ГБ, Видеокарта: 2GB VRAM"
    },
    {
        id: 6,
        title: "Xbox Game Pass Ultimate (3 Месяца)",
        category: "subscriptions",
        platform: "Microsoft",
        price: 1390,
        oldPrice: 2200,
        discount: "-37%",
        rating: 4.9,
        reviewsCount: 3100,
        image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop",
        description: "Более 100 первоклассных игр для ПК и консолей Xbox с первого дня релиза. Включая EA Play.",
        sysReqs: "Аккаунт Microsoft (регион: без ограничений)"
    },
    {
        id: 7,
        title: "Black Myth: Wukong Key",
        category: "action",
        platform: "Steam",
        price: 2799,
        oldPrice: 3599,
        discount: "-22%",
        rating: 4.9,
        reviewsCount: 1890,
        image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=800&auto=format&fit=crop",
        description: "Экшен-RPG по мотивам китайской мифологии о Короле Обезьян с потрясающей графикой на Unreal Engine 5.",
        sysReqs: "ОС: Windows 10 64-bit, Процессор: i7-9700 / Ryzen 5 5500, ОЗУ: 16 ГБ, Видеокарта: RTX 2060"
    },
    {
        id: 8,
        title: "Steam Wallet 5000 RUB (Пополнение)",
        category: "subscriptions",
        platform: "Steam",
        price: 4690,
        oldPrice: 5000,
        discount: "-6%",
        rating: 5.0,
        reviewsCount: 4500,
        image: "https://images.unsplash.com/photo-1614680376593-902f749f7ffc?q=80&w=800&auto=format&fit=crop",
        description: "Моментальный код пополнения баланса кошелька Steam с зачислением в рублях без комиссии.",
        sysReqs: "Аккаунт Steam с поддержкой торговой площадки"
    }
];

// Состояние приложения
let cart = JSON.parse(localStorage.getItem('nexora_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('nexora_wishlist')) || [];
let appliedDiscount = 0;
let currentPromoCode = "";

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', () => {
    initCounters();
    initAnimations();
    renderProducts(productsData);
    updateBadges();
    setupEventListeners();
    initCountdown();
});

// GSAP Анимации и Скролл
function initAnimations() {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from('.hero-badge, .hero-title, .hero-subtitle, .hero-buttons', {
            opacity: 0,
            y: 30,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        });

        gsap.from('.hero-visual', {
            opacity: 0,
            scale: 0.95,
            duration: 1.2,
            delay: 0.4,
            ease: 'power3.out'
        });

        // Анимации карточек при скролле
        gsap.utils.toArray('.category-card, .feature-card, .review-card').forEach(card => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                y: 40,
                duration: 0.8,
                ease: 'power2.out'
            });
        });
    }
}

// Анимированные счетчики (data-count)
function initCounters() {
    const counters = document.querySelectorAll('.metric-num');
    counters.forEach(counter => {
        const targetAttr = counter.getAttribute('data-count');
        if (!targetAttr) return;
        const target = parseFloat(targetAttr);
        const decimals = parseInt(counter.getAttribute('data-decimals')) || 0;
        const prefix = counter.getAttribute('data-prefix') || '';
        const suffix = counter.getAttribute('data-suffix') || '';
        
        let count = 0;
        const duration = 2000; // 2 sec
        const stepTime = 20;
        const steps = duration / stepTime;
        const increment = target / steps;

        const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
                count = target;
                clearInterval(timer);
            }
            counter.textContent = prefix + count.toFixed(decimals) + suffix;
        }, stepTime);
    });
}

// Рендеринг продуктов
function renderProducts(items) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    if (items.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">Игры не найдены. Попробуйте изменить поисковый запрос.</div>`;
        return;
    }

    grid.innerHTML = items.map(item => {
        const isWishlisted = wishlist.includes(item.id);
        return `
            <div class="product-card" data-id="${item.id}">
                <div class="product-img-wrapper">
                    <img src="${item.image}" alt="${item.title}" class="product-img" loading="lazy">
                    <span class="discount-badge">${item.discount}</span>
                    <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${item.id}, event)" title="В избранное" aria-label="В избранное">
                        <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                    </button>
                </div>
                <div class="product-info">
                    <div class="product-meta">
                        <span class="platform-tag">${item.platform}</span>
                        <span><i class="fa-solid fa-star" style="color: #F59E0B;"></i> ${item.rating} (${item.reviewsCount})</span>
                    </div>
                    <h3 class="product-title" onclick="openProductModal(${item.id})">${item.title}</h3>
                    <div class="product-footer">
                        <div class="price-box">
                            <span class="current-price">${item.price.toLocaleString()} ₽</span>
                            <span class="old-price">${item.oldPrice.toLocaleString()} ₽</span>
                        </div>
                        <button class="add-to-cart-btn" onclick="addToCart(${item.id})">
                            <i class="fa-solid fa-cart-plus"></i> В корзину
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Настройка слушателей событий
function setupEventListeners() {
    // Мобильное меню
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('open');
        });
    }

    // Закрытие мобильного меню при клике на ссылку
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) navMenu.classList.remove('open');
        });
    });

    // Корзина выездная панель
    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const closeCartBtn = document.getElementById('closeCartBtn');

    const toggleCart = () => {
        const isOpen = cartSidebar.classList.toggle('open');
        sidebarOverlay.classList.toggle('open', isOpen);
        cartSidebar.setAttribute('aria-hidden', !isOpen);
        renderCartItems();
    };

    if (cartToggleBtn) cartToggleBtn.addEventListener('click', toggleCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', toggleCart);
    
    const closeAllModals = () => {
        if (cartSidebar) {
            cartSidebar.classList.remove('open');
            cartSidebar.setAttribute('aria-hidden', 'true');
        }
        const wishlistModal = document.getElementById('wishlistModal');
        if (wishlistModal) wishlistModal.classList.remove('open');
        const productModal = document.getElementById('productModal');
        if (productModal) productModal.classList.remove('open');
        const infoModal = document.getElementById('infoModal');
        if (infoModal) infoModal.classList.remove('open');
        if (sidebarOverlay) sidebarOverlay.classList.remove('open');
    };

    if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeAllModals);

    // Избранное модалка
    const wishlistToggleBtn = document.getElementById('wishlistToggleBtn');
    const wishlistModal = document.getElementById('wishlistModal');
    const closeWishlistModal = document.getElementById('closeWishlistModal');

    if (wishlistToggleBtn) {
        wishlistToggleBtn.addEventListener('click', () => {
            renderWishlistModal();
            if (wishlistModal) wishlistModal.classList.add('open');
            if (sidebarOverlay) sidebarOverlay.classList.add('open');
        });
    }
    if (closeWishlistModal) {
        closeWishlistModal.addEventListener('click', () => {
            if (wishlistModal) wishlistModal.classList.remove('open');
            if (sidebarOverlay) sidebarOverlay.classList.remove('open');
        });
    }

    // Закрытие модалки товара
    const closeProductModal = document.getElementById('closeProductModal');
    const productModal = document.getElementById('productModal');
    if (closeProductModal) {
        closeProductModal.addEventListener('click', () => {
            if (productModal) productModal.classList.remove('open');
            if (sidebarOverlay) sidebarOverlay.classList.remove('open');
        });
    }

    // Инфо модалка для футера
    const infoModal = document.getElementById('infoModal');
    const closeInfoModal = document.getElementById('closeInfoModal');
    const infoModalTitle = document.getElementById('infoModalTitle');
    const infoModalBody = document.getElementById('infoModalBody');

    if (closeInfoModal && infoModal) {
        closeInfoModal.addEventListener('click', () => {
            infoModal.classList.remove('open');
            if (sidebarOverlay) sidebarOverlay.classList.remove('open');
        });
    }

    const openInfoModal = (title, htmlContent) => {
        if (infoModalTitle) infoModalTitle.textContent = title;
        if (infoModalBody) infoModalBody.innerHTML = htmlContent;
        if (infoModal) infoModal.classList.add('open');
        if (sidebarOverlay) sidebarOverlay.classList.add('open');
    };

    const faqLink = document.getElementById('faqLink');
    if (faqLink) {
        faqLink.addEventListener('click', () => {
            openInfoModal('Частые вопросы', `
                <h4 style="margin-bottom: 8px; color: var(--primary)">Как получить ключ после оплаты?</h4>
                <p style="margin-bottom: 16px; color: var(--text-muted)">Ключ активируется автоматически и отображается в вашем личном кабинете, а также дублируется на указанную электронную почту мгновенно.</p>
                <h4 style="margin-bottom: 8px; color: var(--primary)">Какие способы оплаты поддерживаются?</h4>
                <p style="color: var(--text-muted)">Мы поддерживаем банковские карты РФ, СБП (Систему быстрых платежей), электронные кошельки и криптовалюту без комиссии.</p>
            `);
        });
    }

    const guaranteeLink = document.getElementById('guaranteeLink');
    if (guaranteeLink) {
        guaranteeLink.addEventListener('click', () => {
            openInfoModal('Гарантии и возврат', `
                <h4 style="margin-bottom: 8px; color: var(--primary)">100% Гарантия подлинности</h4>
                <p style="margin-bottom: 16px; color: var(--text-muted)">Все ключи закупаются напрямую у официальных дистрибьюторов. Каждый ключ имеет уникальную цифровую подпись.</p>
                <h4 style="margin-bottom: 8px; color: var(--primary)">Условия возврата</h4>
                <p style="color: var(--text-muted)">Если ключ не был активирован и у вас возникли технические неполадки, служба поддержки произведет замену или возврат средств в течение 15 минут.</p>
            `);
        });
    }

    const supportLink = document.getElementById('supportLink');
    if (supportLink) {
        supportLink.addEventListener('click', () => {
            openInfoModal('Техподдержка 24/7', `
                <h4 style="margin-bottom: 8px; color: var(--primary)">Служба заботы о клиентах</h4>
                <p style="margin-bottom: 16px; color: var(--text-muted)">Наши специалисты на связи круглосуточно. Вы можете обратиться в чат на сайте или написать в наш официальный Telegram-бот.</p>
                <p style="color: var(--accent); font-weight: 600;">Email для связи: support@nexora-games.ru</p>
            `);
        });
    }

    const partnerLink = document.getElementById('partnerLink');
    if (partnerLink) {
        partnerLink.addEventListener('click', () => {
            openInfoModal('Партнерская программа', `
                <h4 style="margin-bottom: 8px; color: var(--primary)">Зарабатывайте с NEXORA</h4>
                <p style="margin-bottom: 16px; color: var(--text-muted)">Стримеры, блогеры и владельцы игровых сообществ могут получать до 25% от каждой покупки по их реферальной ссылке.</p>
                <p style="color: var(--text-muted)">Для подключения партнерки напишите нам на partners@nexora-games.ru.</p>
            `);
        });
    }

    // Поиск и фильтрация
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortSelect = document.getElementById('sortSelect');

    const filterAndSortProducts = () => {
        let query = searchInput ? searchInput.value.toLowerCase() : '';
        let category = categoryFilter ? categoryFilter.value : 'all';
        let sort = sortSelect ? sortSelect.value : 'popular';

        let filtered = productsData.filter(item => {
            let matchesSearch = item.title.toLowerCase().includes(query);
            let matchesCategory = category === 'all' || item.category === category;
            return matchesSearch && matchesCategory;
        });

        if (sort === 'price-low') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sort === 'price-high') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (sort === 'rating') {
            filtered.sort((a, b) => b.rating - a.rating);
        }

        renderProducts(filtered);
    };

    if (searchInput) searchInput.addEventListener('input', filterAndSortProducts);
    if (categoryFilter) categoryFilter.addEventListener('change', filterAndSortProducts);
    if (sortSelect) sortSelect.addEventListener('change', filterAndSortProducts);

    // Клики по категориям плиткам
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            let cat = card.getAttribute('data-category');
            if (categoryFilter) {
                categoryFilter.value = cat;
                filterAndSortProducts();
                const catalogSection = document.getElementById('catalog');
                if (catalogSection) catalogSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Промокод
    const applyPromoBtn = document.getElementById('applyPromoBtn');
    if (applyPromoBtn) {
        applyPromoBtn.addEventListener('click', () => {
            const promoInput = document.getElementById('promoInput');
            const val = promoInput.value.trim().toUpperCase();
            if (val === 'NEXORA2025') {
                appliedDiscount = 0.15;
                currentPromoCode = val;
                showToast('Промокод NEXORA2025 успешно применен (-15%)!', 'success');
                updateCartSummary();
            } else {
                showToast('Неверный промокод', 'error');
            }
        });
    }

    // Оформление заказа
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast('Ваша корзина пуста!', 'error');
                return;
            }
            showToast('Заказ успешно оформлен! Ключи отправлены на ваш email.', 'success');
            cart = [];
            saveCart();
            updateBadges();
            renderCartItems();
            if (cartSidebar) {
                cartSidebar.classList.remove('open');
                cartSidebar.setAttribute('aria-hidden', 'true');
            }
            if (sidebarOverlay) sidebarOverlay.classList.remove('open');
        });
    }

    // Трейлер кнопка
    const watchTrailerBtn = document.getElementById('watchTrailerBtn');
    if (watchTrailerBtn) {
        watchTrailerBtn.addEventListener('click', () => {
            showToast('Запуск интерактивного трейлера NEXORA...', 'success');
        });
    }

    // Форма рассылки
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = document.getElementById('newsletterInput');
            if (input && input.value) {
                showToast('Вы успешно подписались на рассылку эксклюзивов!', 'success');
                input.value = '';
            }
        });
    }
}

// Добавление в корзину
function addToCart(id) {
    const product = productsData.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateBadges();
    showToast(`Игра «${product.title}» добавлена в корзину!`, 'success');
}

// Избранное переключение
function toggleWishlist(id, event) {
    if (event) event.stopPropagation();
    const index = wishlist.indexOf(id);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('Товар удален из избранного', 'success');
    } else {
        wishlist.push(id);
        showToast('Товар добавлен в избранное!', 'success');
    }
    localStorage.setItem('nexora_wishlist', JSON.stringify(wishlist));
    updateBadges();
    renderProducts(productsData);
    const wishlistModal = document.getElementById('wishlistModal');
    if (wishlistModal && wishlistModal.classList.contains('open')) {
        renderWishlistModal();
    }
}

// Обновление бэджей
function updateBadges() {
    const cartBadge = document.getElementById('cartBadge');
    const wishlistBadge = document.getElementById('wishlistBadge');

    const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartBadge) cartBadge.textContent = totalCartCount;
    if (wishlistBadge) wishlistBadge.textContent = wishlist.length;
}

// Сохранение корзины
function saveCart() {
    localStorage.setItem('nexora_cart', JSON.stringify(cart));
}

// Рендеринг товаров в корзине
function renderCartItems() {
    const container = document.getElementById('cartItemsContainer');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 40px;"><i class="fa-solid fa-cart-shopping" style="font-size: 36px; margin-bottom: 12px; opacity: 0.4;"></i><p>Корзина пуста</p></div>`;
        updateCartSummary();
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-info">
                <h5>${item.title}</h5>
                <span class="cart-item-price">${item.price.toLocaleString()} ₽</span>
                <div class="cart-item-controls">
                    <button type="button" onclick="changeQuantity(${item.id}, -1)" aria-label="Уменьшить количество">-</button>
                    <span>${item.quantity}</span>
                    <button type="button" onclick="changeQuantity(${item.id}, 1)" aria-label="Увеличить количество">+</button>
                </div>
            </div>
            <button type="button" class="remove-item-btn" onclick="removeFromCart(${item.id})" aria-label="Удалить товар"><i class="fa-solid fa-trash"></i></button>
        </div>
    `).join('');

    updateCartSummary();
}

// Изменение количества
function changeQuantity(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== id);
    }

    saveCart();
    updateBadges();
    renderCartItems();
}

// Удаление из корзины
function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    updateBadges();
    renderCartItems();
    showToast('Товар удален из корзины', 'success');
}

// Сумма корзины
function updateCartSummary() {
    const subtotalEl = document.getElementById('cartSubtotal');
    const totalEl = document.getElementById('cartTotal');
    const discountRow = document.getElementById('discountRow');
    const cartDiscount = document.getElementById('cartDiscount');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discountAmount = subtotal * appliedDiscount;
    const total = subtotal - discountAmount;

    if (subtotalEl) subtotalEl.textContent = subtotal.toLocaleString() + ' ₽';
    if (totalEl) totalEl.textContent = total.toLocaleString() + ' ₽';

    if (appliedDiscount > 0) {
        if (discountRow) discountRow.style.display = 'flex';
        if (cartDiscount) cartDiscount.textContent = '-' + discountAmount.toLocaleString() + ' ₽';
    } else {
        if (discountRow) discountRow.style.display = 'none';
    }
}

// Избранное модалка рендер
function renderWishlistModal() {
    const body = document.getElementById('wishlistModalBody');
    if (!body) return;

    if (wishlist.length === 0) {
        body.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 40px;"><p>В избранном пока ничего нет.</p></div>`;
        return;
    }

    const items = productsData.filter(p => wishlist.includes(p.id));
    body.innerHTML = items.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-info">
                <h5>${item.title}</h5>
                <span class="cart-item-price">${item.price.toLocaleString()} ₽</span>
            </div>
            <button class="add-to-cart-btn" onclick="addToCart(${item.id}); toggleWishlist(${item.id});">
                В корзину
            </button>
        </div>
    `).join('');
}

// Детальная модалка товара
function openProductModal(id) {
    const product = productsData.find(p => p.id === id);
    if (!product) return;

    const container = document.getElementById('productDetailContainer');
    if (!container) return;

    container.innerHTML = `
        <div class="product-detail-img">
            <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="product-detail-info">
            <span class="platform-tag" style="margin-bottom: 12px; display: inline-block;">${product.platform}</span>
            <h2>${product.title}</h2>
            <p>${product.description}</p>
            <div class="system-reqs">
                <strong>Системные требования:</strong><br>
                ${product.sysReqs}
            </div>
            <div class="price-box" style="margin-bottom: 20px;">
                <span class="current-price" style="font-size: 28px;">${product.price.toLocaleString()} ₽</span>
                <span class="old-price" style="font-size: 16px;">${product.oldPrice.toLocaleString()} ₽</span>
            </div>
            <button class="btn btn-primary btn-full" onclick="addToCart(${product.id}); document.getElementById('productModal').classList.remove('open'); document.getElementById('sidebarOverlay').classList.remove('open');">
                <i class="fa-solid fa-cart-plus"></i> Добавить в корзину
            </button>
        </div>
    `;

    const productModal = document.getElementById('productModal');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    if (productModal) productModal.classList.add('open');
    if (sidebarOverlay) sidebarOverlay.classList.add('open');
}

// Таймер распродажи
function initCountdown() {
    const countdownEl = document.getElementById('countdown');
    if (!countdownEl) return;

    let time = 14 * 3600 + 25 * 60 + 40;
    setInterval(() => {
        if (time > 0) time--;
        let h = Math.floor(time / 3600);
        let m = Math.floor((time % 3600) / 60);
        let s = time % 60;
        countdownEl.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    }, 1000);
}

// Тост уведомления
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'}"></i> ${message}`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}