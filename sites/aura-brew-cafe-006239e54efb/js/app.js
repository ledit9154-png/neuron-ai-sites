const products = [
    { id: 1, title: "Эфиопия (Зерно)", category: "beans", price: 980, desc: "Яркий вкус, 250г" },
    { id: 2, title: "Флэт Уайт", category: "coffee", price: 360, desc: "Двойной эспрессо и молоко" },
    { id: 3, title: "Кения (Зерно)", category: "beans", price: 1100, desc: "Плотная, 250г" },
    { id: 4, title: "Фильтр-кофе", category: "coffee", price: 250, desc: "Светлая обжарка" }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

const grid = document.getElementById('productGrid');
const drawerBody = document.getElementById('cartDrawerBody');

function renderProducts(cat = 'all') {
    const filtered = cat === 'all' ? products : products.filter(p => p.category === cat);
    grid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <h3>${p.title}</h3>
            <p style="font-size: 0.9rem; color: #666;">${p.desc}</p>
            <p><strong>${p.price} ₽</strong></p>
            <button class="btn btn-primary" onclick="addToCart(${p.id})">В корзину</button>
        </div>
    `).join('');
}

function addToCart(id) {
    const p = products.find(i => i.id === id);
    cart.push(p);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateUI();
}

function updateUI() {
    document.getElementById('cartBadge').textContent = cart.length;
    document.getElementById('cartTotalPrice').textContent = cart.reduce((sum, i) => sum + i.price, 0) + ' ₽';
    drawerBody.innerHTML = cart.map((p, idx) => `<div>${p.title} — ${p.price} ₽</div>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateUI();
    document.getElementById('cartBtn').onclick = () => document.getElementById('cartDrawer').classList.add('active');
    document.getElementById('cartCloseBtn').onclick = () => document.getElementById('cartDrawer').classList.remove('active');
    document.querySelectorAll('.tab-btn').forEach(btn => btn.onclick = (e) => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderProducts(e.target.dataset.category);
    });
});