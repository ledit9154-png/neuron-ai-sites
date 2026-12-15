/**
 * NEON CITY RUSH — 3D Cyberpunk Street Racing Game Engine
 * Three.js + WebGL implementation
 */

// Game State Management
const GameState = {
    MAIN_MENU: 'main',
    GARAGE: 'garage',
    TRACKS: 'tracks',
    SETTINGS: 'settings',
    PLAYING: 'playing',
    PAUSED: 'paused',
    GAMEOVER: 'gameover'
};

let currentState = GameState.MAIN_MENU;

// Configuration & Settings
const config = {
    graphicsQuality: 'medium',
    bloom: true,
    shadows: true,
    selectedCar: 0,
    selectedTrack: 0
};

// Three.js Core Variables
let scene, camera, renderer, clock;
let worldGroup, carsGroup, obstaclesGroup, trackGroup, particlesGroup;
let playerCar = null;
let aiCars = [];
let trackMesh = null;

// Gameplay Variables
let currentLap = 1;
let totalLaps = 3;
let raceTime = 0;
let isRaceStarted = false;

// Physics & Controls
let keys = { ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false, KeyW: false, KeyS: false, KeyA: false, KeyD: false, ShiftLeft: false, Space: false };
let touchState = { left: false, right: false, gas: false, brake: false, nitro: false };

const carSpecs = [
    { name: 'VORTEX GT', speed: 140, accel: 50, handling: 4.0, color: 0x00f3ff },
    { name: 'CYBER PHANTOM', speed: 170, accel: 65, handling: 3.5, color: 0xff0055 },
    { name: 'NEON STALKER', speed: 155, accel: 75, handling: 4.2, color: 0x9d00ff }
];

// Initialize Application
window.addEventListener('DOMContentLoaded', () => {
    initThree();
    initUI();
    initEvents();
    animate(0);
});

// Initialize Three.js Scene
function initThree() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080b18);
    scene.fog = new THREE.FogExp2(0x080b18, 0.012);

    camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.5, 1000);
    camera.position.set(0, 5, -12);

    renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('webgl-canvas'), antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = config.shadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    clock = new THREE.Clock();

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x223355, 1.5);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x00f3ff, 1.0);
    dirLight.position.set(50, 120, 50);
    dirLight.castShadow = config.shadows;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    // Groups
    worldGroup = new THREE.Group();
    carsGroup = new THREE.Group();
    obstaclesGroup = new THREE.Group();
    trackGroup = new THREE.Group();
    particlesGroup = new THREE.Group();

    scene.add(worldGroup);
    scene.add(carsGroup);
    scene.add(obstaclesGroup);
    scene.add(trackGroup);
    scene.add(particlesGroup);

    buildCityEnvironment();
}

// Build Cyberpunk City World
function buildCityEnvironment() {
    // Ground Road Grid
    const roadGeo = new THREE.PlaneGeometry(60, 1000);
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x111625, roughness: 0.4, metalness: 0.6 });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.receiveShadow = true;
    trackGroup.add(road);

    // Road Center Markings
    const lineGeo = new THREE.PlaneGeometry(0.8, 1000);
    const lineMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });
    const centerLine = new THREE.Mesh(lineGeo, lineMat);
    centerLine.rotation.x = -Math.PI / 2;
    centerLine.position.y = 0.05;
    trackGroup.add(centerLine);

    // Side Neon Lanes
    const laneGeo = new THREE.PlaneGeometry(0.5, 1000);
    const laneMat = new THREE.MeshBasicMaterial({ color: 0xff0055 });
    const leftLane = new THREE.Mesh(laneGeo, laneMat);
    leftLane.rotation.x = -Math.PI / 2;
    leftLane.position.set(-25, 0.06, 0);
    trackGroup.add(leftLane);

    const rightLane = new THREE.Mesh(laneGeo, laneMat);
    rightLane.rotation.x = -Math.PI / 2;
    rightLane.position.set(25, 0.06, 0);
    trackGroup.add(rightLane);

    // Procedural Skyscrapers along the road
    const buildingColors = [0x9d00ff, 0x00f3ff, 0xff0055, 0x3b82f6];
    for (let i = -450; i <= 450; i += 35) {
        if (Math.abs(i) < 30) continue;
        createSkyscraper(-45, i, buildingColors[Math.floor(Math.random() * buildingColors.length)]);
        createSkyscraper(45, i, buildingColors[Math.floor(Math.random() * buildingColors.length)]);
    }
}

