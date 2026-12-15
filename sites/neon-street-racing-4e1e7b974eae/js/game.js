/**
 * NEON STREET RACING - 3D Three.js Arcade Game Engine
 * Lead Engineer & Game Architect
 */

// Game State Management
const GameState = {
    MENU: 'MENU',
    GARAGE: 'GARAGE',
    SETTINGS: 'SETTINGS',
    RACING: 'RACING',
    PAUSED: 'PAUSED',
    RESULT: 'RESULT'
};

let currentState = GameState.MENU;

// Player Stats & Progression
let playerProgress = {
    money: 15000,
    highscore: 999.0,
    selectedCar: 0,
    upgrades: {
        engine: 1,
        nitro: 1,
        handling: 1
    }
};

// Car Models Data
const carsData = [
    { name: "CYBER SPECTRE GT", speed: 1.0, accel: 1.0, handling: 1.0, color: 0x00f0ff },
    { name: "NEON VIPER V12", speed: 1.25, accel: 1.15, handling: 0.9, color: 0xff007f },
    { name: "SPECTRAL PHANTOM", speed: 1.1, accel: 1.3, handling: 1.2, color: 0x39ff14 }
];

// Three.js Core Variables
let scene, camera, renderer;
let cityGroup, roadGroup;
let playerCarMesh = null;
let aiCars = [];
let obstacles = [];

// Physics & Controls
let carPhysics = {
    speed: 0,
    maxSpeed: 1.8,
    acceleration: 0.015,
    braking: 0.04,
    deceleration: 0.008,
    turnSpeed: 0.03,
    nitroLevel: 100,
    isNitroActive: false,
    posX: 0,
    posZ: 0
};

let input = {
    forward: false,
    backward: false,
    left: false,
    right: false,
    nitro: false
};

// Race Timer & Scoring
let raceTimer = 0;
let raceActive = false;
let totalRaceDistance = 3500;
let currentDistanceCovered = 0;

// Initialization
window.addEventListener('DOMContentLoaded', () => {
    initThree();
    initUIEvents();
    setupInputListeners();
    loadSavedData();
    requestAnimationFrame(gameLoop);
});

// Initialize Three.js World with Error Fallback
function initThree() {
    const canvas = document.getElementById('game-canvas');
    try {
        scene = new THREE.Scene();
        scene.background = new THREE.Color(0x050814);
        scene.fog = new THREE.FogExp2(0x050814, 0.012);

        camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: "high-performance" });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
    } catch (e) {
        console.error('WebGL Initialization failed:', e);
        alert('WebGL не поддерживается вашим устройством или браузером.');
        return;
    }

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x1a233a, 1.5);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x00f0ff, 1.2);
    dirLight.position.set(50, 100, 50);
    scene.add(dirLight);

    // Build Environment
    buildCityEnvironment();
    createPlayerCar(playerProgress.selectedCar);

    window.addEventListener('resize', onWindowResize);
}

