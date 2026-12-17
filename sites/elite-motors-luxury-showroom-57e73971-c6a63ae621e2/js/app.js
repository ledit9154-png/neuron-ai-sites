/* База данных автомобилей ELITE MOTORS */
const carsData = [
    {
        id: 1,
        brand: "Lamborghini",
        model: "Urus Performante",
        year: 2023,
        mileage: "1 500 км",
        power: "666 л.с.",
        engine: "4.0 л V8 битурбо",
        transmission: "АКПП 8",
        drive: "Полный",
        price: 36500000,
        priceFormatted: "36 500 000 ₽",
        badge: "В наличии",
        image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
        ],
        description: "Экстремальный кроссовер Lamborghini Urus Performante в уникальном матовом цвете. Карбоновый капот, титановая выхлопная система Akrapovič, спортивная подвеска и максимальная комплектация."
    },
    {
        id: 2,
        brand: "Rolls-Royce",
        model: "Phantom Extended",
        year: 2023,
        mileage: "450 км",
        power: "571 л.с.",
        engine: "6.75 л V12",
        transmission: "АКПП 8",
        drive: "Задний",
        price: 78000000,
        priceFormatted: "78 000 000 ₽",
        badge: "Эксклюзив",
        image: "https://images.unsplash.com/photo-1631295868223-632ab5b4a170?auto=format&fit=crop&w=1000&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1631295868223-632ab5b4a170?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
        ],
        description: "Версия с удлиненной колесной базой. Отделка кожей Grace White, потолок «Звездное небо» с падающими звездами, панорамная крыша и столики для пассажиров заднего ряда."
    },
    {
        id: 3,
        brand: "Porsche",
        model: "911 Turbo S",
        year: 2024,
        mileage: "0 км",
        power: "650 л.с.",
        engine: "3.8 л оппозитный",
        transmission: "PDK 8",
        drive: "Полный",
        price: 32900000,
        priceFormatted: "32 900 000 ₽",
        badge: "Новый",
        image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1000&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80"
        ],
        description: "Легендарный немецкий суперкар. Разгон до 100 км/ч за 2.7 секунды. Керамические тормоза PCCB, спортивный пакет Sport Chrono, аудиосистема Burmester."
    },
    {
        id: 4,
        brand: "Mercedes-Benz",
        model: "AMG G 63 (Гелендваген)",
        year: 2023,
        mileage: "2 100 км",
        power: "585 л.с.",
        engine: "4.0 л V8 битурбо",
        transmission: "АКПП 9",
        drive: "Полный",
        price: 29500000,
        priceFormatted: "29 500 000 ₽",
        badge: "В наличии",
        image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&w=1000&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80"
        ],
        description: "Внедорожник в эксклюзивном матовом цвете Night Black. Салон Designo Red, карбоновые вставки, выхлоп AMG Performance."
    },
    {
        id: 5,
        brand: "Ferrari",
        model: "F8 Tributo",
        year: 2022,
        mileage: "3 400 км",
        power: "720 л.с.",
        engine: "3.9 л V8 битурбо",
        transmission: "РКПП 7",
        drive: "Задний",
        price: 38900000,
        priceFormatted: "38 900 000 ₽",
        badge: "Редкий",
        image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1000&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1000&q=80"
        ],
        description: "Среднемоторный итальянский суперкар в классическом цвете Rosso Corsa. Идеальное коллекционное состояние."
    },
    {
        id: 6,
        brand: "Bentley",
        model: "Continental GT Speed",
        year: 2023,
        mileage: "900 км",
        power: "659 л.с.",
        engine: "6.0 л W12",
        transmission: "АКПП 8",
        drive: "Полный",
        price: 34500000,
        priceFormatted: "34 500 000 ₽",
        badge: "В наличии",
        image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1000&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1000&q=80"
        ],
        description: "Роскошное британское купе повышенной динамики. Салон из кожи цвета Cognac с ромбовидной прострочкой."
    },
    {
        id: 7,
        brand: "BMW",
        model: "M8 Competition Coupe",
        year: 2023,
        mileage: "1 200 км",
        power: "625 л.с.",
        engine: "4.4 л V8 битурбо",
        transmission: "АКПП 8",
        drive: "Полный",
        price: 21500000,
        priceFormatted: "21 500 000 ₽",
        badge: "В наличии",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80"
        ],
        description: "Флагманское купе баварского концерна. Карбоновая крыша, лазерные фары, аудиосистема Bowers & Wilkins Diamond."
    },
    {
        id: 8,
        brand: "Audi",
        model: "RS Q8 Performance",
        year: 2023,
        mileage: "2 800 км",
        power: "600 л.с.",
        engine: "4.0 л V8 битурбо",
        transmission: "АКПП 8",
        drive: "Полный",
        price: 19800000,
        priceFormatted: "19 800 000 ₽",
        badge: "В наличии",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80"
        ],
        description: "Спортивный кроссовер в цвете Nardo Gray. Пневмоподвеска, подруливающая задняя ось, панорамная крыша."
    }
];