function createSkyscraper(x, z, neonColor) {
    const width = 16 + Math.random() * 14;
    const height = 70 + Math.random() * 120;
    const depth = 16 + Math.random() * 14;

    const geo = new THREE.BoxGeometry(width, height, depth);
    const mat = new THREE.MeshStandardMaterial({ color: 0x0d1222, roughness: 0.2, metalness: 0.8 });
    const building = new THREE.Mesh(geo, mat);
    building.position.set(x + (x > 0 ? width/2 : -width/2), height / 2, z);
    building.castShadow = config.shadows;
    building.receiveShadow = true;
    worldGroup.add(building);

    // Neon trim edges
    const edgeGeo = new THREE.EdgesGeometry(geo);
    const edgeMat = new THREE.LineBasicMaterial({ color: neonColor });
    const neonEdges = new THREE.LineSegments(edgeGeo, edgeMat);
    neonEdges.position.copy(building.position);
    worldGroup.add(neonEdges);
}

// Create Detailed Sports Car
function createCar(spec, isPlayer = false) {
    const carGroup = new THREE.Group();

    // Body Chassis
    const bodyGeo = new THREE.BoxGeometry(2.0, 0.7, 4.2);
    const bodyMat = new THREE.MeshStandardMaterial({ color: spec.color, roughness: 0.2, metalness: 0.9 });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 0.6;
    body.castShadow = config.shadows;
    carGroup.add(body);

    // Cabin Roof
    const roofGeo = new THREE.BoxGeometry(1.5, 0.5, 2.0);
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x050811, roughness: 0.1, metalness: 0.9 });
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.set(0, 1.1, -0.2);
    roof.castShadow = config.shadows;
    carGroup.add(roof);

    // Headlights / Taillights
    const lightGeo = new THREE.BoxGeometry(0.4, 0.15, 0.1);
    const headMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xff0055 });

    const leftHead = new THREE.Mesh(lightGeo, headMat);
    leftHead.position.set(-0.7, 0.6, 2.1);
    carGroup.add(leftHead);

    const rightHead = new THREE.Mesh(lightGeo, headMat);
    rightHead.position.set(0.7, 0.6, 2.1);
    carGroup.add(rightHead);

    const leftTail = new THREE.Mesh(lightGeo, tailMat);
    leftTail.position.set(-0.7, 0.6, -2.1);
    carGroup.add(leftTail);

    const rightTail = new THREE.Mesh(lightGeo, tailMat);
    rightTail.position.set(0.7, 0.6, -2.1);
    carGroup.add(rightTail);

    // Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 16);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 });

    const wheels = [];
    const wheelPositions = [
        [-1.1, 0.4, 1.4], [1.1, 0.4, 1.4],
        [-1.1, 0.4, -1.4], [1.1, 0.4, -1.4]
    ];

    wheelPositions.forEach(pos => {
        const wheel = new THREE.Mesh(wheelGeo, wheelMat);
        wheel.position.set(...pos);
        wheel.castShadow = config.shadows;
        carGroup.add(wheel);
        wheels.push(wheel);
    });

    // Neon Underglow
    const underglowLight = new THREE.PointLight(spec.color, 2.5, 8);
    underglowLight.position.set(0, 0.2, 0);
    carGroup.add(underglowLight);

    carGroup.userData = {
        spec: spec,
        speed: 0,
        maxSpeed: spec.speed,
        accel: spec.accel,
        handling: spec.handling,
        nitro: 100,
        wheels: wheels
    };

    carsGroup.add(carGroup);
    return carGroup;
}

// Spawn Player and AI Racers
function setupRace() {
    while (carsGroup.children.length > 0) {
        carsGroup.remove(carsGroup.children[0]);
    }

    const spec = carSpecs[config.selectedCar];
    playerCar = createCar(spec, true);
    playerCar.position.set(0, 0, 380);

    // AI Opponents
    aiCars = [];
    for (let i = 0; i < 3; i++) {
        const aiSpec = carSpecs[(config.selectedCar + i + 1) % carSpecs.length];
        const ai = createCar(aiSpec, false);
        ai.position.set((i - 1) * 4.0, 0, 350 - (i * 25));
        aiCars.push(ai);
    }

    currentLap = 1;
    raceTime = 0;
    isRaceStarted = true;
}

