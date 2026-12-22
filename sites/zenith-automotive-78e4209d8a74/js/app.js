/* Zenith Automotive - Production Application JS */

const carsData = [
    {
        id: 'zenith-v12-roadster',
        name: 'Zenith V12 Roadster',
        category: 'hypercar',
        badge: 'Лимитированная серия',
        price: '€ 2,450,000',
        year: 2025,
        power: '1,250 л.с.',
        accel: '2.1 с',
        topSpeed: '390 км/ч',
        engine: '6.5L V12 Quad-Turbo',
        transmission: '7-spd Sequential',
        image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=85',
        description: 'Флагманский родстер с карбоновым монококом и атмосферным звуком выхлопа высокого давления. Тираж всего 10 экземпляров по всему миру.'
    },
    {
        id: 'zenith-s-tronic-gt',
        name: 'Zenith S-Tronic GT',
        category: 'gt',
        badge: 'В наличии в шоуруме',
        price: '€ 1,890,000',
        year: 2024,
        power: '980 л.с.',
        accel: '2.4 с',
        topSpeed: '360 км/ч',
        engine: '4.0L Twin-Turbo V8 + Hybrid',
        transmission: '8-spd Dual-Clutch',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85',
        description: 'Идеальный баланс между трековым монстром и роскошным Гран-Турером для дальних путешествий в абсолютном комфорте.'
    },
    {
        id: 'zenith-x-phev-suv',
        name: 'Zenith X-PHEV Hyper-SUV',
        category: 'suv',
        badge: 'Премьера 2025',
        price: '€ 1,150,000',
        year: 2025,
        power: '900 л.с.',
        accel: '3.2 с',
        topSpeed: '310 км/ч',
        engine: 'Tri-Motor Electric + V8',
        transmission: 'Torque Vectoring AWD',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85',
        description: 'Бескомпромиссный ультра-кроссовер с активной гидроподвеской и салоном из эксклюзивной кожи ручной выделки.'
    },
    {
        id: 'zenith-lemans-track',
        name: 'Zenith LeMans Track Edition',
        category: 'hypercar',
        badge: 'Эксклюзив трека',
        price: '€ 3,100,000',
        year: 2025,
        power: '1,400 л.с.',
        accel: '1.9 с',
        topSpeed: '410 км/ч',
        engine: '7.0L V12 Racing Spec',
        transmission: '6-spd Dogbox',
        image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=85',
        description: 'Гоночный болид с допуском на дорогий общего пользования. Аэродинамический обвес генерирует до 1,200 кг прижимной силы.'
    },
    {
        id: 'zenith-aero-coupe',
        name: 'Zenith Aero Coupe',
        category: 'gt',
        badge: 'В наличии',
        price: '€ 1,650,000',
        year: 2024,
        power: '1,100 л.с.',
        accel: '2.3 с',
        topSpeed: '375 км/ч',
        engine: '5.2L V10 Twin-Turbo',
        transmission: '7-spd Dual-Clutch',
        image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=85',
        description: 'Элегантное купе с дверьми «крыло чайки» и панорамным куполом из электрохромного стекла.'
    },
    {
        id: 'zenith-quantum-concept',
        name: 'Zenith Quantum Concept',
        category: 'hypercar',
        badge: 'Концепт серия',
        price: 'По запросу',
        year: 2026,
        power: '1,350 л.с.',
        accel: '2.0 с',
        topSpeed: '400+ км/ч',
        engine: 'Solid-State Quad Electric',
        transmission: 'Direct Drive Multi-Gear',
        image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=85',
        description: 'Визионерский электрогиперкар с твердотельными батареями нового поколения и беспрецедентной дальностью хода.'
    }
];

let wishlist = JSON.parse(localStorage.getItem('zenith_wishlist')) || [];

document.addEventListener('DOMContentLoaded', () => {
    initShowroom();
    initNavigation();
    initModals();
    initForms();
    initConfigurator();
    initGSAPAnimations();
    updateWishlistBadge();
});

