/**
 * NEON DISTRICT: OPEN WORLD RACING
 * Three.js 3D Game Engine Implementation with GLTFLoader and AnimationMixer support
 */

// Global Game State
const GameState = {
    currentScreen: 'loading',
    score: 0,
    credits: parseInt(localStorage.getItem('neon_credits')) || 5000,
    bestScore: parseInt(localStorage.getItem('neon_best')) || 0,
    selectedCarIndex: 0,
    graphicsQuality: 'medium',
    volume: 70,
    isPaused: false,
    isPlaying: false,
};

// Car Configurations with GLB reference assets and fallback procedural models
const CAR_SPECS = [
    { 
        name: 'VORTEX GT', 
        speed: 180, 
        acceleration: 1.2, 
        handling: 0.05, 
        color: 0x00d4ff, 
        price: 0, 
        modelUrl: 'assets/models/vortex_gt.glb' 
    },
    { 
        name: 'SPECTRE R', 
        speed: 220, 
        acceleration: 1.4, 
        handling: 0.045, 
        color: 0xff0055, 
        price: 10000, 
        modelUrl: 'assets/models/spectre_r.glb' 
    },
    { 
        name: 'NEON VIPER X', 
        speed: 260, 
        acceleration: 1.7, 
        handling: 0.06, 
        color: 0x795cff, 
        price: 25000, 
        modelUrl: 'assets/models/neon_viper.glb' 
    }
];

// Input Management
const Input = {
    forward: false,
    backward: false,
    left: false,
    right: false,
    handbrake: false,
};

// Three.js Core Variables
let scene, camera, renderer;
let playerCar = null;
let wheelMeshes = [];
let headlights = [];
let trafficCars = [];
let buildings = [];
let checkpoints = [];
let currentCheckpointIndex = 0;
let rainParticles = null;
let gltfLoader = null;
let carMixer = null;
let clock = new THREE.Clock();

// Physics / Car Dynamics
let carPhysics = {
    speed: 0,
    maxSpeed: 1.8,
    acceleration: 0.02,
    braking: 0.04,
    friction: 0.01,
    steering: 0,
    maxSteering: 0.04,
    angle: 0,
    posX: 0,
    posZ: 0
};

// Initialization
window.addEventListener('DOMContentLoaded', () => {
    initUI();
    initEngine();
});

function initUI() {
    document.getElementById('best-score').textContent = GameState.bestScore;
    document.getElementById('player-credits').textContent = GameState.credits;

    // Menu Buttons
    document.getElementById('btn-play').addEventListener('click', () => {
        startGame();
    });
    document.getElementById('btn-garage').addEventListener('click', () => {
        switchScreen('garage-screen');
    });
    document.getElementById('btn-settings').addEventListener('click', () => {
        switchScreen('settings-screen');
    });
    document.getElementById('btn-garage-back').addEventListener('click', () => {
        switchScreen('main-menu');
    });
    document.getElementById('btn-settings-back').addEventListener('click', () => {
        saveSettings();
        switchScreen('main-menu');
    });
    document.getElementById('btn-pause').addEventListener('click', () => {
        pauseGame();
    });
    document.getElementById('btn-resume').addEventListener('click', () => {
        resumeGame();
    });
    document.getElementById('btn-restart').addEventListener('click', () => {
        restartGame();
    });
    document.getElementById('btn-menu').addEventListener('click', () => {
        returnToMenu();
    });
    document.getElementById('btn-try-again').addEventListener('click', () => {
        restartGame();
    });
    document.getElementById('btn-gameover-menu').addEventListener('click', () => {
        returnToMenu();
    });

    // Garage selection cards
    const cards = document.querySelectorAll('.car-card');
    cards.forEach((card, index) => {
        card.addEventListener('click', () => {
            cards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            GameState.selectedCarIndex = index;
        });
    });
    document.getElementById('btn-select-car').addEventListener('click', () => {
        startGame();
    });

    // Keyboard Listeners
    window.addEventListener('keydown', (e) => handleKey(e, true));
    window.addEventListener('keyup', (e) => handleKey(e, false));

    // Mobile Touch Listeners
    setupTouchButton('btn-gas', 'forward');
    setupTouchButton('btn-brake', 'backward');
    setupTouchButton('btn-left', 'left');
    setupTouchButton('btn-right', 'right');
    setupTouchButton('btn-handbrake', 'handbrake');

    // Simulate loading progress
    let progress = 0;
    const interval = setInterval(() => {
        progress += 10;
        document.getElementById('progress-bar').style.width = progress + '%';
        if (progress >= 100) {
            clearInterval(interval);
            document.getElementById('loading-status').textContent = 'Готово!';
            setTimeout(() => {
                switchScreen('main-menu');
            }, 500);
        }
    }, 150);
}

