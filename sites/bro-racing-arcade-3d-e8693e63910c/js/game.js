/* =======================================================
   BRO RACING 3D — Three.js Arcade Racing Engine
   ======================================================= */

let scene, camera, renderer;
let car;
let roadSegments = [];
let obstacles = [];
let coins = [];

let gameState = 'START'; // START, GARAGE, PLAYING, PAUSED, GAMEOVER
let score = 0;
let cash = parseInt(localStorage.getItem('bro_cash')) || 0;
let highscore = parseInt(localStorage.getItem('bro_highscore')) || 0;
let speed = 0;
const maxSpeed = 220;
const minSpeed = 50;

// Управление
let keys = { left: false, right: false, forward: false, backward: false };
let carX = 0;
let currentCarColor = 0x00f0ff;
const roadWidth = 22;
const maxRoadOffset = roadWidth / 2 - 1.5;

// Мир
const segmentLength = 40;
const totalSegments = 35;
let worldZ = 0;

document.addEventListener('DOMContentLoaded', () => {
    initUI();
    initThree();
    setupEvents();
    animate();
});

function initUI() {
    document.getElementById('menu-highscore').innerText = highscore;
    document.getElementById('menu-cash').innerText = cash;
    
    document.getElementById('start-btn').addEventListener('click', startGame);
    document.getElementById('garage-btn').addEventListener('click', openGarage);
    document.getElementById('back-to-menu').addEventListener('click', closeGarage);
    document.getElementById('resume-btn').addEventListener('click', resumeGame);
    document.getElementById('restart-pause-btn').addEventListener('click', returnToMenu);
    document.getElementById('restart-btn').addEventListener('click', startGame);
    document.getElementById('pause-btn').addEventListener('click', pauseGame);

    // Выбор машин в гараже
    const carOptions = document.querySelectorAll('.car-option');
    carOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            carOptions.forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            currentCarColor = parseInt(opt.getAttribute('data-color'));
            if (car) updateCarColor();
        });
    });

    // Мобильные тач-кнопки
    setupTouchButton('btn-left', 'left');
    setupTouchButton('btn-right', 'right');
    setupTouchButton('btn-gas', 'forward');
    setupTouchButton('btn-brake', 'backward');
}

function setupTouchButton(id, keyName) {
    const btn = document.getElementById(id);
    if(!btn) return;
    btn.addEventListener('touchstart', (e) => { e.preventDefault(); keys[keyName] = true; }, { passive: false });
    btn.addEventListener('touchend', (e) => { e.preventDefault(); keys[keyName] = false; }, { passive: false });
    btn.addEventListener('touchcancel', (e) => { e.preventDefault(); keys[keyName] = false; }, { passive: false });
    btn.addEventListener('mousedown', (e) => { e.preventDefault(); keys[keyName] = true; });
    btn.addEventListener('mouseup', (e) => { e.preventDefault(); keys[keyName] = false; });
    btn.addEventListener('mouseleave', (e) => { keys[keyName] = false; });
}

function openGarage() {
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('garage-screen').classList.remove('hidden');
}

function closeGarage() {
    document.getElementById('garage-screen').classList.add('hidden');
    document.getElementById('start-screen').classList.remove('hidden');
}

function initThree() {
    const container = document.getElementById('canvas-container');
    
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080B18);
    scene.fog = new THREE.FogExp2(0x080B18, 0.016);

    camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 4.5, -9);
    camera.lookAt(0, 1.5, 15);

    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Освещение
    const ambientLight = new THREE.AmbientLight(0x8B5CF6, 0.8);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x22D3EE, 1.5);
    dirLight.position.set(20, 40, -20);
    scene.add(dirLight);

    createWorld();
    createCar();

    window.addEventListener('resize', onWindowResize);
}

function createWorld() {
    for (let i = 0; i < totalSegments; i++) {
        createRoadSegmentHelper(i * segmentLength);
    }
}

