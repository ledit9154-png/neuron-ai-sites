document.addEventListener('DOMContentLoaded', () => {
    // Данные гаража
    const cars = [
        { name: 'Infernus GT', class: 'Суперкар', speed: 95, armor: 60, handling: 90, type: 'supercar', img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=500&q=80' },
        { name: 'Bravado Buffalo', class: 'Маслкар', speed: 80, armor: 85, handling: 70, type: 'muscle', img: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=500&q=80' },
        { name: 'Patriot SUV', class: 'Внедорожник', speed: 65, armor: 95, handling: 60, type: 'suv', img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=500&q=80' },
        { name: 'Cheetah Turbo', class: 'Суперкар', speed: 98, armor: 50, handling: 95, type: 'supercar', img: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=500&q=80' },
        { name: 'Gauntlet Classic', class: 'Маслкар', speed: 85, armor: 75, handling: 75, type: 'muscle', img: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=500&q=80' },
        { name: 'Baller Cruiser', class: 'Внедорожник', speed: 70, armor: 90, handling: 65, type: 'suv', img: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=500&q=80' }
    ];

    const carsGrid = document.getElementById('cars-grid');

    function renderCars(filter = 'all') {
        if (!carsGrid) return;
        carsGrid.innerHTML = '';
        cars
            .filter(car => filter === 'all' || car.type === filter)
            .forEach(car => {
                const card = document.createElement('div');
                card.className = 'car-card';
                card.innerHTML = `
                    <div class="car-img" style="background-image: url('${car.img}')" role="img" aria-label="${car.name} - ${car.class}"></div>
                    <div class="car-details">
                        <span class="car-class">${car.class}</span>
                        <h3>${car.name}</h3>
                    </div>
                    <div class="car-specs">
                        <div class="spec-bar"><span>Скорость</span><div class="bar"><div class="fill" style="width: ${car.speed}%"></div></div></div>
                        <div class="spec-bar"><span>Броня</span><div class="bar"><div class="fill" style="width: ${car.armor}%"></div></div></div>
                        <div class="spec-bar"><span>Управление</span><div class="bar"><div class="fill" style="width: ${car.handling}%"></div></div></div>
                    </div>
                    <button class="btn btn--outline select-car-btn" aria-label="Выбрать тачку ${car.name}">Выбрать тачку</button>
                `;
                card.querySelector('.select-car-btn').addEventListener('click', () => {
                    showToast(`Вы выбрали ${car.name}! Тачка готова к заезду.`);
                });
                carsGrid.appendChild(card);
            });
    }

    renderCars();

    // Фильтры гаража
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderCars(e.target.dataset.filter);
        });
    });

    // Уведомления
    function showToast(text) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = text;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 3500);
    }

    // Кнопки старта миссий
    document.querySelectorAll('.start-mission-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const mission = e.target.dataset.mission;
            showToast(`Миссия «${mission}» запущена! Уходите от погони!`);
            openGameModal();
        });
    });

    // Модальное окно с игрой
    const gameModal = document.getElementById('game-modal');
    const launchBtn1 = document.getElementById('launch-game-main');
    const launchBtn2 = document.getElementById('play-top-btn');
    const closeBtn = document.querySelector('.close-modal');
    const authBtn = document.getElementById('auth-btn');

    if (authBtn) {
        authBtn.addEventListener('click', () => {
            showToast('Профиль игрока: Авторитет 7 уровня ($1,450,200)');
        });
    }

    function openGameModal() {
        if (!gameModal) return;
        gameModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        initThreeGame('active-game-canvas');
    }

    function closeGameModal() {
        if (!gameModal) return;
        gameModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (launchBtn1) launchBtn1.addEventListener('click', openGameModal);
    if (launchBtn2) launchBtn2.addEventListener('click', openGameModal);
    if (closeBtn) closeBtn.addEventListener('click', closeGameModal);

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && gameModal && gameModal.classList.contains('active')) {
            closeGameModal();
        }
    });

    // --- THREE.JS 3D МИР / ИГРОВАЯ СЦЕНА ---
    function initThreeGame(containerId) {
        const container = document.getElementById(containerId);
        if (!container || container.dataset.initialized) return;
        container.dataset.initialized = "true";
        container.innerHTML = '';

        if (typeof THREE === 'undefined') return;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x060913);
        scene.fog = new THREE.FogExp2(0x060913, 0.035);

        const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
        camera.position.set(0, 6, 12);
        camera.lookAt(0, 0, 0);

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        container.appendChild(renderer.domElement);

        // Свет
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
        scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0x20C9D5, 1.5);
        dirLight.position.set(10, 20, 10);
        scene.add(dirLight);

        // Дорога (сетка Майами)
        const roadGeo = new THREE.PlaneGeometry(30, 500);
        const roadMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.8 });
        const road = new THREE.Mesh(roadGeo, roadMat);
        road.rotation.x = -Math.PI / 2;
        scene.add(road);

        // Неоновая машинка игрока
        const carGroup = new THREE.Group();

        const bodyGeo = new THREE.BoxGeometry(2, 0.8, 4);
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0xEC4899, metalness: 0.8, roughness: 0.2 });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.position.y = 0.5;
        carGroup.add(body);

        const roofGeo = new THREE.BoxGeometry(1.6, 0.6, 2);
        const roofMat = new THREE.MeshStandardMaterial({ color: 0x111a2e, metalness: 0.9, roughness: 0.1 });
        const roof = new THREE.Mesh(roofGeo, roofMat);
        roof.position.set(0, 1.1, -0.2);
        carGroup.add(roof);

        scene.add(carGroup);

        // Неоновые фонарные столбы / здания по бокам
        const buildings = [];
        for (let i = -50; i < 50; i += 10) {
            const bGeo = new THREE.BoxGeometry(4, Math.random() * 15 + 10, 4);
            const bMat = new THREE.MeshStandardMaterial({ color: 0x192642, roughness: 0.5 });
            const building = new THREE.Mesh(bGeo, bMat);
            building.position.set(i > 0 ? 12 : -12, bGeo.parameters.height / 2, i * 5);
            scene.add(building);
            buildings.push(building);
        }

        // Управление с клавиатуры
        let carX = 0;
        const keys = { left: false, right: false };
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'ф') keys.left = true;
            if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'в') keys.right = true;
        };
        const handleKeyUp = (e) => {
            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'ф') keys.left = false;
            if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'в') keys.right = false;
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        let animationFrameId;
        // Анимационный цикл
        function animate() {
            animationFrameId = requestAnimationFrame(animate);

            if (keys.left && carX > -8) carX -= 0.15;
            if (keys.right && carX < 8) carX += 0.15;
            carGroup.position.x = carX;

            // Движение дороги / зданий навстречу
            road.position.z += 0.3;
            if (road.position.z > 50) road.position.z = 0;

            buildings.forEach(b => {
                b.position.z += 0.3;
                if (b.position.z > 30) b.position.z = -200;
            });

            renderer.render(scene, camera);
        }
        animate();

        // Ресайз
        const handleResize = () => {
            if (!container.clientWidth) return;
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        };
        window.addEventListener('resize', handleResize);
    }

    // Инициализация мини-превью в Hero
    initThreeGame('webgl-container');
});