function setupTouchButton(id, inputKey) {
    const btn = document.getElementById(id);
    if (!btn) return;
    const activate = (e) => { e.preventDefault(); Input[inputKey] = true; };
    const deactivate = (e) => { e.preventDefault(); Input[inputKey] = false; };
    btn.addEventListener('touchstart', activate, { passive: false });
    btn.addEventListener('touchend', deactivate, { passive: false });
    btn.addEventListener('touchcancel', deactivate, { passive: false });
    btn.addEventListener('mousedown', activate);
    btn.addEventListener('mouseup', deactivate);
}

function handleKey(e, isDown) {
    switch(e.code) {
        case 'KeyW':
        case 'ArrowUp':
            Input.forward = isDown;
            break;
        case 'KeyS':
        case 'ArrowDown':
            Input.backward = isDown;
            break;
        case 'KeyA':
        case 'ArrowLeft':
            Input.left = isDown;
            break;
        case 'KeyD':
        case 'ArrowRight':
            Input.right = isDown;
            break;
        case 'Space':
            Input.handbrake = isDown;
            break;
        case 'KeyP':
            if (isDown && GameState.isPlaying) {
                if (GameState.isPaused) resumeGame();
                else pauseGame();
            }
            break;
    }
}

function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    if (screenId) {
        document.getElementById(screenId).classList.add('active');
    }
    GameState.currentScreen = screenId || 'hud';
}

function saveSettings() {
    GameState.graphicsQuality = document.getElementById('setting-graphics').value;
    GameState.volume = document.getElementById('setting-volume').value;
}

// Three.js Engine Setup
function initEngine() {
    const container = document.getElementById('canvas-container');

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05050a);
    scene.fog = new THREE.FogExp2(0x05050a, 0.008);

    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);

    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Initialize GLTFLoader for 3D model parsing
    if (typeof THREE.GLTFLoader !== 'undefined') {
        gltfLoader = new THREE.GLTFLoader();
    }

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x112244, 1.5);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x00d4ff, 0.8);
    dirLight.position.set(100, 200, 100);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    scene.add(dirLight);

    buildCity();
    buildPlayerCar();
    buildTraffic();
    buildRain();

    window.addEventListener('resize', onWindowResize);
}

// Procedural Cyberpunk City Generator
function buildCity() {
    // Ground / Asphalt
    const groundGeo = new THREE.PlaneGeometry(2000, 2000);
    const groundMat = new THREE.MeshStandardMaterial({ 
        color: 0x111115,
        roughness: 0.4,
        metalness: 0.2
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Roads Grid & Neon Strips
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x1a1a24, roughness: 0.8 });
    const neonMatCyan = new THREE.MeshBasicMaterial({ color: 0x00d4ff });
    const neonMatPink = new THREE.MeshBasicMaterial({ color: 0xff0055 });

    for (let x = -800; x <= 800; x += 200) {
        const road = new THREE.Mesh(new THREE.PlaneGeometry(30, 2000), roadMat);
        road.rotation.x = -Math.PI / 2;
        road.position.set(x, 0.05, 0);
        road.receiveShadow = true;
        scene.add(road);

        // Street Neon Strip
        const strip = new THREE.Mesh(new THREE.PlaneGeometry(1, 2000), x % 400 === 0 ? neonMatCyan : neonMatPink);
        strip.rotation.x = -Math.PI / 2;
        strip.position.set(x - 14, 0.08, 0);
        scene.add(strip);
    }

    for (let z = -800; z <= 800; z += 200) {
        const road = new THREE.Mesh(new THREE.PlaneGeometry(2000, 30), roadMat);
        road.rotation.x = -Math.PI / 2;
        road.position.set(0, 0.05, z);
        road.receiveShadow = true;
        scene.add(road);
    }

    // Skyscrapers
    const buildingGeo = new THREE.BoxGeometry(1, 1, 1);
    buildingGeo.translate(0, 0.5, 0);

    for (let x = -700; x <= 700; x += 200) {
        for (let z = -700; z <= 700; z += 200) {
            if (Math.abs(x) < 50 && Math.abs(z) < 50) continue; // Leave spawn clear

            const height = 80 + Math.random() * 250;
            const width = 120 + Math.random() * 40;
            const depth = 120 + Math.random() * 40;

            const buildingMat = new THREE.MeshStandardMaterial({
                color: 0x0c0f1d,
                roughness: 0.2,
                metalness: 0.8
            });

            const building = new THREE.Mesh(buildingGeo, buildingMat);
            building.position.set(x + (Math.random() * 40 - 20), 0, z + (Math.random() * 40 - 20));
            building.scale.set(width, height, depth);
            building.castShadow = true;
            building.receiveShadow = true;
            scene.add(building);
            buildings.push(building);

            // Add Neon Signs on Buildings
            if (Math.random() > 0.4) {
                const neonGeo = new THREE.PlaneGeometry(width * 0.7, 10);
                const neonColor = Math.random() > 0.5 ? 0x00d4ff : 0xff0055;
                const neonMat = new THREE.MeshBasicMaterial({ color: neonColor, side: THREE.DoubleSide });
                const neonSign = new THREE.Mesh(neonGeo, neonMat);
                neonSign.position.set(building.position.x, height * (0.3 + Math.random() * 0.5), building.position.z + depth / 2 + 1);
                scene.add(neonSign);
            }
        }
    }

    // Checkpoints Rings
    for (let i = 1; i <= 10; i++) {
        const ringGeo = new THREE.TorusGeometry(20, 1.5, 16, 50);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0x00ff88 });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.set((Math.random() - 0.5) * 1000, 10, (Math.random() - 0.5) * 1000);
        ring.rotation.y = Math.random() * Math.PI;
        scene.add(ring);
        checkpoints.push(ring);
    }
}

