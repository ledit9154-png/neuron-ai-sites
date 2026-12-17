let scene, camera, renderer, car;
let buildings = [], coins = [], roadLights = [];
let score = 0, timeLeft = 60;
let gameState = 'START'; // START, PLAYING, GAMEOVER, WIN

// Управление
const keys = { left: false, right: false, forward: false, backward: false };
let carSpeed = 0;
const maxSpeed = 0.85;
const acceleration = 0.022;
const friction = 0.015;
const steerSpeed = 0.045;

// Инициализация Three.js сцены
function init() {
    const container = document.getElementById('canvas-container');
    
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050510);
    scene.fog = new THREE.FogExp2(0x050510, 0.015);

    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Освещение
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x00ffff, 0.7);
    dirLight.position.set(30, 50, 30);
    scene.add(dirLight);

    // Дополнительный пурпурный свет для киберпанк-атмосферы
    const pointLight = new THREE.PointLight(0xff00ff, 1, 100);
    pointLight.position.set(0, 20, 0);
    scene.add(pointLight);

    buildCity();
    createCar();
    spawnCoins();

    // События ввода
    setupInput();

    // Изменение размера окна
    window.addEventListener('resize', onWindowResize);

    // Кнопка старта
    document.getElementById('start-btn').addEventListener('click', startGame);

    // Цикл игры
    animate();
}

// Создание процедурного неонового города
function buildCity() {
    // Дорога (сетка кварталов)
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x111122, roughness: 0.8 });
    const roadGeo = new THREE.PlaneGeometry(400, 400);
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.y = -0.01;
    scene.add(road);

    // Создание зданий в кварталах
    for (let x = -140; x <= 140; x += 50) {
        for (let z = -140; z <= 140; z += 50) {
            createBuildingBlock(x, z);
        }
    }
}

function createBuildingBlock(centerX, centerZ) {
    const buildingMat = new THREE.MeshStandardMaterial({ color: 0x0c0c1a, roughness: 0.4, metalness: 0.3 });
    const wireMat = new THREE.LineBasicMaterial({ color: 0xff00ff });
    const cyanWireMat = new THREE.LineBasicMaterial({ color: 0x00ffff });

    // 4 здания в квартале с широкими дорогами между ними
    const offsets = [-15, 15];
    offsets.forEach((ox, i) => {
        offsets.forEach((oz, j) => {
            const width = 18 + Math.random() * 10;
            const depth = 18 + Math.random() * 10;
            const height = 25 + Math.random() * 60;

            const geo = new THREE.BoxGeometry(width, height, depth);
            const mesh = new THREE.Mesh(geo, buildingMat);
            
            const bx = centerX + ox;
            const bz = centerZ + oz;
            mesh.position.set(bx, height / 2, bz);
            scene.add(mesh);
            buildings.push(mesh);

            // Неоновые края зданий (чередуем цвета)
            const edges = new THREE.EdgesGeometry(geo);
            const line = new THREE.LineSegments(edges, (i + j) % 2 === 0 ? wireMat : cyanWireMat);
            line.position.copy(mesh.position);
            scene.add(line);
        });
    });
}

// Создание машины игрока
function createCar() {
    car = new THREE.Group();

    // Кузов
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xff0055, metalness: 0.85, roughness: 0.15 });
    const bodyGeo = new THREE.BoxGeometry(1.8, 0.7, 3.8);
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 0.5;
    car.add(body);

    // Крыша / Стекло
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x00ffff, transparent: true, opacity: 0.75, roughness: 0.1 });
    const roofGeo = new THREE.BoxGeometry(1.4, 0.55, 2);
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.set(0, 0.95, -0.2);
    car.add(roof);

    // Неоновая подсветка днища машины
    const underglowLight = new THREE.PointLight(0x00ffff, 1.5, 5);
    underglowLight.position.set(0, 0.2, 0);
    car.add(underglowLight);

    // Колеса
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
    const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.4, 16);
    wheelGeo.rotateZ(Math.PI / 2);

    const wheelPositions = [
        [-1, 0.4, 1.2],
        [1, 0.4, 1.2],
        [-1, 0.4, -1.2],
        [1, 0.4, -1.2]
    ];

    wheelPositions.forEach(pos => {
        const wheel = new THREE.Mesh(wheelGeo, wheelMat);
        wheel.position.set(...pos);
        car.add(wheel);
    });

    car.position.set(0, 0, 0);
    scene.add(car);
}

// Создание монет для сбора
function spawnCoins() {
    const coinGeo = new THREE.CylinderGeometry(0.9, 0.9, 0.25, 20);
    coinGeo.rotateX(Math.PI / 2);
    const coinMat = new THREE.MeshStandardMaterial({ color: 0xffff00, emissive: 0xffaa00, metalness: 0.9, roughness: 0.1 });

    for (let i = 0; i < 10; i++) {
        const coin = new THREE.Mesh(coinGeo, coinMat);
        let x, z, valid = false;
        
        // Спавним монеты на дорогах (вне зданий)
        while (!valid) {
            x = (Math.random() - 0.5) * 260;
            z = (Math.random() - 0.5) * 260;
            // Проверяем расстояние от центра (0,0)
            if (Math.abs(x) > 10 || Math.abs(z) > 10) {
                valid = true;
            }
        }

        coin.position.set(x, 0.6, z);
        scene.add(coin);
        coins.push(coin);
    }
}