// UI Management & Event Handlers
function initUI() {
    const screens = document.querySelectorAll('.screen, .modal-screen');

    function showScreen(screenId) {
        screens.forEach(s => s.classList.remove('active'));
        if (screenId) {
            const target = document.getElementById(screenId);
            if (target) target.classList.add('active');
        }
    }

    document.getElementById('btn-play').addEventListener('click', () => {
        showScreen('screen-tracks');
        currentState = GameState.TRACKS;
    });

    document.getElementById('btn-garage').addEventListener('click', () => {
        showScreen('screen-garage');
        currentState = GameState.GARAGE;
    });

    document.getElementById('btn-tracks').addEventListener('click', () => {
        showScreen('screen-tracks');
        currentState = GameState.TRACKS;
    });

    document.getElementById('btn-settings').addEventListener('click', () => {
        showScreen('screen-settings');
        currentState = GameState.SETTINGS;
    });

    document.querySelectorAll('.back-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            showScreen('screen-main');
            currentState = GameState.MAIN_MENU;
        });
    });

    // Garage selection
    document.querySelectorAll('.car-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.car-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            config.selectedCar = parseInt(card.dataset.car);
            const spec = carSpecs[config.selectedCar];
            document.getElementById('selected-car-name').textContent = spec.name;
        });
    });

    document.getElementById('btn-select-car').addEventListener('click', () => {
        showScreen('screen-tracks');
        currentState = GameState.TRACKS;
    });

    // Tracks selection -> Start Game
    document.querySelectorAll('.track-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.track-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            config.selectedTrack = parseInt(card.dataset.track);
            
            showScreen('');
            document.getElementById('hud').classList.remove('hidden');
            currentState = GameState.PLAYING;
            setupRace();
        });
    });

    // Pause & Modals
    document.getElementById('pause-btn').addEventListener('click', () => {
        if (currentState === GameState.PLAYING) {
            currentState = GameState.PAUSED;
            document.getElementById('screen-pause').classList.add('active');
        }
    });

    document.getElementById('btn-resume').addEventListener('click', () => {
        document.getElementById('screen-pause').classList.remove('active');
        currentState = GameState.PLAYING;
    });

    document.getElementById('btn-restart').addEventListener('click', () => {
        document.getElementById('screen-pause').classList.remove('active');
        currentState = GameState.PLAYING;
        setupRace();
    });

    document.getElementById('btn-mainmenu').addEventListener('click', () => {
        document.getElementById('screen-pause').classList.remove('active');
        document.getElementById('hud').classList.add('hidden');
        showScreen('screen-main');
        currentState = GameState.MAIN_MENU;
    });

    document.getElementById('btn-go-restart').addEventListener('click', () => {
        document.getElementById('screen-gameover').classList.remove('active');
        currentState = GameState.PLAYING;
        setupRace();
    });

    document.getElementById('btn-go-menu').addEventListener('click', () => {
        document.getElementById('screen-gameover').classList.remove('active');
        document.getElementById('hud').classList.add('hidden');
        showScreen('screen-main');
        currentState = GameState.MAIN_MENU;
    });

    // Settings buttons
    document.querySelectorAll('.opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            config.graphicsQuality = btn.dataset.quality;
        });
    });

    document.getElementById('toggle-bloom').addEventListener('change', (e) => {
        config.bloom = e.target.checked;
    });

    document.getElementById('toggle-shadows').addEventListener('change', (e) => {
        config.shadows = e.target.checked;
        renderer.shadowMap.enabled = config.shadows;
    });
}

// Input Management
function initEvents() {
    window.addEventListener('keydown', (e) => {
        if (keys.hasOwnProperty(e.code)) keys[e.code] = true;
        if (e.code === 'KeyP' && currentState === GameState.PLAYING) {
            currentState = GameState.PAUSED;
            document.getElementById('screen-pause').classList.add('active');
        }
    });

    window.addEventListener('keyup', (e) => {
        if (keys.hasOwnProperty(e.code)) keys[e.code] = false;
    });

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Touch Control Bindings with preventDefault and passive: false support
    const bindTouch = (id, action) => {
        const el = document.getElementById(id);
        if (!el) return;
        const startHandler = (e) => { e.preventDefault(); touchState[action] = true; };
        const endHandler = (e) => { e.preventDefault(); touchState[action] = false; };

        el.addEventListener('touchstart', startHandler, { passive: false });
        el.addEventListener('touchend', endHandler, { passive: false });
        el.addEventListener('touchcancel', endHandler, { passive: false });
        el.addEventListener('mousedown', () => { touchState[action] = true; });
        el.addEventListener('mouseup', () => { touchState[action] = false; });
    };

    bindTouch('touch-left', 'left');
    bindTouch('touch-right', 'right');
    bindTouch('touch-gas', 'gas');
    bindTouch('touch-brake', 'brake');
    bindTouch('touch-nitro', 'nitro');
}

// Main Game Loop
function animate(timestamp) {
    requestAnimationFrame(animate);

    const dt = Math.min(clock.getDelta(), 0.1);

    if (currentState === GameState.PLAYING && isRaceStarted) {
        updateGame(dt);
    }

    renderer.render(scene, camera);
}

