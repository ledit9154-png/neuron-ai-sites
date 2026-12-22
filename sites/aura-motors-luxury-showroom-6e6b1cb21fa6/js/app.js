const cars = [
    { 
        id: 1, 
        name: 'Aura GT Speedster', 
        price: '12 500 000 ₽', 
        category: 'sport', 
        power: '780 л.с.', 
        time: '3.1с', 
        img: 'https://images.unsplash.com/photo-1542282088-fe84dd078043?q=80&w=600' 
    },
    { 
        id: 2, 
        name: 'Aura SUV Titan', 
        price: '9 200 000 ₽', 
        category: 'suv', 
        power: '650 л.с.', 
        time: '4.2с', 
        img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=600' 
    },
    { 
        id: 3, 
        name: 'Aura Quantum EV', 
        price: '11 400 000 ₽', 
        category: 'electric', 
        power: '910 л.с.', 
        time: '2.7с', 
        img: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=600' 
    },
    { 
        id: 4, 
        name: 'Aura V12 Roadster', 
        price: '16 800 000 ₽', 
        category: 'sport', 
        power: '830 л.с.', 
        time: '3.0с', 
        img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=600' 
    },
    { 
        id: 5, 
        name: 'Aura Safari SUV', 
        price: '10 100 000 ₽', 
        category: 'suv', 
        power: '580 л.с.', 
        time: '4.8с', 
        img: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=600' 
    },
    { 
        id: 6, 
        name: 'Aura Electron Cross', 
        price: '8 900 000 ₽', 
        category: 'electric', 
        power: '700 л.с.', 
        time: '3.5с', 
        img: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=600' 
    }
];

function renderCars(filter = 'all') {
    const grid = document.getElementById('carGrid');
    if (!grid) return;
    const filtered = filter === 'all' ? cars : cars.filter(c => c.category === filter);
    grid.innerHTML = filtered.map(car => `
        <div class="card">
            <div class="card-img-wrap">
                <span class="card-tag">${getCategoryName(car.category)}</span>
                <img src="${car.img}" alt="${car.name}" loading="lazy" width="400" height="250">
            </div>
            <div class="card-body">
                <div>
                    <h3>${car.name}</h3>
                    <div class="card-specs">
                        <span>⚡ ${car.power}</span>
                        <span>⏱ ${car.time} до 100</span>
                    </div>
                </div>
                <div class="card-footer">
                    <span class="card-price">${car.price}</span>
                    <button class="btn-card" onclick="showModal('Забронировать ${car.name}')">Забронировать</button>
                </div>
            </div>
        </div>
    `).join('');
}

function getCategoryName(cat) {
    switch(cat) {
        case 'sport': return 'Спорт';
        case 'suv': return 'SUV';
        case 'electric': return 'Электро';
        default: return 'Премиум';
    }
}

const filterBar = document.getElementById('filterBar');
if (filterBar) {
    filterBar.addEventListener('click', (e) => {
        if(e.target.tagName === 'BUTTON') {
            document.querySelectorAll('.filter-bar button').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderCars(e.target.dataset.cat);
        }
    });
}

// Modal functionality
const modal = document.getElementById('modal');

function showModal(subject = 'Заказать звонок') {
    const titleEl = document.getElementById('modalTitle');
    const subEl = document.getElementById('modalSubject');
    if (titleEl) titleEl.textContent = subject;
    if (subEl) subEl.value = subject;
    if (modal && typeof modal.showModal === 'function') {
        modal.showModal();
    }
}

function closeModal() {
    if (modal && typeof modal.close === 'function') {
        modal.close();
    }
}

function handleModalSubmit(event) {
    event.preventDefault();
    closeModal();
    showToast('Заявка успешно отправлена! Персональный менеджер свяжется с вами.');
    event.target.reset();
}

function handleSubscribe(event) {
    event.preventDefault();
    showToast('Благодарим за подписку на закрытые премьеры Aura.');
    event.target.reset();
}

function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// Mobile menu toggle
const menuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// Initialize catalog
renderCars();