// Build Detailed Sports Car (with GLTFLoader fallback and AnimationMixer support)
function buildPlayerCar() {
    const spec = CAR_SPECS[GameState.selectedCarIndex];
    carMixer = null;

    if (gltfLoader && spec.modelUrl) {
        gltfLoader.load(
            spec.modelUrl,
            (gltf) => {
                if (playerCar) scene.remove(playerCar);
                playerCar = gltf.scene;
                playerCar.scale.set(2, 2, 2);
                playerCar.position.set(carPhysics.posX, 0, carPhysics.posZ);
                scene.add(playerCar);
                
                if (gltf.animations && gltf.animations.length > 0) {
                    carMixer = new THREE.AnimationMixer(playerCar);
                    const action = carMixer.clipAction(gltf.animations[0]);
                    action.play();
                }
                setupCarHeadlightsAndWheels();
            },
            undefined,
            (error) => {
                console.warn('GLB model load failed, falling back to procedural PBR sports car geometry:', error);
                createProceduralCar(spec);
            }
        );
    } else {
        createProceduralCar(spec);
    }
}

function createProceduralCar(spec) {
    const carGroup = new THREE.Group();

    // Car Body
    const bodyGeo = new THREE.BoxGeometry(4, 1.4, 8);
    const bodyMat = new THREE.MeshPhysicalMaterial({
        color: spec.color,
        metalness: 0.9,
        roughness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 1;
    body.castShadow = true;
    carGroup.add(body);

    // Cabin / Roof Glass
    const cabinGeo = new THREE.BoxGeometry(3.2, 1.0, 4);
    const cabinMat = new THREE.MeshPhysicalMaterial({
        color: 0x050508,
        metalness: 0.1,
        roughness: 0.1,
        transmission: 0.9,
        transparent: true,
        opacity: 0.6
    });
    const cabin = new THREE.Mesh(cabinGeo, cabinMat);
    cabin.position.set(0, 2.0, -0.5);
    cabin.castShadow = true;
    carGroup.add(cabin);

    // Wheels
    wheelMeshes = [];
    const wheelGeo = new THREE.CylinderGeometry(0.8, 0.8, 0.8, 24);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });

    const wheelPositions = [
        [-2.2, 0.8, 2.5],
        [2.2, 0.8, 2.5],
        [-2.2, 0.8, -2.5],
        [2.2, 0.8, -2.5]
    ];

    wheelPositions.forEach(pos => {
        const wheel = new THREE.Mesh(wheelGeo, wheelMat);
        wheel.position.set(...pos);
        wheel.castShadow = true;
        carGroup.add(wheel);
        wheelMeshes.push(wheel);
    });

    // Headlights
    headlights = [];
    [-1.5, 1.5].forEach(x => {
        const light = new THREE.SpotLight(0xffffff, 5, 60, Math.PI / 6, 0.5);
        light.position.set(x, 1.2, 4.2);
        light.target.position.set(x, 0, 15);
        carGroup.add(light);
        carGroup.add(light.target);
        headlights.push(light);
    });

    scene.add(carGroup);
    playerCar = carGroup;
    carPhysics.posX = 0;
    carPhysics.posZ = 0;
    carPhysics.angle = 0;
    carPhysics.speed = 0;
}