// Состояние приложения
let state = {
    brand: "all",
    search: "",
    maxPrice: "all",
    year: "all",
    sort: "default",
    wishlist: JSON.parse(localStorage.getItem("elite_wishlist")) || []
};

document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initCatalog();
    initFAQ();
    initModals();
    initForms();
    initCreditCalc();
    initAnimations();
    updateWishlistBadge();
});

/* Анимации и появление при прокрутке */
function initAnimations() {
    // Анимация чисел в статистике
    const statNums = document.querySelectorAll(".stat-num");
    statNums.forEach(el => {
        const target = parseInt(el.getAttribute("data-count"), 10);
        const suffix = el.getAttribute("data-suffix") || "";
        let current = 0;
        const duration = 1500;
        const stepTime = 20;
        const steps = duration / stepTime;
        const increment = target / steps;

        const updateCounter = () => {
            current += increment;
            if (current >= target) {
                el.textContent = target + suffix;
            } else {
                el.textContent = Math.floor(current) + suffix;
                setTimeout(updateCounter, stepTime);
            }
        };
        
        // Запуск по Intersection Observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(el);
    });

    // Плавное появление секций при скролле
    const sections = document.querySelectorAll(".section");
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(sec => sectionObserver.observe(sec));
}

/* Мобильное меню и навигация */
function initNavigation() {
    const burger = document.getElementById("burger-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const closeMenu = document.getElementById("close-mobile-menu");

    if (burger && mobileMenu) {
        burger.addEventListener("click", () => mobileMenu.classList.add("open"));
        closeMenu.addEventListener("click", () => mobileMenu.classList.remove("open"));

        document.querySelectorAll(".mobile-nav__link").forEach(link => {
            link.addEventListener("click", () => mobileMenu.classList.remove("open"));
        });
    }

    // Анимация хэдера при скролле
    window.addEventListener("scroll", () => {
        const header = document.getElementById("header");
        if (window.scrollY > 50) {
            header.style.background = "rgba(10, 10, 12, 0.95)";
            header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.5)";
        } else {
            header.style.background = "rgba(10, 10, 12, 0.85)";
            header.style.boxShadow = "none";
        }
    });
}

/* Каталог и фильтры */
function initCatalog() {
    const grid = document.getElementById("cars-grid");
    const searchInput = document.getElementById("search-input");
    const brandButtons = document.querySelectorAll(".brand-pill");
    const filterPrice = document.getElementById("filter-price");
    const filterYear = document.getElementById("filter-year");
    const sortSelect = document.getElementById("sort-select");
    const resetBtn = document.getElementById("reset-filters");
    const resetEmptyBtn = document.getElementById("reset-empty");
    const emptyState = document.getElementById("empty-state");

    renderCars();

    // Поиск
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            state.search = e.target.value.toLowerCase().trim();
            renderCars();
        });
    }

    // Бренды
    brandButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            brandButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            state.brand = btn.dataset.brand;
            renderCars();
        });
    });

    // Цена
    if (filterPrice) {
        filterPrice.addEventListener("change", (e) => {
            state.maxPrice = e.target.value;
            renderCars();
        });
    }

    // Год
    if (filterYear) {
        filterYear.addEventListener("change", (e) => {
            state.year = e.target.value;
            renderCars();
        });
    }

    // Сортировка
    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            state.sort = e.target.value;
            renderCars();
        });
    }

    // Сброс фильтров
    const resetAll = () => {
        state.brand = "all";
        state.search = "";
        state.maxPrice = "all";
        state.year = "all";
        state.sort = "default";
        if (searchInput) searchInput.value = "";
        if (filterPrice) filterPrice.value = "all";
        if (filterYear) filterYear.value = "all";
        if (sortSelect) sortSelect.value = "default";
        brandButtons.forEach(b => b.classList.remove("active"));
        document.querySelector('.brand-pill[data-brand="all"]').classList.add("active");
        renderCars();
    };

    if (resetBtn) resetBtn.addEventListener("click", resetAll);
    if (resetEmptyBtn) resetEmptyBtn.addEventListener("click", resetAll);
}