// Build Procedural Cyberpunk City, Track & Obstacles
function buildCityEnvironment() {
    roadGroup = new THREE.Group();
    scene.add(roadGroup);

    // Multi-lane Highway
    const roadGeo = new THREE.PlaneGeometry(32, 5000);
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, -0.05, -2000);
    roadGroup.add(road);

    // Glowing Road Markings
    const lineGeo = new THREE.PlaneGeometry(0.6, 5000);
    const lineMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const centerLine = new THREE.Mesh(lineGeo, lineMat);
    centerLine.rotation.x = -Math.PI / 2;
    centerLine.position.set(0, 0.02, -2000);
    roadGroup.add(centerLine);

    // Skyscrapers on both sides
    cityGroup = new THREE.Group();
    scene.add(cityGroup);

    const buildingMat = new THREE.MeshStandardMaterial({ color: 0x090d1f, roughness: 0.5 });
    const neonColors = [0x00f0ff, 0xff007f, 0x39ff14, 0x9333ea];

    for (let i = 0; i < 70; i++) {
        const width = 15 + Math.random() * 20;
        const height = 60 + Math.random() * 140;
        const depth = 15 + Math.random() * 20;

        const bGeo = new THREE.BoxGeometry(width, height, depth);
        const building = new THREE.Mesh(bGeo, buildingMat);

        const zPos = -i * 70;
        const xPos = (i % 2 === 0) ? 35 + Math.random() * 25 : -35 - Math.random() * 25;
        building.position.set(xPos, height / 2, zPos);
        cityGroup.add(building);

        // Neon strip on building
        if (Math.random() > 0.4) {
            const neonMat = new THREE.MeshBasicMaterial({ color: neonColors[Math.floor(Math.random() * neonColors.length)] });
            const stripGeo = new THREE.BoxGeometry(width + 0.2, 1.5, depth + 0.2);
            const strip = new THREE.Mesh(stripGeo, neonMat);
            strip.position.set(xPos, height * (0.3 + Math.random() * 0.5), zPos);
            cityGroup.add(strip);
        }
    }

    // Populate traffic obstacles / AI rival cars
    const obstacleGeo = new THREE.BoxGeometry(2.0, 0.9, 4.2);
    const obsMat = new THREE.MeshStandardMaterial({ color: 0xff0055, metalness: 0.6, roughness: 0.3 });
    
    for (let i = 5; i < 50; i += 3) {
        const obstacle = new THREE.Mesh(obstacleGeo, obsMat);
        const laneX = (Math.random() > 0.5 ? 1 : -1) * (4 + Math.random() * 6);
        const zCoord = -i * 80;
        obstacle.position.set(laneX, 0.45, zCoord);
        scene.add(obstacle);
        obstacles.push(obstacle);
    }
}

// Create 3D Sports Car Model
function createPlayerCar(carIndex) {
    if (playerCarMesh) scene.remove(playerCarMesh);

    const carData = carsData[carIndex];
    playerCarMesh = new THREE.Group();

    // Chassis
    const bodyGeo = new THREE.BoxGeometry(2.2, 0.8, 4.6);
    const bodyMat = new THREE.MeshStandardMaterial({ color: carData.color, metalness: 0.8, roughness: 0.2 });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 0.6;
    playerCarMesh.add(body);

    // Cabin
    const cabinGeo = new THREE.BoxGeometry(1.6, 0.6, 2.2);
    const cabinMat = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.9, roughness: 0.1 });
    const cabin = new THREE.Mesh(cabinGeo, cabinMat);
    cabin.position.set(0, 1.2, -0.2);
    playerCarMesh.add(cabin);

    // Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.4, 16);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111 });
    
    const wheelPositions = [
        [-1.2, 0.4, 1.5], [1.2, 0.4, 1.5],
        [-1.2, 0.4, -1.5], [1.2, 0.4, -1.5]
    ];

    wheelPositions.forEach(pos => {
        const wheel = new THREE.Mesh(wheelGeo, wheelMat);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(...pos);
        playerCarMesh.add(wheel);
    });

    // Headlights (Glowing)
    const lightMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const hlGeo = new THREE.BoxGeometry(0.4, 0.2, 0.1);
    
    const hl1 = new THREE.Mesh(hlGeo, lightMat);
    hl1.position.set(-0.8, 0.6, 2.31);
    playerCarMesh.add(hl1);

    const hl2 = new THREE.Mesh(hlGeo, lightMat);
    hl2.position.set(0.8, 0.6, 2.31);
    playerCarMesh.add(hl2);

    scene.add(playerCarMesh);
    playerCarMesh.position.set(0, 0, 0);
}

