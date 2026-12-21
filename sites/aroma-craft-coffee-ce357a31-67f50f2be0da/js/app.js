const menuData = {
    coffee: [
        { name: 'Эфиопия Иргачеффе', price: 290, desc: 'Яркие ноты персика и бергамота' },
        { name: 'Бразилия Серрадо', price: 250, desc: 'Шоколадное тело и ореховое послевкусие' }
    ],
    desserts: [
        { name: 'Французский круассан', price: 190, desc: 'Классика на сливочном масле' }
    ]
};

function renderMenu(cat) {
    const grid = document.getElementById('menu-grid');
    grid.innerHTML = menuData[cat].map(item => `
        <div class="card">
            <h3>${item.name}</h3>
            <p style="color: var(--text-muted)">${item.desc}</p>
            <div style="margin-top: 20px; display: flex; justify-content: space-between; align-items: center;">
                <span style="font-weight: 800; font-size: 1.25rem">${item.price} ₽</span>
                <button class="btn btn-primary">Купить</button>
            </div>
        </div>
    `).join('');
}

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelector('.tab-btn.active').classList.remove('active');
        e.target.classList.add('active');
        renderMenu(e.target.dataset.cat);
    });
});

renderMenu('coffee');