function renderCars() {
    const grid = document.getElementById("cars-grid");
    const emptyState = document.getElementById("empty-state");
    if (!grid) return;

    let filtered = carsData.filter(car => {
        // Бренд
        if (state.brand !== "all" && car.brand.toLowerCase() !== state.brand.toLowerCase()) {
            return false;
        }
        // Поиск
        if (state.search) {
            const query = state.search;
            const matchBrand = car.brand.toLowerCase().includes(query);
            const matchModel = car.model.toLowerCase().includes(query);
            if (!matchBrand && !matchModel) return false;
        }
        // Цена
        if (state.maxPrice !== "all" && car.price > parseInt(state.maxPrice)) {
            return false;
        }
        // Год
        if (state.year !== "all") {
            if (state.year === "2023" && car.year < 2023) return false;
            if (state.year === "2022" && car.year >= 2023) return false;
        }
        return true;
    });

    // Сортировка
    if (state.sort === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (state.sort === "year-desc") {
        filtered.sort((a, b) => b.year - a.year);
    }

    if (filtered.length === 0) {
        grid.style.display = "none";
        if (emptyState) emptyState.style.display = "block";
        return;
    }

    grid.style.display = "grid";
    if (emptyState) emptyState.style.display = "none";

    grid.innerHTML = filtered.map(car => {
        const isWishlisted = state.wishlist.includes(car.id);
        return `
            <div class="car-card" data-id="${car.id}">
                <div class="car-img-wrap">
                    <img src="${car.image}" alt="${car.brand} ${car.model}" loading="lazy">
                    <span class="car-badge">${car.badge}</span>
                    <button class="wishlist-btn-card ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${car.id}, event)" aria-label="В избранное">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                    </button>
                </div>
                <div class="car-content">
                    <h3 class="car-title">${car.brand} ${car.model}</h3>
                    <div class="car-specs">
                        <div class="spec-item">Год <strong>${car.year}</strong></div>
                        <div class="spec-item">Пробег <strong>${car.mileage}</strong></div>
                        <div class="spec-item">Мощность <strong>${car.power}</strong></div>
                        <div class="spec-item">КПП <strong>${car.transmission}</strong></div>
                    </div>
                    <div class="car-footer">
                        <span class="car-price">${car.priceFormatted}</span>
                        <button class="btn btn--outline" onclick="openCarModal(${car.id})">Подробнее</button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

/* Избранное */
window.toggleWishlist = function(carId, event) {
    if (event) event.stopPropagation();
    const index = state.wishlist.indexOf(carId);
    if (index > -1) {
        state.wishlist.splice(index, 1);
        showToast("Автомобиль удален из избранного");
    } else {
        state.wishlist.push(carId);
        showToast("Автомобиль добавлен в избранное");
    }
    localStorage.setItem("elite_wishlist", JSON.stringify(state.wishlist));
    updateWishlistBadge();
    renderCars();
};

function updateWishlistBadge() {
    const badge = document.getElementById("wishlist-badge");
    if (badge) {
        badge.textContent = state.wishlist.length;
    }
}

/* Модальное окно деталей автомобиля */
window.openCarModal = function(carId) {
    const car = carsData.find(c => c.id === carId);
    if (!car) return;

    const modal = document.getElementById("car-modal");
    const body = document.getElementById("car-modal-body");

    body.innerHTML = `
        <div class="car-details-grid">
            <div class="car-gallery">
                <img src="${car.image}" id="main-gallery-img" alt="${car.brand} ${car.model}">
                <div class="gallery-thumbs">
                    ${car.gallery.map((img, idx) => `<img src="${img}" class="${idx === 0 ? 'active' : ''}" onclick="changeGalleryImage('${img}', this)" alt="thumb">`).join("")}
                </div>
            </div>
            <div class="car-details-info">
                <span class="section-subtitle">${car.badge}</span>
                <h2>${car.brand} ${car.model}</h2>
                <div class="car-details-price">${car.priceFormatted}</div>
                <div class="car-specs-full">
                    <div class="spec-item">Год выпуска: <strong>${car.year}</strong></div>
                    <div class="spec-item">Пробег: <strong>${car.mileage}</strong></div>
                    <div class="spec-item">Мощность: <strong>${car.power}</strong></div>
                    <div class="spec-item">Двигатель: <strong>${car.engine}</strong></div>
                    <div class="spec-item">Трансмиссия: <strong>${car.transmission}</strong></div>
                    <div class="spec-item">Привод: <strong>${car.drive}</strong></div>
                </div>
                <p class="car-desc">${car.description}</p>
                <div style="display: flex; gap: 15px;">
                    <button class="btn btn--primary" onclick="openCallbackWithCar('${car.brand} ${car.model}')">Забронировать авто</button>
                    <button class="btn btn--outline" onclick="toggleWishlist(${car.id}); closeModal('car-modal');">В избранное</button>
                </div>
            </div>
        </div>
    `;

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
};

window.changeGalleryImage = function(src, el) {
    document.getElementById("main-gallery-img").src = src;
    document.querySelectorAll(".gallery-thumbs img").forEach(i => i.classList.remove("active"));
    el.classList.add("active");
};

window.openCallbackWithCar = function(carName) {
    closeModal("car-modal");
    const modal = document.getElementById("callback-modal");
    const input = document.getElementById("modal-car-input");
    if (input) input.value = carName;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
};

/* Модальные окна общие */
function initModals() {
    document.querySelectorAll("[data-modal]").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const modalId = btn.dataset.modal;
            const carName = btn.dataset.car;
            if (carName) {
                const input = document.getElementById("modal-car-input");
                if (input) input.value = carName;
            }
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.add("open");
                document.body.style.overflow = "hidden";
            }
        });
    });

    // Кнопка избранного в хэдере
    const wishlistBtn = document.getElementById("wishlist-toggle-btn");
    if (wishlistBtn) {
        wishlistBtn.addEventListener("click", () => {
            renderWishlistModal();
            const modal = document.getElementById("wishlist-modal");
            if (modal) {
                modal.classList.add("open");
                document.body.style.overflow = "hidden";
            }
        });
    }

    document.querySelectorAll("[data-close-modal], .modal__overlay").forEach(el => {
        el.addEventListener("click", () => {
            document.querySelectorAll(".modal").forEach(m => m.classList.remove("open"));
            document.body.style.overflow = "auto";
        });
    });
}

window.closeModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove("open");
        document.body.style.overflow = "auto";
    }
};

function renderWishlistModal() {
    const container = document.getElementById("wishlist-items-container");
    if (!container) return;

    if (state.wishlist.length === 0) {
        container.innerHTML = `<p style="color: var(--text-muted); text-align: center; padding: 30px;">Ваш список избранного пуст.</p>`;
        return;
    }

    const items = carsData.filter(c => state.wishlist.includes(c.id));
    container.innerHTML = items.map(car => `
        <div class="wishlist-item">
            <img src="${car.image}" alt="${car.model}">
            <div class="wishlist-item-info">
                <div class="wishlist-item-title">${car.brand} ${car.model}</div>
                <div class="wishlist-item-price">${car.priceFormatted}</div>
            </div>
            <button class="wishlist-remove" onclick="toggleWishlist(${car.id}); renderWishlistModal();">&times;</button>
        </div>
    `).join("");
}

/* Формы и валидация */
function initForms() {
    const callbackForm = document.getElementById("callback-form");
    if (callbackForm) {
        callbackForm.addEventListener("submit", (e) => {
            e.preventDefault();
            callbackForm.style.display = "none";
            document.getElementById("form-success").style.display = "block";
            showToast("Заявка успешно отправлена!");
        });
    }

    const tradeinForm = document.getElementById("tradein-form");
    if (tradeinForm) {
        tradeinForm.addEventListener("submit", (e) => {
            e.preventDefault();
            showToast("Заявка на Trade-in принята! Эксперт свяжется с вами.");
            tradeinForm.reset();
        });
    }

    const creditForm = document.getElementById("credit-form");
    if (creditForm) {
        creditForm.addEventListener("submit", (e) => {
            e.preventDefault();
            showToast("Заявка на кредит отправлена в банки-партнеры.");
            creditForm.reset();
        });
    }
}

/* Кредитный калькулятор */
function initCreditCalc() {
    const range = document.getElementById("credit-sum");
    const valLabel = document.getElementById("sum-val");
    if (range && valLabel) {
        range.addEventListener("input", (e) => {
            const millions = (e.target.value / 1000000).toFixed(1);
            valLabel.textContent = millions + " млн ₽";
        });
    }
}

/* FAQ Аккордеон */
function initFAQ() {
    document.querySelectorAll(".faq-question").forEach(btn => {
        btn.addEventListener("click", () => {
            const item = btn.parentElement;
            const isActive = item.classList.contains("active");
            document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("active"));
            if (!isActive) {
                item.classList.add(
                    "active"
                );
            }
        });
    });
}

/* Уведомления */
function showToast(text) {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span>✓</span> <span>${text}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}