function setupCarHeadlightsAndWheels() {
    // Helper if loaded via GLTF
    headlights = [];
    [-1.5, 1.5].forEach(x => {
        const light = new THREE.SpotLight(0xffffff, 5, 60, Math.PI / 6, 0.5);
        light.position.set(x, 1.2, 4.2);
        if (playerCar) playerCar.add(light);
        headlights.push(light);
    });
}

// AI Traffic
function buildTraffic() {
    trafficCars = [];
    const trafficGeo = new THREE.BoxGeometry(3.8, 1.4, 7.5);
    const trafficMat = new THREE.MeshStandardMaterial({ color: 0x334466, metalness: 0.6, roughness: 0.3 });

    for (let i = 0; i < 20; i++) {
        const tCar = new THREE.Mesh(trafficGeo, trafficMat);
        tCar.position.set((Math.random() - 0.5) * 1000, 1, (Math.random() - 0.5) * 1000);
        tCar.userData = { speed: 0.5 + Math.random() * 0.8, direction: Math.random() > 0.5 ? 1 : -1 };
        scene.add(tCar);
        trafficCars.push(tCar);
    }
}

// Rain Particle System
function buildRain() {
    const rainGeo = new THREE.BufferGeometry();
    const count = 3000;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 400;
        positions[i + 1] = Math.random() * 200;
        positions[i + 2] = (Math.random() - 0.5) * 400;
    }

    rainGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const rainMat = new THREE.PointsMaterial({ color: 0x00d4ff, size: 0.8, transparent: true, opacity: 0.6 });
    rainParticles = new THREE.Points(rainGeo, rainMat);
    scene.add(rainParticles);
}

function updateRain() {
    if (!rainParticles) return;
    const positions = rainParticles.geometry.attributes.position.array;
    for (let i = 1; i < positions.length; i += 3) {
        positions[i] -= 4;
        if (positions[i] < 0) positions[i] = 200;
    }
    rainParticles.geometry.attributes.position.needsUpdate = true;
}

// Game Start & Loop
function startGame() {
    switchScreen(null);
    document.getElementById('game-hud').classList.add('active');
    GameState.isPlaying = true;
    GameState.isPaused = false;
    GameState.score = 0;
    currentCheckpointIndex = 0;
    clock.start();

    // Rebuild car with selected specs
    if (playerCar) scene.remove(playerCar);
    buildPlayerCar();

    requestAnimationFrame(gameLoop);
}

function pauseGame() {
    GameState.isPaused = true;
    switchScreen('pause-screen');
    document.getElementById('game-hud').classList.remove('active');
}

function resumeGame() {
    GameState.isPaused = false;
    switchScreen(null);
    document.getElementById('game-hud').classList.add('active');
    clock.start();
    requestAnimationFrame(gameLoop);
}

function restartGame() {
    carPhysics.speed = 0;
    carPhysics.posX = 0;
    carPhysics.posZ = 0;
    carPhysics.angle = 0;
    startGame();
}

function returnToMenu() {
    GameState.isPlaying = false;
    document.getElementById('game-hud').classList.remove('active');
    switchScreen('main-menu');
}

function gameOver() {
    GameState.isPlaying = false;
    document.getElementById('game-hud').classList.remove('active');
    document.getElementById('final-score').textContent = GameState.score;
    const earnedCredits = Math.floor(GameState.score / 10);
    GameState.credits += earnedCredits;
    document.getElementById('final-credits').textContent = earnedCredits;
    localStorage.setItem('neon_credits', GameState.credits);

    if (GameState.score > GameState.bestScore) {
        GameState.bestScore = GameState.score;
        localStorage.setItem('neon_best', GameState.bestScore);
    }
    switchScreen('gameover-screen');
}