// Настройка клавиатуры и сенсорного управления
function setupInput() {
    // Клавиатура
    window.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') keys.forward = true;
        if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') keys.backward = true;
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = true;
        if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = true;
    });

    window.addEventListener('keyup', (e) => {
        if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') keys.forward = false;
        if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') keys.backward = false;
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
        if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
    });

    // Сенсорные кнопки (мобильные)
    const bindTouch = (id, keyName) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        
        const pressOn = (e) => { e.preventDefault(); keys[keyName] = true; btn.classList.add('active'); };
        const pressOff = (e) => { e.preventDefault(); keys[keyName] = false; btn.classList.remove('active'); };

        btn.addEventListener('pointerdown', pressOn);
        btn.addEventListener('pointerup', pressOff);
        btn.addEventListener('pointercancel', pressOff);
        btn.addEventListener('pointerleave', pressOff);
    };

    bindTouch('btn-left', 'left');
    bindTouch('btn-right', 'right');
    bindTouch('btn-accel', 'forward');
    bindTouch('btn-brake', 'backward');
}

// Проверка столкновений машины со зданиями
function checkCollisions() {
    const carBox = new THREE.Box3().setFromObject(car);
    
    // Немного уменьшаем бокс машины для комфортного вождения
    carBox.min.add(new THREE.Vector3(0.2, 0, 0.2));
    carBox.max.sub(new THREE.Vector3(0.2, 0, 0.2));

    for (let i = 0; i < buildings.length; i++) {
        const bBox = new THREE.Box3().setFromObject(buildings[i]);
        if (carBox.intersectsBox(bBox)) {
            return true;
        }
    }
    return false;
}

// Старт игры
function startGame() {
    score = 0;
    timeLeft = 60;
    carSpeed = 0;
    car.position.set(0, 0, 0);
    car.rotation.y = 0;
    
    // Сбрасываем монеты
    coins.forEach(coin => {
        scene.remove(coin);
    });
    coins = [];
    spawnCoins();

    document.getElementById('coins-val').innerText = '0';
    document.getElementById('time-val').innerText = '60';
    document.getElementById('screen-overlay').style.display = 'none';
    gameState = 'PLAYING';

    // Таймер
    clearInterval(window.gameTimer);
    window.gameTimer = setInterval(() => {
        if (gameState === 'PLAYING') {
            timeLeft--;
            document.getElementById('time-val').innerText = timeLeft;
            if (timeLeft <= 0) {
                endGame(false);
            }
        } 
    }, 1000);
}

function endGame(isWin) {
    gameState = isWin ? 'WIN' : 'GAMEOVER';
    clearInterval(window.gameTimer);

    const overlay = document.getElementById('screen-overlay');
    const title = document.getElementById('screen-title');
    const desc = document.getElementById('screen-desc');
    const btn = document.getElementById('start-btn');

    overlay.style.display = 'flex';
    if (isWin) {
        title.innerText = 'ПОБЕДА!';
        desc.innerText = `Великолепно! Ты собрал все 10 монет за оставшееся время. Очки: ${score}`;
    } else {
        title.innerText = 'ВРЕМЯ ВЫШЛО!';
        desc.innerText = `Попробуй еще раз! Собрано монет: ${score} / 10`;
    }
    btn.innerText = 'ИГРАТЬ СНОВА';
}

// Игровой цикл
function animate() {
    requestAnimationFrame(animate);

    if (gameState === 'PLAYING') {
        const prevPosition = car.position.clone();

        // Управление разгоном
        if (keys.forward) {
            carSpeed += acceleration;
            if (carSpeed > maxSpeed) carSpeed = maxSpeed;
        } else if (keys.backward) {
            carSpeed -= acceleration;
            if (carSpeed < -maxSpeed / 2.5) carSpeed = -maxSpeed / 2.5;
        } else {
            // Трение / замедление
            if (carSpeed > 0) {
                carSpeed -= friction;
                if (carSpeed < 0) carSpeed = 0;
            } else if (carSpeed < 0) {
                carSpeed += friction;
                if (carSpeed > 0) carSpeed = 0;
            }
        }

        // Повороты машины (работают при движении)
        if (Math.abs(carSpeed) > 0.01) {
            const steerDirection = carSpeed > 0 ? 1 : -1;
            if (keys.left) car.rotation.y += steerSpeed * steerDirection;
            if (keys.right) car.rotation.y -= steerSpeed * steerDirection;
        }

        // Движение вперед по направлению поворота
        car.translateZ(carSpeed);

        // Проверка столкновений со зданиями (откат позиции при ударе)
        if (checkCollisions()) {
            car.position.copy(prevPosition);
            carSpeed = -carSpeed * 0.3; // Отскок с потерей скорости
        }

        // Ограничение границ города
        const limit = 185;
        if (car.position.x > limit) car.position.x = limit;
        if (car.position.x < -limit) car.position.x = -limit;
        if (car.position.z > limit) car.position.z = limit;
        if (car.position.z < -limit) car.position.z = -limit;

        // Плавная камера преследования сзади
        const offset = new THREE.Vector3(0, 4.5, -9.5);
        offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), car.rotation.y);
        camera.position.copy(car.position).add(offset);
        
        const lookTarget = car.position.clone();
        lookTarget.y += 1.2;
        camera.lookAt(lookTarget);

        // Проверка сбора монет
        coins.forEach((coin) => {
            if (coin && coin.visible) {
                coin.rotation.z += 0.04;
                coin.rotation.y += 0.02;
                const distance = car.position.distanceTo(coin.position);
                if (distance < 2.5) {
                    coin.visible = false;
                    score++;
                    document.getElementById('coins-val').innerText = score;
                    if (score >= 10) {
                        endGame(true);
                    }
                }
            }
        });

        // Обновление HUD скорости
        document.getElementById('speed-val').innerText = Math.round(Math.abs(carSpeed) * 130);
    }

    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Запуск инициализации при загрузке
window.addEventListener('load', init);