// UI Management & Event Handlers
function initUIEvents() {
    document.getElementById('btn-start-race').addEventListener('click', startRace);
    document.getElementById('btn-garage').addEventListener('click', () => switchScreen('garage-screen'));
    document.getElementById('btn-settings').addEventListener('click', () => switchScreen('settings-screen'));
    
    document.getElementById('btn-close-garage').addEventListener('click', () => switchScreen('main-menu'));
    document.getElementById('btn-close-settings').addEventListener('click', () => switchScreen('main-menu'));
    
    document.getElementById('btn-pause').addEventListener('click', pauseGame);
    document.getElementById('btn-resume').addEventListener('click', resumeGame);
    document.getElementById('btn-restart').addEventListener('click', restartRace);
    document.getElementById('btn-exit-menu').addEventListener('click', goToMainMenu);

    document.getElementById('btn-next-race').addEventListener('click', goToMainMenu);
    document.getElementById('btn-res-garage').addEventListener('click', () => { switchScreen('garage-screen'); });
    document.getElementById('btn-res-menu').addEventListener('click', goToMainMenu);

    // Garage car selection
    document.getElementById('next-car').addEventListener('click', () => changeCar(1));
    document.getElementById('prev-car').addEventListener('click', () => changeCar(-1));

    // Upgrades
    document.getElementById('buy-engine').addEventListener('click', () => buyUpgrade('engine', 5000));
    document.getElementById('buy-nitro').addEventListener('click', () => buyUpgrade('nitro', 4000));
    document.getElementById('buy-handling').addEventListener('click', () => buyUpgrade('handling', 3500));

    // Mobile Touch Listeners
    bindTouchButton('touch-left', 'left');
    bindTouchButton('touch-right', 'right');
    bindTouchButton('touch-gas', 'forward');
    bindTouchButton('touch-brake', 'backward');
    bindTouchButton('touch-nitro', 'nitro');
}

function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('hud').classList.remove('active');

    if (screenId === 'hud') {
        document.getElementById('hud').classList.add('active');
    } else {
        document.getElementById(screenId).classList.add('active');
    }
}

function startRace() {
    currentState = GameState.RACING;
    switchScreen('hud');
    raceTimer = 0;
    currentDistanceCovered = 0;
    carPhysics.speed = 0;
    carPhysics.posX = 0;
    carPhysics.posZ = 0;
    carPhysics.nitroLevel = 100;
    raceActive = true;
}

function pauseGame() {
    if (currentState === GameState.RACING) {
        currentState = GameState.PAUSED;
        document.getElementById('pause-screen').classList.add('active');
    }
}

function resumeGame() {
    if (currentState === GameState.PAUSED) {
        currentState = GameState.RACING;
        document.getElementById('pause-screen').classList.remove('active');
    }
}

function restartRace() {
    document.getElementById('pause-screen').classList.remove('active');
    document.getElementById('result-screen').classList.remove('active');
    startRace();
}

function goToMainMenu() {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('main-menu').classList.add('active');
    document.getElementById('hud').classList.remove('active');
    currentState = GameState.MENU;
    updateMenuStats();
}

function finishRace(won) {
    raceActive = false;
    currentState = GameState.RESULT;
    
    const timeFormatted = formatTime(raceTimer);
    const prize = 3500 * playerProgress.upgrades.engine;
    playerProgress.money += prize;

    let isNewRecord = false;
    if (raceTimer < playerProgress.highscore) {
        playerProgress.highscore = raceTimer;
        isNewRecord = true;
    }

    document.getElementById('res-time').innerText = timeFormatted;
    document.getElementById('res-money').innerText = `+$${prize.toLocaleString()}`;
    document.getElementById('res-record-msg').style.display = isNewRecord ? 'block' : 'none';
    document.getElementById('result-screen').classList.add('active');

    saveSavedData();
}

function changeCar(dir) {
    playerProgress.selectedCar = (playerProgress.selectedCar + dir + carsData.length) % carsData.length;
    const car = carsData[playerProgress.selectedCar];
    document.getElementById('car-name').innerText = car.name;
    document.getElementById('car-index-indicator').innerText = `${playerProgress.selectedCar + 1} / ${carsData.length}`;
    createPlayerCar(playerProgress.selectedCar);
}

function buyUpgrade(type, cost) {
    if (playerProgress.money >= cost) {
        playerProgress.money -= cost;
        playerProgress.upgrades[type]++;
        document.getElementById(`lvl-${type}`).innerText = `Уровень ${playerProgress.upgrades[type]}`;
        updateMenuStats();
        saveSavedData();
    } else {
        alert('Недостаточно кредитов в банке!');
    }
}

