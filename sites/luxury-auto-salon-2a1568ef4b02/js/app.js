const cars = [
    { id: 1, name: 'Apex GT', type: 'sedan', price: 'от 14 500 000 ₽', desc: 'Спортивный премиальный седан с динамикой разгона до 100 км/ч за 3.4 секунды.', img: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=600&q=80' },
    { id: 2, name: 'Apex SUV X', type: 'suv', price: 'от 18 900 000 ₽', desc: 'Роскошный полноразмерный внедорожник повышенной проходимости и комфорта.', img: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=600&q=80' },
    { id: 3, name: 'Apex RS Coupe', type: 'supercar', price: 'от 24 000 000 ₽', desc: 'Эксклюзивный карбоновый суперкар с двигателем V8 Biturbo мощностью 720 л.с.', img: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=600&q=80' },
    { id: 4, name: 'Apex Executive V', type: 'sedan', price: 'от 16 200 000 ₽', desc: 'Представительский седан бизнес-класса с массажем сидений и панорамной крышей.', img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80' },
    { id: 5, name: 'Apex Defender 900', type: 'suv', price: 'от 19 500 000 ₽', desc: 'Непревзойденный внедорожник для экстремальных поездок и стильных городских путешествий.', img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80' },
    { id: 6, name: 'Apex LeMans', type: 'supercar', price: 'от 32 000 000 ₽', desc: 'Лимитированная серия гиперкара для настоящих ценителей скорости и трековых заездов.', img: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=600&q=80' }
];

function renderCars(filter = 'all') {
    const grid = document.getElementById('car-grid');
    if (!grid) return;
    grid.innerHTML = '';
    const filtered = filter === 'all' ? cars : cars.filter(c => c.type === filter);
    filtered.forEach(car => {
        grid.innerHTML += `
            <div class="card">
                <img src="${car.img}" alt="${car.name}">
                <h3>${car.name}</h3>
                <p>${car.desc}</p>
                <div style="font-weight: 700; color: var(--accent); margin-bottom: 15px;">${car.price}</div>
                <button class="btn-primary" onclick="selectCar('${car.name}')">Забронировать</button>
            </div>
        `;
    });
}

function toggleContactModal() { 
    const modal = document.getElementById('contact-modal');
    if (modal) modal.classList.toggle('hidden'); 
}

function filterCars(type) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    renderCars(type);
}

function selectCar(carName) {
    const carInput = document.getElementById('client-car');
    if (carInput) {
        carInput.value = carName;
        document.getElementById('contacts').scrollIntoView({ behavior: 'smooth' });
    } else {
        toggleContactModal();
    }
}

function handleSubmit(e) { 
    e.preventDefault(); 
    alert('Спасибо! Ваша заявка успешно отправлена. Наш менеджер свяжется с вами в ближайшее время.'); 
    toggleContactModal(); 
    e.target.reset();
}

function handleMainSubmit(e) {
    e.preventDefault();
    alert('Спасибо! Заявка на консультацию принята. Мы подготовим персональное предложение.');
    e.target.reset();
}

document.addEventListener('DOMContentLoaded', () => {
    renderCars();
});