/* Showroom Rendering & Filtering */
function initShowroom() {
    const grid = document.getElementById('carsGrid');
    const searchInput = document.getElementById('carSearch');
    const filterChips = document.querySelectorAll('.filter-chip');
    const emptyState = document.getElementById('emptyState');
    const resetBtn = document.getElementById('resetFiltersBtn');

    let currentCategory = 'all';
    let searchQuery = '';

    function render() {
        const filtered = carsData.filter(car => {
            const matchesCategory = currentCategory === 'all' || car.category === currentCategory;
            const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  car.engine.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  car.badge.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });

        if (filtered.length === 0) {
            grid.innerHTML = '';
            emptyState.classList.remove('hidden');
            return;
        } else {
            emptyState.classList.add('hidden');
        }

        grid.innerHTML = filtered.map(car => {
            const isWishlisted = wishlist.includes(car.id);
            return `
                <div class="car-card" data-id="${car.id}">
                    <div class="car-image-wrap">
                        <span class="car-badge">${car.badge}</span>
                        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist('${car.id}', event)" aria-label="В избранное">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                        </button>
                        <img src="${car.image}" alt="${car.name}" class="car-image" loading="lazy">
                    </div>
                    <div class="car-details">
                        <div class="car-meta-top">
                            <span>${car.year} Модельный год</span>
                            <span>${car.engine.split(' ')[0]}</span>
                        </div>
                        <h3 class="car-title">${car.name}</h3>
                        <div class="car-specs">
                            <div class="c-spec">
                                <span class="c-spec-val">${car.power}</span>
                                <span class="c-spec-lbl">Мощность</span>
                            </div>
                            <div class="c-spec">
                                <span class="c-spec-val">${car.accel}</span>
                                <span class="c-spec-lbl">0-100 км/ч</span>
                            </div>
                            <div class="c-spec">
                                <span class="c-spec-val">${car.topSpeed}</span>
                                <span class="c-spec-lbl">Максималка</span>
                            </div>
                        </div>
                        <div class="car-footer">
                            <div class="car-price">${car.price}</div>
                            <button class="btn-outline" onclick="openCarModal('${car.id}')">Спецификация</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    filterChips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            filterChips.forEach(c => c.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.getAttribute('data-filter');
            render();
        });
    });

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        render();
    });

    resetBtn.addEventListener('click', () => {
        currentCategory = 'all';
        searchQuery = '';
        searchInput.value = '';
        filterChips.forEach(c => c.classList.remove('active'));
        filterChips[0].classList.add('active');
        render();
    });

    render();
}

/* Wishlist management */
window.toggleWishlist = function(carId, event) {
    if (event) event.stopPropagation();
    const index = wishlist.indexOf(carId);
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        wishlist.push(carId);
    }
    localStorage.setItem('zenith_wishlist', JSON.stringify(wishlist));
    updateWishlistBadge();
    
    // Re-render showroom cards if visible
    const btn = document.querySelector(`.car-card[data-id="${carId}"] .wishlist-btn`);
    if (btn) {
        const isNowActive = wishlist.includes(carId);
        btn.classList.toggle('active', isNowActive);
        const svg = btn.querySelector('svg');
        if (svg) svg.setAttribute('fill', isNowActive ? 'currentColor' : 'none');
    }
};

function updateWishlistBadge() {
    const badge = document.getElementById('wishlistBadge');
    if (badge) {
        badge.textContent = wishlist.length;
    }
}

/* Navigation */
function initNavigation() {
    const toggle = document.getElementById('mobileToggle');
    const drawer = document.getElementById('mobileDrawer');
    const mobileLinks = document.querySelectorAll('.mobile-link, #mobileTestDriveBtn');

    toggle.addEventListener('click', () => {
        drawer.classList.toggle('open');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            drawer.classList.remove('open');
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        if (window.scrollY > 50) {
            header.style.background = 'rgba(10, 10, 10, 0.95)';
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        } else {
            header.style.background = 'rgba(10, 10, 10, 0.85)';
            header.style.boxShadow = 'none';
        }
    });
}

/* Modals logic */
function initModals() {
    const carModal = document.getElementById('carModal');
    const closeCarModal = document.getElementById('closeModalBtn');
    
    const testDriveModal = document.getElementById('testDriveModal');
    const openTestDrive = document.getElementById('openTestDriveModal');
    const mobileTestDrive = document.getElementById('mobileTestDrive');
    const closeTestDrive = document.getElementById('closeTestDriveModal');

    const wishlistModal = document.getElementById('wishlistModal');
    const openWishlist = document.getElementById('openWishlistBtn');
    const closeWishlist = document.getElementById('closeWishlistModal');

    const configuratorModal = document.getElementById('configuratorModal');
    const openConfigBtn = document.getElementById('openConfiguratorBtn');
    const closeConfigBtn = document.getElementById('closeConfiguratorBtn');

    // Test Drive Modal
    [openTestDrive, mobileTestDrive].forEach(btn => {
        if(btn) btn.addEventListener('click', () => testDriveModal.classList.add('open'));
    });
    if(closeTestDrive) closeTestDrive.addEventListener('click', () => testDriveModal.classList.remove('open'));

    // Wishlist Modal
    if(openWishlist) openWishlist.addEventListener('click', () => {
        renderWishlistModal();
        wishlistModal.classList.add('open');
    });
    if(closeWishlist) closeWishlist.addEventListener('click', () => wishlistModal.classList.remove('open'));

    // Configurator Modal
    if(openConfigBtn) openConfigBtn.addEventListener('click', () => configuratorModal.classList.add('open'));
    if(closeConfigBtn) closeConfigBtn.addEventListener('click', () => configuratorModal.classList.remove('open'));

    // Car Detail Modal
    if(closeCarModal) closeCarModal.addEventListener('click', () => carModal.classList.remove('open'));

    // Close on backdrop click
    [carModal, testDriveModal, wishlistModal, configuratorModal].forEach(modal => {
        if(modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) modal.classList.remove('open');
            });
        }
    });
}

window.openCarModal = function(carId) {
    const car = carsData.find(c => c.id === carId);
    if (!car) return;

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr; gap: 2rem;">
            <img src="${car.image}" alt="${car.name}" style="width: 100%; height: 320px; object-fit: cover; border-radius: 8px;">
            <div>
                <span class="section-tag">${car.badge}</span>
                <h2 style="font-family: var(--font-heading); font-size: 1.75rem; margin-bottom: 0.75rem;">${car.name}</h2>
                <p style="color: #CCC; margin-bottom: 1.5rem; line-height: 1.7;">${car.description}</p>
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 2rem; background: var(--bg-color); padding: 1.5rem; border-radius: 8px;">
                    <div><strong style="color: var(--primary-color);">Двигатель:</strong><br>${car.engine}</div>
                    <div><strong style="color: var(--primary-color);">Трансмиссия:</strong><br>${car.transmission}</div>
                    <div><strong style="color: var(--primary-color);">Разгон 0-100:</strong><br>${car.accel}</div>
                    <div><strong style="color: var(--primary-color);">Макс. скорость:</strong><br>${car.topSpeed}</div>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="font-family: var(--font-heading); font-size: 1.5rem; color: var(--primary-color);">${car.price}</div>
                    <button class="btn-primary" onclick="alert('Запрос на бронирование модели ${car.name} отправлен.'); document.getElementById('carModal').classList.remove('open');">Забронировать модель</button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('carModal').classList.add('open');
};

function renderWishlistModal() {
    const container = document.getElementById('wishlistItemsContainer');
    const footer = document.getElementById('wishlistFooter');

    if (wishlist.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 2rem;">Ваш список избранного пуст.</p>';
        footer.style.display = 'none';
        return;
    }

    footer.style.display = 'block';
    const wishCars = carsData.filter(c => wishlist.includes(c.id));

    container.innerHTML = wishCars.map(car => `
        <div class="wishlist-item">
            <img src="${car.image}" alt="${car.name}">
            <div class="wishlist-item-info">
                <div class="wishlist-item-title">${car.name}</div>
                <div class="wishlist-item-price">${car.price}</div>
            </div>
            <button class="remove-wishlist" onclick="toggleWishlist('${car.id}'); renderWishlistModal();" title="Удалить">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
        </div>
    `).join('');

    document.getElementById('requestAllWishlist').textContent = `Запросить консультацию по выбранным (${wishCars.length})`;
}

/* Forms handling */
function initForms() {
    const consultationForm = document.getElementById('consultationForm');
    if (consultationForm) {
        consultationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const successMsg = document.getElementById('formSuccess');
            successMsg.classList.remove('hidden');
            consultationForm.reset();
            setTimeout(() => successMsg.classList.add('hidden'), 6000);
        });
    }

    const testDriveForm = document.getElementById('testDriveForm');
    if (testDriveForm) {
        testDriveForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const successMsg = document.getElementById('tdSuccess');
            successMsg.classList.remove('hidden');
            testDriveForm.reset();
            setTimeout(() => {
                successMsg.classList.add('hidden');
                document.getElementById('testDriveModal').classList.remove('open');
            }, 4000);
        });
    }

    const reqWishlistBtn = document.getElementById('requestAllWishlist');
    if (reqWishlistBtn) {
        reqWishlistBtn.addEventListener('click', () => {
            alert('Консьерж-служба приняла ваш список. С вами свяжутся для уточнения деталей.');
            wishlist = [];
            localStorage.setItem('zenith_wishlist', JSON.stringify(wishlist));
            updateWishlistBadge();
            document.getElementById('wishlistModal').classList.remove('open');
            initShowroom();
        });
    }
}

/* Configurator interaction */
function initConfigurator() {
    const swatches = document.querySelectorAll('.swatch');
    const wheelChips = document.querySelectorAll('[data-wheel]');
    const interiorChips = document.querySelectorAll('[data-interior]');
    
    const cfgColorName = document.getElementById('cfgColorName');
    const cfgWheelName = document.getElementById('cfgWheelName');
    const cfgInteriorName = document.getElementById('cfgInteriorName');
    const cfgImg = document.getElementById('configImg');
    const cfgTotalPrice = document.getElementById('cfgTotalPrice');

    let state = {
        color: 'Obsidian Black',
        wheel: 'Monoblock Forged 21',
        interior: 'Cognac Aniline Leather',
        basePrice: 2450000
    };

    swatches.forEach(swatch => {
        swatch.addEventListener('click', (e) => {
            swatches.forEach(s => s.classList.remove('active'));
            e.target.classList.add('active');
            state.color = e.target.getAttribute('data-color');
            cfgImg.src = e.target.getAttribute('data-img');
            cfgColorName.textContent = `Цвет: ${state.color}`;
        });
    });

    wheelChips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            wheelChips.forEach(c => c.classList.remove('active'));
            e.target.classList.add('active');
            state.wheel = e.target.getAttribute('data-wheel');
            cfgWheelName.textContent = `Диски: ${state.wheel}`;
        });
    });

    interiorChips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            interiorChips.forEach(c => c.classList.remove('active'));
            e.target.classList.add('active');
            state.interior = e.target.getAttribute('data-interior');
            cfgInteriorName.textContent = `Салон: ${state.interior}`;
        });
    });

    const saveBtn = document.getElementById('saveConfigBtn');
    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            alert(`Конфигурация успешно сохранена! Вы выбрали: ${state.color}, ${state.wheel}, ${state.interior}. Персональный менеджер отправит спецификацию на ваш email.`);
            document.getElementById('configuratorModal').classList.remove('open');
        });
    }
}

/* GSAP Animations & Counters */
function initGSAPAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // Hero Entrance Animation
    gsap.from('.hero-content > *', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power3.out'
    });

    gsap.from('.hero-specs-bar', {
        y: 50,
        opacity: 0,
        duration: 1.2,
        delay: 0.6,
        ease: 'power3.out'
    });

    // Counters Animation
    const specValues = document.querySelectorAll('.spec-value');
    specValues.forEach(el => {
        const target = parseFloat(el.getAttribute('data-count'));
        const decimals = parseInt(el.getAttribute('data-decimals')) || 0;
        const suffix = el.getAttribute('data-suffix') || '';
        
        ScrollTrigger.create({
            trigger: el,
            start: 'top 85%',
            once: true,
            onEnter: () => {
                gsap.to({ val: 0 }, {
                    val: target,
                    duration: 2,
                    ease: 'power2.out',
                    onUpdate: function() {
                        el.textContent = this.targets()[0].val.toFixed(decimals) + suffix;
                    }
                });
            }
        });
    });

    // Section title reveals
    gsap.utils.toArray('.section-title, .section-tag').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: 30,
            opacity: 0,
            duration: 1,
            ease: 'power2.out'
        });
    });
}