// Update Game Logic & Physics
function updateGame(dt) {
    raceTime += dt;

    const data = playerCar.userData;
    let throttle = 0;
    let steering = 0;

    // Keyboard Input
    if (keys.ArrowUp || keys.KeyW || touchState.gas) throttle = 1;
    if (keys.ArrowDown || keys.KeyS || touchState.brake) throttle = -1;
    if (keys.ArrowLeft || keys.KeyA || touchState.left) steering = 1;
    if (keys.ArrowRight || keys.KeyD || touchState.right) steering = -1;

    // Nitro boost
    const isNitro = (keys.ShiftLeft || touchState.nitro) && data.nitro > 0;
    if (isNitro) {
        data.nitro = Math.max(0, data.nitro - dt * 35);
        throttle *= 1.8;
    } else {
        data.nitro = Math.min(100, data.nitro + dt * 12);
    }

    // Car Physics
    if (throttle > 0) {
        data.speed = Math.min(data.maxSpeed * (isNitro ? 1.5 : 1), data.speed + data.accel * dt);
    } else if (throttle < 0) {
        data.speed = Math.max(-40, data.speed - data.accel * dt);
    } else {
        data.speed *= 0.985; // Friction
    }

    // Steering & Rotation
    if (Math.abs(data.speed) > 1) {
        playerCar.rotation.y += steering * (data.speed / data.maxSpeed) * data.handling * dt;
    }

    // Move Player
    const forward = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), playerCar.rotation.y);
    playerCar.position.addScaledVector(forward, data.speed * dt);

    // Track boundary clamping
    playerCar.position.x = Math.max(-26, Math.min(26, playerCar.position.x));

    // Infinite looping city road & Lap counting
    if (playerCar.position.z < -450) {
        playerCar.position.z = 450;
        currentLap++;
        if (currentLap > totalLaps) {
            finishRace(true);
        }
    } else if (playerCar.position.z > 450) {
        playerCar.position.z = -450;
    }

    // Rotate Wheels
    data.wheels.forEach(wheel => {
        wheel.rotation.x += data.speed * dt * 0.25;
    });

    // AI Cars Movement
    aiCars.forEach((ai) => {
        const aiData = ai.userData;
        aiData.speed = aiData.maxSpeed * 0.82;
        ai.position.z -= aiData.speed * dt;
        if (ai.position.z < -450) ai.position.z = 450;
    });

    // Camera Follow with smooth damping
    const targetCamPos = new THREE.Vector3(
        playerCar.position.x * 0.5,
        playerCar.position.y + 4.5,
        playerCar.position.z - 11
    );
    camera.position.lerp(targetCamPos, 0.15);
    camera.lookAt(playerCar.position.clone().add(new THREE.Vector3(0, 1, 4)));

    updateHUD(data);
    updateMinimap();
}

// Update HUD Elements
function updateHUD(data) {
    document.getElementById('hud-speed').textContent = Math.round(Math.abs(data.speed) * 3.6);
    document.getElementById('hud-rpm').style.width = `${(Math.abs(data.speed) / data.maxSpeed) * 100}%`;
    document.getElementById('hud-nitro').style.width = `${data.nitro}%`;
    document.getElementById('hud-lap').textContent = `${currentLap}/${totalLaps}`;

    const mins = Math.floor(raceTime / 60).toString().padStart(2, '0');
    const secs = (raceTime % 60).toFixed(2).padStart(5, '0');
    document.getElementById('hud-time').textContent = `${mins}:${secs}`;
}

// Minimap Radar
function updateMinimap() {
    const canvas = document.getElementById('minimap');
    if (!canvas || !playerCar) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw road
    ctx.fillStyle = '#161622';
    ctx.fillRect(45, 0, 30, 120);

    // Draw player
    const playerYMap = 60 - (playerCar.position.z / 450) * 50;
    ctx.fillStyle = '#00f3ff';
    ctx.beginPath();
    ctx.arc(60, playerYMap, 4, 0, Math.PI * 2);
    ctx.fill();

    // Draw AI
    aiCars.forEach(ai => {
        const aiYMap = 60 - (ai.position.z / 450) * 50;
        ctx.fillStyle = '#ff0055';
        ctx.beginPath();
        ctx.arc(60 + (ai.position.x / 26) * 15, aiYMap, 3, 0, Math.PI * 2);
        ctx.fill();
    });
}

// Finish Race
function finishRace(isVictory) {
    currentState = GameState.GAMEOVER;
    document.getElementById('hud').classList.add('hidden');
    const goScreen = document.getElementById('screen-gameover');
    goScreen.classList.add('active');

    document.getElementById('go-title').textContent = isVictory ? 'ПОБЕДА!' : 'ГОНКА ОКОНЧЕНА';
    document.getElementById('res-pos').textContent = isVictory ? '1' : '4';
    document.getElementById('res-time').textContent = document.getElementById('hud-time').textContent;
    document.getElementById('res-score').textContent = Math.round(15000 - raceTime * 50);
}