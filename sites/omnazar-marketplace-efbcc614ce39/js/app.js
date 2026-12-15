document.addEventListener('DOMContentLoaded', () => {
    // База данных объявлений
    let products = [
        {
            id: 1,
            title: "Apple iPhone 15 Pro Max 256GB (Natural Titanium)",
            price: 119990,
            category: "electronics",
            sellerType: "private",
            location: "Москва, Арбат",
            date: "Сегодня, 14:20",
            description: "Телефон в идеальном состоянии, носился исключительно в чехле и с защитным стеклом с первого дня. Полный комплект: коробка, провод, чек. Аккумулятор 98%.",
            image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 2,
            title: "BMW 5 серии G30, 2021, 2.0 AT, дизель",
            price: 3850000,
            category: "auto",
            sellerType: "company",
            location: "Москва, ЮАО",
            date: "Сегодня, 12:05",
            description: "Официальный дилер предлагает автомобиль с пробегом. Пройдено полное ТО, родной окрас, отличное техническое состояние.",
            image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 3,
            title: "Светлая 2-комнатная квартира 54 м² с ремонтом",
            price: 14200000,
            category: "realty",
            sellerType: "private",
            location: "Санкт-Петербург, Петроградская",
            date: "Вчера, 18:40",
            description: "Просторная евро-двушка в тихом центре. Дизайнерский ремонт, встроенная мебель и техника остаются новому владельцу.",
            image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 4,
            title: "Профессиональная разработка сайтов и Web Apps",
            price: 25000,
            category: "services",
            sellerType: "company",
            location: "Онлайн / Удаленно",
            date: "Сегодня, 09:15",
            description: "Разработаем лендинг, интернет-магазин или веб-приложение под ключ. Опыт более 7 лет, официальный договор и гарантия.",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 5,
            title: "Sony PlayStation 5 с двумя геймпадами + 3 игры",
            price: 47990,
            category: "hobby",
            sellerType: "private",
            location: "Екатеринбург, Центр",
            date: "Сегодня, 11:30",
            description: "Консоль с дисководом, ревизия CFI-1216A. Не шумит, не греется, в комплекте два оригинальных геймпада DualSense и хиты на дисках.",
            image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 6,
            title: "Диван модульный прямой, новый в упаковке",
            price: 34990,
            category: "home",
            sellerType: "company",
            location: "Казань, Вахитовский",
            date: "Вчера, 15:10",
            description: "Современный угловой диван с механизмом еврокнижка. Износостойкая обивка, независимый пружинный блок. Доставка за 1 день.",
            image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 7,
            title: "MacBook Pro 16 M2 Max / 32GB / 1TB SSD",
            price: 225000,
            category: "electronics",
            sellerType: "private",
            location: "Москва, Пресненская наб.",
            date: "Сегодня, 13:00",
            description: "Ноутбук в состоянии нового. Циклов перезарядки всего 24. РСТ, любые проверки на месте.",
            image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 8,
            title: "Электровелосипед Kugoo V3 Pro мощный",
            price: 49900,
            category: "hobby",
            sellerType: "company",
            location: "Новосибирск, Ленинский",
            date: "Сегодня, 10:45",
            description: "Отличный транспорт для города и курьерской доставки. Запас хода до 50 км на одном заряде, максимальная скорость до 45 км/ч.",
            image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80"
        }
    ];

    let favorites = JSON.parse(localStorage.getItem('omnazar_favs')) || [];
    let cart = JSON.parse(localStorage.getItem('omnazar_cart')) || [];

    // Элементы DOM
    const productsGrid = document.getElementById('productsGrid');
    const searchInput = document.getElementById('searchInput');
    const categorySelect = document.getElementById('categorySelect');
    const searchBtn = document.getElementById('searchBtn');
    const sortSelect = document.getElementById('sortSelect');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    // Модальные окна
    const adModal = document.getElementById('adModal');
    const createAdBtn = document.getElementById('createAdBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const createAdForm = document.getElementById('createAdForm');

    const cityModal = document.getElementById('cityModal');
    const citySelectorBtn = document.getElementById('citySelectorBtn');
    const closeCityModal = document.getElementById('closeCityModal');
    const currentCitySpan = document.getElementById('currentCity');

    const cartModal = document.getElementById('cartModal');
    const cartBtn = document.getElementById('cartBtn');
    const closeCartModal = document.getElementById('closeCartModal');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const cartCount = document.getElementById('cartCount');
    const favoritesCount = document.getElementById('favoritesCount');

    // Модалка деталей товара
    const productModal = document.getElementById('productModal');
    const closeProductModal = document.getElementById('closeProductModal');
    const modalProductTitle = document.getElementById('modalProductTitle');
    const modalProductImg = document.getElementById('modalProductImg');
    const modalProductPrice = document.getElementById('modalProductPrice');
    const modalProductDesc = document.getElementById('modalProductDesc');
    const modalProductLocation = document.getElementById('modalProductLocation');
    const modalProductDate = document.getElementById('modalProductDate');
    const modalAddToCartBtn = document.getElementById('modalAddToCartBtn');
    const modalToggleFavBtn = document.getElementById('modalToggleFavBtn');

    let currentActiveProductId = null;

    const toastNotification = document.getElementById('toastNotification');
    const toastMessage = document.getElementById('toastMessage');

    // Функция отображения тоста
    function showToast(msg) {
        toastMessage.textContent = msg;
        toastNotification.classList.add('active');
        setTimeout(() => {
            toastNotification.classList.remove('active');
        }, 3000);
    }

    // Рендер товаров
    function renderProducts(itemsToRender) {
        productsGrid.innerHTML = '';
        if (itemsToRender.length === 0) {
            productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--muted);">Объявлений не найдено. Попробуйте изменить параметры поиска.</p>';
            return;
        }

        itemsToRender.forEach((prod, index) => {
            const isFav = favorites.includes(prod.id);
            const card = document.createElement('div');
            card.className = 'product-card';
            card.setAttribute('data-id', prod.id);
            card.style.animationDelay = `${index * 0.05}s`;
            
            card.innerHTML = `
                <div class="product-img-wrap">
                    <img src="${prod.image}" alt="${prod.title}" loading="lazy">
                    <button class="fav-btn ${isFav ? 'active' : ''}" data-id="${prod.id}" title="В избранное" aria-label="В избранное">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                    </button>
                </div>
                <div class="product-info">
                    <div class="product-price">${prod.price.toLocaleString('ru-RU')} ₽</div>
                    <div class="product-title">${prod.title}</div>
                    <div class="product-meta">
                        <span>${prod.location}</span>
                        <span>${prod.date}</span>
                    </div>
                    <div class="product-actions">
                        <button class="btn-buy-now" data-id="${prod.id}">Купить с доставкой</button>
                    </div>
                </div>
            `;
            productsGrid.appendChild(card);
        });

        // Анимация появления с помощью GSAP
        if (window.gsap && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
            gsap.from('.product-card', {
                opacity: 0,
                y: 30,
                duration: 0.4,
                stagger: 0.05,
                ease: 'power2.out'
            });
        }

        attachCardEvents();
    }

    // Обработчики кликов на карточках (избранное, покупка, открытие деталей)
    function attachCardEvents() {
        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('click', (e) => {
                // Если кликнули на кнопку избранного или кнопку купить - не открываем модалку деталей
                if (e.target.closest('.fav-btn') || e.target.closest('.btn-buy-now')) return;
                const id = parseInt(card.getAttribute('data-id'));
                openProductModal(id);
            });
        });

        document.querySelectorAll('.fav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.getAttribute('data-id'));
                toggleFavorite(id);
            });
        });

        document.querySelectorAll('.btn-buy-now').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.getAttribute('data-id'));
                addToCart(id);
            });
        });
    }

    function toggleFavorite(id) {
        const favBtnElements = document.querySelectorAll(`.fav-btn[data-id="${id}"]`);
        if (favorites.includes(id)) {
            favorites = favorites.filter(favId => favId !== id);
            showToast('Удалено из избранного');
        } else {
            favorites.push(id);
            showToast('Добавлено в избранное');
        }
        localStorage.setItem('omnazar_favs', JSON.stringify(favorites));
        favoritesCount.textContent = favorites.length;

        // Обновляем состояние всех кнопок избранного для этого id
        favBtnElements.forEach(btn => {
            if (favorites.includes(id)) {
                btn.classList.add('active');
                btn.querySelector('svg').setAttribute('fill', 'currentColor');
            } else {
                btn.classList.remove('active');
                btn.querySelector('svg').setAttribute('fill', 'none');
            }
        });

        if (currentActiveProductId === id) {
            updateModalFavButtonState();
        }
    }

    function addToCart(id) {
        const prod = products.find(p => p.id === id);
        if (prod) {
            cart.push(prod);
            localStorage.setItem('omnazar_cart', JSON.stringify(cart));
            cartCount.textContent = cart.length;
            showToast(`Товар «${prod.title.substring(0, 20)}...» добавлен в корзину`);
        }
    }

    function openProductModal(id) {
        const prod = products.find(p => p.id === id);
        if (!prod) return;
        currentActiveProductId = id;

        modalProductTitle.textContent = prod.title;
        modalProductImg.src = prod.image;
        modalProductImg.alt = prod.title;
        modalProductPrice.textContent = prod.price.toLocaleString('ru-RU') + ' ₽';
        modalProductDesc.textContent = prod.description || 'Описание отсутствует.';
        modalProductLocation.textContent = prod.location;
        modalProductDate.textContent = prod.date;

        updateModalFavButtonState();
        productModal.classList.add('active');
    }

    function updateModalFavButtonState() {
        const isFav = favorites.includes(currentActiveProductId);
        if (isFav) {
            modalToggleFavBtn.textContent = 'В избранном';
            modalToggleFavBtn.style.background = 'var(--surface-alt)';
            modalToggleFavBtn.style.color = 'var(--accent)';
        } else {
            modalToggleFavBtn.textContent = 'В избранное';
            modalToggleFavBtn.style.background = 'var(--surface)';
            modalToggleFavBtn.style.color = 'var(--primary)';
        }
    }

    closeProductModal.addEventListener('click', () => productModal.classList.remove('active'));
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) productModal.classList.remove('active');
    });

    modalAddToCartBtn.addEventListener('click', () => {
        if (currentActiveProductId) {
            addToCart(currentActiveProductId);
            productModal.classList.remove('active');
        }
    });

    modalToggleFavBtn.addEventListener('click', () => {
        if (currentActiveProductId) {
            toggleFavorite(currentActiveProductId);
        }
    });

    // Фильтрация и поиск
    function filterAndSortProducts() {
        let query = searchInput.value.toLowerCase().trim();
        let selectedCat = categorySelect.value;
        let activeTabBtn = document.querySelector('.tab-btn.active');
        let sellerFilter = activeTabBtn ? activeTabBtn.getAttribute('data-filter') : 'all';
        let sortVal = sortSelect.value;

        let result = products.filter(p => {
            let matchesQuery = p.title.toLowerCase().includes(query) || (p.description && p.description.toLowerCase().includes(query));
            let matchesCat = selectedCat === 'all' || p.category === selectedCat;
            let matchesSeller = sellerFilter === 'all' || p.sellerType === sellerFilter;
            return matchesQuery && matchesCat && matchesSeller;
        });

        if (sortVal === 'price-asc') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortVal === 'price-desc') {
            result.sort((a, b) => b.price - a.price);
        }

        renderProducts(result);
    }

    searchBtn.addEventListener('click', filterAndSortProducts);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') filterAndSortProducts();
    });
    categorySelect.addEventListener('change', filterAndSortProducts);
    sortSelect.addEventListener('change', filterAndSortProducts);

    // Табы продавцов (Все / Частные лица / Магазины)
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterAndSortProducts();
        });
    });

    // Быстрые тэги
    document.querySelectorAll('.tag-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            searchInput.value = chip.getAttribute('data-tag');
            filterAndSortProducts();
        });
    });

    // Категории карточки
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            let cat = card.getAttribute('data-category');
            categorySelect.value = cat;
            filterAndSortProducts();
            document.getElementById('feed').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Модалка создания объявления
    createAdBtn.addEventListener('click', () => adModal.classList.add('active'));
    closeModalBtn.addEventListener('click', () => adModal.classList.remove('active'));
    adModal.addEventListener('click', (e) => {
        if (e.target === adModal) adModal.classList.remove('active');
    });

    createAdForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newProd = {
            id: Date.now(),
            title: document.getElementById('adTitle').value,
            price: parseInt(document.getElementById('adPrice').value),
            category: document.getElementById('adCategory').value,
            sellerType: "private",
            location: document.getElementById('adLocation').value,
            date: "Только что",
            description: document.getElementById('adDescription').value,
            image: document.getElementById('adImage').value || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
        };
        products.unshift(newProd);
        adModal.classList.remove('active');
        createAdForm.reset();
        filterAndSortProducts();
        showToast('Объявление успешно опубликовано!');
    });

    // Модалка выбора города
    citySelectorBtn.addEventListener('click', () => cityModal.classList.add('active'));
    closeCityModal.addEventListener('click', () => cityModal.classList.remove('active'));
    cityModal.addEventListener('click', (e) => {
        if (e.target === cityModal) cityModal.classList.remove('active');
    });

    document.querySelectorAll('.city-option').forEach(btn => {
        btn.addEventListener('click', () => {
            currentCitySpan.textContent = btn.getAttribute('data-city');
            cityModal.classList.remove('active');
            showToast(`Город изменен на: ${btn.getAttribute('data-city')}`);
        });
    });

    // Модалка корзины
    cartBtn.addEventListener('click', () => {
        renderCartItems();
        cartModal.classList.add('active');
    });
    closeCartModal.addEventListener('click', () => cartModal.classList.remove('active'));
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.classList.remove('active');
    });

    function renderCartItems() {
        cartItemsList.innerHTML = '';
        if (cart.length === 0) {
            cartItemsList.innerHTML = '<p style="text-align: center; color: var(--muted); padding: 20px;">Корзина пуста</p>';
            cartTotalPrice.textContent = '0 ₽';
            return;
        }
        let total = 0;
        cart.forEach((item, index) => {
            total += item.price;
            const row = document.createElement('div');
            row.className = 'cart-item-row';
            row.innerHTML = `
                <div>
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${item.price.toLocaleString('ru-RU')} ₽</div>
                </div>
                <button class="close-modal" style="font-size: 20px;" data-index="${index}" aria-label="Удалить товар">&times;</button>
            `;
            cartItemsList.appendChild(row);
        });

        cartTotalPrice.textContent = total.toLocaleString('ru-RU') + ' ₽';

        cartItemsList.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', () => {
                let idx = parseInt(btn.getAttribute('data-index'));
                cart.splice(idx, 1);
                localStorage.setItem('omnazar_cart', JSON.stringify(cart));
                cartCount.textContent = cart.length;
                renderCartItems();
            });
        });
    }

    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Корзина пуста');
            return;
        }
        showToast('Заказ по безопасной сделке успешно оформлен!');
        cart = [];
        localStorage.setItem('omnazar_cart', JSON.stringify(cart));
        cartCount.textContent = 0;
        cartModal.classList.remove('active');
    });

    // Кнопки обратной связи бизнес секции
    document.getElementById('openShopBtn').addEventListener('click', () => showToast('Функция создания магазина доступна в PRO аккаунте'));
    document.getElementById('boostAdsBtn').addEventListener('click', () => showToast('Тарифы продвижения загружены в личном кабинете'));
    document.getElementById('learnMoreDelivery').addEventListener('click', () => showToast('Правила безопасной доставки ОмНазар открыты в справке'));
    loadMoreBtn.addEventListener('click', () => showToast('Все текущие актуальные объявления уже загружены'));

    // Инициализация Счетчиков
    cartCount.textContent = cart.length;
    favoritesCount.textContent = favorites.length;

    // Первичный рендер
    renderProducts(products);

    // GSAP Hero анимация
    if (window.gsap && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        gsap.from('.hero-content > *', {
            opacity: 0,
            y: 40,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out'
        });
    }
});