function gameLoop() {
    if (!GameState.isPlaying || GameState.isPaused) return;

    const delta = clock.getDelta();
    const spec = CAR_SPECS[GameState.selectedCarIndex];

    // Update AnimationMixer if clips exist
    if (carMixer) {
        carMixer.update(delta);
    }

    // Physics Update
    if (Input.forward) {
        carPhysics.speed = Math.min(carPhysics.speed + spec.acceleration * 0.05, spec.speed * 0.02);
    } else if (Input.backward) {
        carPhysics.speed = Math.max(carPhysics.speed - spec.acceleration * 0.05, -spec.speed * 0.01);
    } else {
        carPhysics.speed *= 0.98; // Natural friction
    }

    if (Input.handbrake) {
        carPhysics.speed *= 0.92;
    }

    if (Math.abs(carPhysics.speed) > 0.05) {
        if (Input.left) carPhysics.angle += spec.handling * (carPhysics.speed > 0 ? 1 : -1);
        if (Input.right) carPhysics.angle -= spec.handling * (carPhysics.speed > 0 ? 1 : -1);
    }

    carPhysics.posX += Math.sin(carPhysics.angle) * carPhysics.speed;
    carPhysics.posZ += Math.cos(carPhysics.angle) * carPhysics.speed;

    if (playerCar) {
        playerCar.position.set(carPhysics.posX, 0, carPhysics.posZ);
        playerCar.rotation.y = carPhysics.angle;

        // Wheel animation
        wheelMeshes.forEach(w => w.rotation.x += carPhysics.speed * 0.5);
    }

    // Camera Follow (Cinematic 3rd Person)
    const targetCamX = carPhysics.posX - Math.sin(carPhysics.angle) * 20;
    const targetCamZ = carPhysics.posZ - Math.cos(carPhysics.angle) * 20;
    camera.position.x += (targetCamX - camera.position.x) * 0.1;
    camera.position.z += (targetCamZ - camera.position.z) * 0.1;
    camera.position.y += (6 - camera.position.y) * 0.1;
    if (playerCar) {
        camera.lookAt(playerCar.position.clone().add(new THREE.Vector3(0, 1.5, 0)));
    }

    // Update Traffic AI
    trafficCars.forEach(tCar => {
        tCar.position.z += tCar.userData.speed * tCar.userData.direction;
        if (tCar.position.z > 1000) tCar.position.z = -1000;
        if (tCar.position.z < -1000) tCar.position.z = 1000;

        // Collision Check with Player
        if (playerCar && tCar.position.distanceTo(playerCar.position) < 5) {
            gameOver();
        }
    });

    // Checkpoint Collision
    if (checkpoints.length > 0) {
        const currentRing = checkpoints[currentCheckpointIndex];
        if (playerCar && currentRing.position.distanceTo(playerCar.position) < 15) {
            GameState.score += 500;
            document.getElementById('hud-score').textContent = GameState.score;
            
            // Show banner
            const banner = document.getElementById('checkpoint-banner');
            banner.classList.remove('hidden');
            setTimeout(() => banner.classList.add('hidden'), 2000);

            // Reposition ring
            currentRing.position.set((Math.random() - 0.5) * 800, 10, (Math.random() - 0.5) * 800);
            currentCheckpointIndex = (currentCheckpointIndex + 1) % checkpoints.length;
        }
    }

    // HUD Speed Update
    document.getElementById('speed-val').textContent = Math.round(Math.abs(carPhysics.speed) * 120);

    updateRain();
    renderer.render(scene, camera);
    updateMinimap();

    requestAnimationFrame(gameLoop);
}

// Minimap Rendering
function updateMinimap() {
    const canvas = document.getElementById('minimap-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#050508';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const mapScale = 0.08;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Draw player dot
    ctx.fillStyle = '#00d4ff';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 5, 0, Math.PI * 2);
    ctx.fill();

    // Draw active checkpoint dot
    if (checkpoints.length > 0) {
        const cp = checkpoints[currentCheckpointIndex];
        const relX = (cp.position.x - carPhysics.posX) * mapScale;
        const relZ = (cp.position.z - carPhysics.posZ) * mapScale;
        ctx.fillStyle = '#00ff88';
        ctx.beginPath();
        ctx.arc(centerX + relX, centerY + relZ, 4, 0, Math.PI * 2);
        ctx.fill();
    }
}

function onWindowResize() {
    if (!camera || !renderer) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Test Hook for browser QA
window.__NEURON_GAME_TEST__ = {
    ready: () => GameState.currentScreen !== 'loading',
    getState: () => GameState,
    getPlayerPosition: () => ({ x: carPhysics.posX, y: 0, z: carPhysics.posZ })
};