function updateMenuStats() {
    document.getElementById('menu-money').innerText = `$${playerProgress.money.toLocaleString()}`;
    document.getElementById('menu-highscore').innerText = playerProgress.highscore === 999.0 ? '00:00.00' : formatTime(playerProgress.highscore);
}

function formatTime(sec) {
    const mins = Math.floor(sec / 60);
    const secs = (sec % 60).toFixed(2);
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Input setup
function setupInputListeners() {
    window.addEventListener('keydown', (e) => {
        if (e.key === 'w' || e.key === 'ArrowUp') input.forward = true;
        if (e.key === 's' || e.key === 'ArrowDown') input.backward = true;
        if (e.key === 'a' || e.key === 'ArrowLeft') input.left = true;
        if (e.key === 'd' || e.key === 'ArrowRight') input.right = true;
        if (e.key === 'Shift' || e.key === 'n') input.nitro = true;
    });

    window.addEventListener('keyup', (e) => {
        if (e.key === 'w' || e.key === 'ArrowUp') input.forward = false;
        if (e.key === 's' || e.key === 'ArrowDown') input.backward = false;
        if (e.key === 'a' || e.key === 'ArrowLeft') input.left = false;
        if (e.key === 'd' || e.key === 'ArrowRight') input.right = false;
        if (e.key === 'Shift' || e.key === 'n') input.nitro = false;
    });
}

function bindTouchButton(id, actionKey) {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener('touchstart', (e) => { e.preventDefault(); input[actionKey] = true; }, {passive: false});
    btn.addEventListener('touchend', (e) => { e.preventDefault(); input[actionKey] = false; }, {passive: false});
    btn.addEventListener('mousedown', () => { input[actionKey] = true; });
    btn.addEventListener('mouseup', () => { input[actionKey] = false; });
}

function onWindowResize() {
    if (!camera || !renderer) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Game Loop & Physics
let clock = new THREE.Clock();

function gameLoop() {
    requestAnimationFrame(gameLoop);

    const delta = Math.min(clock.getDelta(), 0.1);

    if (currentState === GameState.RACING && raceActive) {
        updateRacingPhysics(delta);
        updateHUD();
    } else if (currentState === GameState.MENU) {
        // Rotate preview car in showroom
        if (playerCarMesh) {
            playerCarMesh.rotation.y += delta * 0.5;
        }
    }

    if (renderer && scene && camera) {
        renderer.render(scene, camera);
    }
}

function updateRacingPhysics(delta) {
    raceTimer += delta;

    const carProps = carsData[playerProgress.selectedCar];
    const upgradeBoost = 1 + (playerProgress.upgrades.engine - 1) * 0.15;
    const maxPossibleSpeed = carPhysics.maxSpeed * carProps.speed * upgradeBoost;

    // Acceleration / Braking
    if (input.forward) {
        carPhysics.speed += carPhysics.acceleration * carProps.accel;
    } else if (input.backward) {
        carPhysics.speed -= carPhysics.braking;
    } else {
        carPhysics.speed -= carPhysics.deceleration;
    }

    // Nitro Boost
    const nitroCapacityMult = 1 + (playerProgress.upgrades.nitro - 1) * 0.25;
    if (input.nitro && carPhysics.nitroLevel > 0) {
        carPhysics.isNitroActive = true;
        carPhysics.speed += 0.04;
        carPhysics.nitroLevel -= delta * (35 / nitroCapacityMult);
        if (carPhysics.nitroLevel < 0) carPhysics.nitroLevel = 0;
    } else {
        carPhysics.isNitroActive = false;
        if (carPhysics.nitroLevel < 100) {
            carPhysics.nitroLevel += delta * 15;
            if (carPhysics.nitroLevel > 100) carPhysics.nitroLevel = 100;
        }
    }

    carPhysics.speed = Math.max(0, Math.min(carPhysics.speed, maxPossibleSpeed * (carPhysics.isNitroActive ? 1.6 : 1.0)));

    // Steering with Handling upgrade
    const handlingBoost = 1 + (playerProgress.upgrades.handling - 1) * 0.25;
    if (input.left) {
        carPhysics.posX -= carPhysics.turnSpeed * handlingBoost;
        if (playerCarMesh) playerCarMesh.rotation.z = 0.18;
    } else if (input.right) {
        carPhysics.posX += carPhysics.turnSpeed * handlingBoost;
        if (playerCarMesh) playerCarMesh.rotation.z = -0.18;
    } else {
        if (playerCarMesh) playerCarMesh.rotation.z *= 0.8;
    }

    // Boundaries
    carPhysics.posX = Math.max(-12, Math.min(12, carPhysics.posX));

    // Movement forward
    carPhysics.posZ -= carPhysics.speed;
    currentDistanceCovered += carPhysics.speed * 10;

    if (playerCarMesh) {
        playerCarMesh.position.x = carPhysics.posX;
        playerCarMesh.position.z = carPhysics.posZ;

        // Obstacle collision detection
        obstacles.forEach(obs => {
            const distance = playerCarMesh.position.distanceTo(obs.position);
            if (distance < 2.0) {
                carPhysics.speed *= 0.3; // Collision penalty
            }
        });
    }

    // Camera Follow
    if (playerCarMesh) {
        camera.position.x = playerCarMesh.position.x * 0.5;
        camera.position.y = playerCarMesh.position.y + 3.5;
        camera.position.z = playerCarMesh.position.z + 8.5;
        camera.lookAt(playerCarMesh.position.x, playerCarMesh.position.y + 1, playerCarMesh.position.z - 5);
    }

    // Check Finish Line
    if (currentDistanceCovered >= totalRaceDistance) {
        finishRace(true);
    }
}

function updateHUD() {
    const speedKmH = Math.floor(carPhysics.speed * 160);
    document.getElementById('hud-speed').innerText = speedKmH;
    document.getElementById('hud-timer').innerText = formatTime(raceTimer);
    document.getElementById('nitro-fill').style.width = `${carPhysics.nitroLevel}%`;

    // Dynamic Position calculation
    let progressRatio = currentDistanceCovered / totalRaceDistance;
    let pos = 4 - Math.floor(progressRatio * 3);
    document.getElementById('hud-position').innerText = Math.max(1, pos);

    // Minimap rendering
    const mCanvas = document.getElementById('minimap-canvas');
    const mCtx = mCanvas.getContext('2d');
    mCtx.clearRect(0, 0, 120, 120);
    
    // Minimap track line
    mCtx.strokeStyle = '#00f0ff';
    mCtx.lineWidth = 4;
    mCtx.beginPath();
    mCtx.moveTo(60, 110);
    mCtx.lineTo(60, 10);
    mCtx.stroke();

    // Player dot
    let playerDotY = 110 - (progressRatio * 100);
    mCtx.fillStyle = '#ff007f';
    mCtx.beginPath();
    mCtx.arc(60, playerDotY, 5, 0, Math.PI * 2);
    mCtx.fill();
}

// LocalStorage Persistence
function saveSavedData() {
    try {
        localStorage.setItem('neon_racing_progress', JSON.stringify(playerProgress));
    } catch(e) {
        console.error('Failed to save progress:', e);
    }
}

function loadSavedData() {
    const saved = localStorage.getItem('neon_racing_progress');
    if (saved) {
        try {
            playerProgress = JSON.parse(saved);
            updateMenuStats();
            const car = carsData[playerProgress.selectedCar] || carsData[0];
            document.getElementById('car-name').innerText = car.name;
            document.getElementById('car-index-indicator').innerText = `${playerProgress.selectedCar + 1} / ${carsData.length}`;
            ['engine', 'nitro', 'handling'].forEach(type => {
                if (playerProgress.upgrades[type]) {
                    document.getElementById(`lvl-${type}`).innerText = `Уровень ${playerProgress.upgrades[type]}`;
                }
            });
        } catch(e) {
            console.error('Failed to parse saved data:', e);
        }
    }
}
