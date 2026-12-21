const cars = [
    { name: 'Apex GT', price: '12 000 000 ₽', img: 'https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=1000' },
    { name: 'Velocity X', price: '8 500 000 ₽', img: 'https://images.unsplash.com/photo-1502877338535-7de6e10daa85?q=80&w=1000' },
    { name: 'Zenith R', price: '15 200 000 ₽', img: 'https://images.unsplash.com/photo-1492144534655-ae79c964c7d7?q=80&w=1000' },
    { name: 'Nova S', price: '9 800 000 ₽', img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=1000' },
    { name: 'Titan Coupe', price: '11 500 000 ₽', img: 'https://images.unsplash.com/photo-1606152421802-db8767946950?q=80&w=1000' },
    { name: 'Phantom Z', price: '22 000 000 ₽', img: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=1000' }
];

const grid = document.getElementById('product-grid');

cars.forEach(car => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <img src="${car.img}" alt="${car.name}" loading="lazy">
        <h3>${car.name}</h3>
        <p style="color: var(--accent); margin: 0.5rem 0 1rem">${car.price}</p>
        <button class="cta-button" style="width: 100%">Конфигуратор</button>
    `;
    grid.appendChild(card);
});

document.getElementById('contact-form').onsubmit = (e) => {
    e.preventDefault();
    alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
};