function createRoadSegmentHelper(zPos) {
    // Дорога
    const roadGeo = new THREE.PlaneGeometry(roadWidth, segmentLength);
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x11182B, roughness: 0.8 });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0, zPos);
    scene.add(road);
    roadSegments.push(road);

    // Неоновые бордюры
    const lineGeo = new THREE.BoxGeometry(0.4, 0.1, segmentLength);
    const lLine = new THREE.Mesh(lineGeo, new THREE.MeshBasicMaterial({ color: 0x8B5CF6 }));
    lLine.position.set(-roadWidth/2, 0.05, zPos);
    scene.add(lLine);
    roadSegments.push(lLine);

    const rLine = new THREE.Mesh(lineGeo, new THREE.MeshBasicMaterial({ color: 0x22D3EE }));
    rLine.position.set(roadWidth/2, 0.05, zPos);
    scene.add(rLine);
    roadSegments.push(rLine);

    // Здания по бокам и препятствия
    if (zPos > 60) {
        if (Math.random() > 0.4) createBuilding(-roadWidth/2 - 10, zPos);
        if (Math.random() > 0.4) createBuilding(roadWidth/2 + 10, zPos);
        
        if (Math.random() > 0.35) createObstacle(zPos);
        if (Math.random() > 0.3) createCoin(zPos);
    }
}

function createBuilding(x, z) {
    const width = 6 + Math.random() * 6;
    const height = 15 + Math.random() * 25;
    const depth = 6 + Math.random() * 6;
    
    const geo = new THREE.BoxGeometry(width, height, depth);
    const mat = new THREE.MeshStandardMaterial({ color: 0x1B2742, roughness: 0.3 });
    const bld = new THREE.Mesh(geo, mat);
    bld.position.set(x, height / 2, z);
    scene.add(bld);
    roadSegments.push(bld);
}

function createCar() {
    car = new THREE.Group();

    const bodyGeo = new THREE.BoxGeometry(2.1, 0.8, 4.2);
    const bodyMat = new THREE.MeshStandardMaterial({ 
        color: currentCarColor, 
        metalness: 0.7, 
        roughness: 0.2
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 0.6;
    car.add(body);

    const roofGeo = new THREE.BoxGeometry(1.5, 0.55, 2);
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x080B18, roughness: 0.1 });
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.set(0, 1.15, -0.2);
    car.add(roof);

    car.position.set(0, 0, 0);
    scene.add(car);
}

function updateCarColor() {
    if (car && car.children[0]) {
        car.children[0].material.color.setHex(currentCarColor);
    }
}

function createObstacle(z) {
    const isCar = Math.random() > 0.5;
    let obs = new THREE.Group();

    if (isCar) {
        const geo = new THREE.BoxGeometry(2.2, 1, 4.5);
        const mat = new THREE.MeshStandardMaterial({ color: 0xF472B6, roughness: 0.3 });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.y = 0.7;
        obs.add(mesh);
    } else {
        const geo = new THREE.BoxGeometry(3.5, 1.2, 1);
        const mat = new THREE.MeshStandardMaterial({ color: 0xFFD84D, roughness: 0.2 });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.y = 0.6;
        obs.add(mesh);
    }

    const lanes = [-7, 0, 7];
    const laneX = lanes[Math.floor(Math.random() * lanes.length)];
    obs.position.set(laneX, 0, z);
    scene.add(obs);
    obstacles.push(obs);
}

function createCoin(z) {
    const geo = new THREE.CylinderGeometry(0.8, 0.8, 0.2, 16);
    const mat = new THREE.MeshBasicMaterial({ color: 0xFFD84D });
    const coin = new THREE.Mesh(geo, mat);
    coin.rotation.x = Math.PI / 2;

    const lanes = [-7, 0, 7];
    const laneX = lanes[Math.floor(Math.random() * lanes.length)];
    coin.position.set(laneX, 1.2, z);
    scene.add(coin);
    coins.push(coin);
}

function setupEvents() {
    window.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = true;
        if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = true;
        if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') keys.forward = true;
        if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') keys.backward = true;
    });

    window.addEventListener('keyup', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
        if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
        if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') keys.forward = false;
        if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') keys.backward = false;
    });
}

function startGame() {
    gameState = 'PLAYING';
    score = 0;
    speed = 120;
    carX = 0;
    worldZ = 0;
    if (car) car.position.x = 0;

    obstacles.forEach(o => scene.remove(o));
    coins.forEach(c => scene.remove(c));
    obstacles = [];
    coins = [];

    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('garage-screen').classList.add('hidden');
    document.getElementById('gameover-screen').classList.add('hidden');
    document.getElementById('pause-screen').classList.add('hidden');
    document.getElementById('hud').classList.remove('hidden');
    document.getElementById('in-game-top').classList.remove('hidden');

    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        document.getElementById('mobile-controls').classList.remove('hidden');
    }
}

