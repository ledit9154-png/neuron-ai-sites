const carsDatabase = [
    {
        id: 1,
        name: 'Bentley Continental GT Mulliner',
        brand: 'Bentley',
        category: 'coupe',
        price: 29500000,
        priceFormatted: '29 500 000 ₽',
        year: 2023,
        power: '635 л.с.',
        engine: '6.0 W12',
        status: 'В наличии',
        image: 'https://images.unsplash.com/photo-1614162692292-7ac66d7f7f1e?auto=format&fit=crop&q=80&w=1000',
        link: 'car-detail.html'
    },
    {
        id: 2,
        name: 'Porsche 911 Turbo S Exclusive',
        brand: 'Porsche',
        category: 'sport',
        price: 27900000,
        priceFormatted: '27 900 000 ₽',
        year: 2024,
        power: '650 л.с.',
        engine: '3.8 Boxer',
        status: 'В наличии',
        image: 'https://images.unsplash.com/photo-1563720360172-67b8f3d6411d?auto=format&fit=crop&q=80&w=1000',
        link: 'car-detail.html'
    },
    {
        id: 3,
        name: 'BMW M8 Competition Gran Coupe',
        brand: 'BMW',
        category: 'sedan',
        price: 18500000,
        priceFormatted: '18 500 000 ₽',
        year: 2023,
        power: '625 л.с.',
        engine: '4.4 V8',
        status: 'Резерв',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1000',
        link: 'car-detail.html'
    },
    {
        id: 4,
        name: 'Rolls-Royce Ghost Black Badge',
        brand: 'Rolls-Royce',
        category: 'sedan',
        price: 49000000,
        priceFormatted: '49 000 000 ₽',
        year: 2024,
        power: '600 л.с.',
        engine: '6.75 V12',
        status: 'В наличии',
        image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=1000',
        link: 'car-detail.html'
    },
    {
        id: 5,
        name: 'Mercedes-Maybach S 680 4MATIC',
        brand: 'Mercedes-Maybach',
        category: 'sedan',
        price: 34500000,
        priceFormatted: '34 500 000 ₽',
        year: 2023,
        power: '612 л.с.',
        engine: '6.0 V12',
        status: 'В наличии',
        image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1000',
        link: 'car-detail.html'
    },
    {
        id: 6,
        name: 'Lamborghini Urus Performante',
        brand: 'Lamborghini',
        category: 'suv',
        price: 38000000,
        priceFormatted: '38 000 000 ₽',
        year: 2024,
        power: '666 л.с.',
        engine: '4.0 V8',
        status: 'В наличии',
        image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=1000',
        link: 'car-detail.html'
    }
];

let currentTab = 'all';
let favorites = JSON.parse(localStorage.getItem('zenith_favorites')) || [];

