const products = [{id: 1, name: 'ProPhone X', cat: 'phone', price: 999}, {id: 2, name: 'UltraBook', cat: 'laptop', price: 1500}, {id: 3, name: 'Smart Watch', cat: 'phone', price: 299}];
let cart = [];

function renderProducts(cat = 'all') {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';
    products.filter(p => cat === 'all' || p.cat === cat).forEach(p => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `<h3>${p.name}</h3><p>$${p.price}</p><button class="btn" onclick="addToCart(${p.id})">В корзину</button>`;
        grid.appendChild(div);
    });
}

window.addToCart = (id) => {
    cart.push(products.find(p => p.id === id));
    document.getElementById('cart-count').innerText = cart.length;
};

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        e.target.classList.add('active');
        renderProducts(e.target.dataset.cat);
    });
});

// Three.js Scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({canvas: document.getElementById('bg-canvas'), alpha: true, antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);

const geometry = new THREE.TorusKnotGeometry(8, 2, 100, 16);
const material = new THREE.MeshPhongMaterial({color: 0x795cff, wireframe: true, emissive: 0x00d4ff, emissiveIntensity: 0.2});
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(1, 1, 1);
scene.add(light);

camera.position.z = 30;

function animate() {
    requestAnimationFrame(animate);
    mesh.rotation.x += 0.005;
    mesh.rotation.y += 0.005;
    renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
renderProducts();