function pauseGame() {
    if (gameState !== 'PLAYING') return;
    gameState = 'PAUSED';
    document.getElementById('pause-screen').classList.remove('hidden');
}

function resumeGame() {
    if (gameState !== 'PAUSED') return;
    gameState = 'PLAYING';
    document.getElementById('pause-screen').classList.add('hidden');
}

function returnToMenu() {
    gameState = 'START';
    document.getElementById('pause-screen').classList.add('hidden');
    document.getElementById('gameover-screen').classList.add('hidden');
    document.getElementById('hud').classList.add('hidden');
    document.getElementById('in-game-top').classList.add('hidden');
    document.getElementById('mobile-controls').classList.add('hidden');
    document.getElementById('start-screen').classList.remove('hidden');
    
    document.getElementById('menu-highscore').innerText = highscore;
    document.getElementById('menu-cash').innerText = cash;
}

function gameOver() {
    gameState = 'GAMEOVER';
    if (score > highscore) {
        highscore = Math.floor(score);
        localStorage.setItem('bro_highscore', highscore);
    }
    localStorage.setItem('bro_cash', cash);

    document.getElementById('hud').classList.add('hidden');
    document.getElementById('in-game-top').classList.add('hidden');
    document.getElementById('mobile-controls').classList.add('hidden');
    document.getElementById('gameover-screen').classList.remove('hidden');

    document.getElementById('final-score').innerText = Math.floor(score);
    document.getElementById('final-cash').innerText = cash;
    document.getElementById('final-highscore').innerText = highscore;
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

let clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), 0.1);

    if (gameState === 'PLAYING') {
        if (keys.forward) speed = Math.min(maxSpeed, speed + 35 * delta);
        else if (keys.backward) speed = Math.max(minSpeed, speed - 45 * delta);
        else {
            if (speed > 130) speed -= 12 * delta;
            if (speed < 130) speed += 12 * delta;
        }

        const steerSpeed = 16 * delta;
        if (keys.left) {
            carX -= steerSpeed;
            car.rotation.z = Math.min(car.rotation.z + 2 * delta, 0.25);
        } else if (keys.right) {
            carX += steerSpeed;
            car.rotation.z = Math.max(car.rotation.z - 2 * delta, -0.25);
        } else {
            car.rotation.z *= 0.85;
        }

        carX = Math.max(-maxRoadOffset, Math.min(maxRoadOffset, carX));
        car.position.x = carX;

        const moveDistance = (speed / 3.6) * delta;
        worldZ += moveDistance;
        score += moveDistance * 0.6;

        document.getElementById('score-val').innerText = Math.floor(score);
        document.getElementById('speed-val').innerText = Math.floor(speed);
        document.getElementById('cash-val').innerText = cash;

        if (worldZ > segmentLength) {
            worldZ -= segmentLength;
            createRoadSegmentHelper(totalSegments * segmentLength);
            cleanupWorld();
        }

        const shift = moveDistance;
        obstacles.forEach(o => o.position.z -= shift);
        coins.forEach(c => {
            c.position.z -= shift;
            c.rotation.y += 3 * delta;
        });
        roadSegments.forEach(r => r.position.z -= shift);

        checkCollisions();
    }

    renderer.render(scene, camera);
}

function cleanupWorld() {
    obstacles = obstacles.filter(obs => {
        if (obs.position.z < -20) {
            scene.remove(obs);
            return false;
        }
        return true;
    });

    coins = coins.filter(coin => {
        if (coin.position.z < -20) {
            scene.remove(coin);
            return false;
        }
        return true;
    });

    roadSegments = roadSegments.filter(seg => {
        if (seg.position.z < -30) {
            scene.remove(seg);
            return false;
        }
        return true;
    });
}

function checkCollisions() {
    const carBox = new THREE.Box3().setFromObject(car);

    for (let i = 0; i < obstacles.length; i++) {
        const obsBox = new THREE.Box3().setFromObject(obstacles[i]);
        if (carBox.intersectsBox(obsBox)) {
            gameOver();
            return;
        }
    }

    for (let i = coins.length - 1; i >= 0; i--) {
        const coin = coins[i];
        const coinBox = new THREE.Box3().setFromObject(coin);
        if (carBox.intersectsBox(coinBox)) {
            scene.remove(coin);
            coins.splice(i, 1);
            cash += 50;
            score += 200;
            document.getElementById('cash-val').innerText = cash;
        }
    }
}