function renderCatalog(carsToRender) {
    const grid = document.getElementById('catalogGrid');
    const noResults = document.getElementById('noResults');
    
    if (!grid) return;
    grid.innerHTML = '';
    
    if (carsToRender.length === 0) {
        if (noResults) noResults.style.display = 'block';
        return;
    } else {
        if (noResults) noResults.style.display = 'none';
    }

    carsToRender.forEach(car => {
        const isFav = favorites.includes(car.name);
        const card = document.createElement('div');
        card.className = 'car-card';
        card.innerHTML = `
            <div class="car-image">
                <img src="${car.image}" alt="${car.name}" loading="lazy" width="1000" height="667">
                <span class="car-tag">${car.status}</span>
                <button class="fav-icon ${isFav ? 'active' : ''}" onclick="toggleFavorite(this, '${car.name}')" aria-label="В избранное">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </button>
            </div>
            <div class="car-info">
                <div class="car-meta"><span>${car.year}</span> &bull; <span>${car.power}</span> &bull; <span>${car.engine}</span></div>
                <h3>${car.name}</h3>
                <div class="car-footer">
                    <div class="car-price">${car.priceFormatted}</div>
                    <a href="${car.link}" class="btn-card">Подробнее</a>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    updateCounts();
}

function filterCars() {
    const searchEl = document.getElementById('searchInput');
    const brandEl = document.getElementById('brandFilter');
    const categoryEl = document.getElementById('categoryFilter');
    const priceEl = document.getElementById('priceFilter');

    const search = searchEl ? searchEl.value.toLowerCase() : '';
    const brand = brandEl ? brandEl.value : 'all';
    const category = categoryEl ? categoryEl.value : 'all';
    const priceRange = priceEl ? priceEl.value : 'all';

    let filtered = carsDatabase.filter(car => {
        let matchesSearch = car.name.toLowerCase().includes(search) || car.brand.toLowerCase().includes(search);
        let matchesBrand = brand === 'all' || car.brand === brand;
        let matchesCategory = category === 'all' || car.category === category;
        
        let matchesPrice = true;
        if (priceRange === '20') matchesPrice = car.price <= 20000000;
        else if (priceRange === '30') matchesPrice = car.price <= 30000000;
        else if (priceRange === 'max') matchesPrice = car.price > 30000000;

        let matchesTab = true;
        if (currentTab === 'favorites') {
            matchesTab = favorites.includes(car.name);
        }

        return matchesSearch && matchesBrand && matchesCategory && matchesPrice && matchesTab;
    });

    renderCatalog(filtered);
}

function switchCatalogTab(tab) {
    currentTab = tab;
    const tabAll = document.getElementById('tabAll');
    const tabFav = document.getElementById('tabFav');
    if (tabAll) tabAll.classList.toggle('active', tab === 'all');
    if (tabFav) tabFav.classList.toggle('active', tab === 'favorites');
    filterCars();
}

function toggleFavoritesTab() {
    switchCatalogTab('favorites');
    window.scrollTo({ top: 400, behavior: 'smooth' });
}

function resetFilters() {
    const searchEl = document.getElementById('searchInput');
    const brandEl = document.getElementById('brandFilter');
    const categoryEl = document.getElementById('categoryFilter');
    const priceEl = document.getElementById('priceFilter');

    if (searchEl) searchEl.value = '';
    if (brandEl) brandEl.value = 'all';
    if (categoryEl) categoryEl.value = 'all';
    if (priceEl) priceEl.value = 'all';
    switchCatalogTab('all');
}

function updateCounts() {
    const countAll = document.getElementById('countAll');
    const countFav = document.getElementById('countFav');
    if (countAll) countAll.innerText = carsDatabase.length;
    const favCount = carsDatabase.filter(c => favorites.includes(c.name)).length;
    if (countFav) countFav.innerText = favCount;
    
    document.querySelectorAll('.favorites-badge').forEach(badge => {
        badge.innerText = favorites.length;
    });
}

function toggleFavorite(btn, carName) {
    const index = favorites.indexOf(carName);
    if (index > -1) {
        favorites.splice(index, 1);
        btn.classList.remove('active');
    } else {
        favorites.push(carName);
        btn.classList.add('active');
    }
    localStorage.setItem('zenith_favorites', JSON.stringify(favorites));
    if (currentTab === 'favorites') {
        filterCars();
    } else {
        updateCounts();
    }
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu) {
        menu.classList.toggle('open');
        document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
    }
}

function showBooking() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeBooking() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

function handleForm(e) {
    e.preventDefault();
    const status = document.getElementById('form-status');
    if (status) {
        status.style.display = 'block';
        status.className = 'form-status success';
        status.innerText = 'Заявка принята в демо-режиме. Персональный менеджер свяжется с вами.';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderCatalog(carsDatabase);
    updateCounts();

    const urlParams = new URLSearchParams(window.location.search);
    const catParam = urlParams.get('cat');
    if (catParam) {
        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter) {
            categoryFilter.value = catParam;
            filterCars();
        }
    }

    if (window.location.hash === '#favorites') {
        switchCatalogTab('favorites');
    }

    window.onclick = (e) => {
        const modal = document.getElementById('booking-modal');
        if (e.target === modal) closeBooking();
    };
});