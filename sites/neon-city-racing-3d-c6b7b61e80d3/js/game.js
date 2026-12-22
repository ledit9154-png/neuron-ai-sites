/**
 * Neon City Racing 3D - Three.js Browser Game Engine
 * Enhanced with GLTFLoader integration, robust procedural fallbacks, AnimationMixer support, and game loop.
 */

// Game States
const STATE = {
    MENU: 'MENU',
    CONTROLS: 'CONTROLS',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    GAMEOVER: 'GAMEOVER'
};

let currentState = STATE.MENU;

// Scene, Camera, Renderer
let scene, camera, renderer;
let clock = new THREE.Clock();

// Game Variables & Loaders
let gltfLoader = null;
let mixers = [];
let playerCar;
let trafficCars = [];
let buildings = [];
let roadSegments = [];
let particles;
let score = 0;
let highScore = localStorage.getItem('neon_highscore') || 0;
let speed = 0;
const maxSpeedNormal = 120;
const maxSpeedNitro = 200;
let nitro = 100;
let isNitroActive = false;
let gameDistance = 0;
let difficultyMultiplier = 1;

// Input State
const input = {
    left: false,
    right: false,
    gas: false,
    brake: false,
    nitro: false
};

// DOM Elements
const screens = {
    menu: document.getElementById('main-menu'),
    controls: document.getElementById('controls-screen'),
    pause: document.getElementById('pause-screen'),
    gameover: document.getElementById('gameover-screen'),
    hud: document.getElementById('hud')
};

const ui = {
    scoreVal: document.getElementById('score-val'),
    speedVal: document.getElementById('speed-val'),
    nitroBar: document.getElementById('nitro-bar'),
    finalScore: document.getElementById('final-score'),
    finalHighscore: document.getElementById('final-highscore')
};

// Initialize Application
function init() {
    initThree();
    setupEventListeners();
    setupTouchControls();
    animate();
}

// Three.js Setup
function initThree() {
    const container = document.getElementById('canvas-container');
    
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050814);
    scene.fog = new THREE.FogExp2(0x050814, 0.012);

    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x1a2b4c, 1.5);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x00d4ff, 1.2);
    dirLight.position.set(50, 100, 50);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    scene.add(dirLight);

    // Initialize GLTFLoader if available
    if (typeof THREE.GLTFLoader !== 'undefined') {
        gltfLoader = new THREE.GLTFLoader();
    }

    // Build Environment & Player
    createCityWorld();
    createPlayerCarModel();
    createParticles();

    window.addEventListener('resize', onWindowResize);
}

// Procedural World Builder
function createCityWorld() {
    // Road (3 lanes: -4, 0, 4)
    const roadGeo = new THREE.PlaneGeometry(16, 2000);
    const roadMat = new THREE.MeshStandardMaterial({ 
        color: 0x111625,
        roughness: 0.4,
        metalness: 0.2
    });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0, -500);
    road.receiveShadow = true;
    scene.add(road);

    // Road Markings & Glowing Edges
    for (let i = -1000; i <= 0; i += 40) {
        const lineGeo = new THREE.PlaneGeometry(0.4, 15);
        const lineMat = new THREE.MeshBasicMaterial({ color: 0x00d4ff });
        const line = new THREE.Mesh(lineGeo, lineMat);
        line.rotation.x = -Math.PI / 2;
        line.position.set(0, 0.02, i);
        roadSegments.push(line);
        scene.add(line);
    }

    // Neon Side Strips
    const edgeMat1 = new THREE.MeshBasicMaterial({ color: 0xff3366 });
    const edgeMat2 = new THREE.MeshBasicMaterial({ color: 0x795cff });
    
    const edgeGeo = new THREE.PlaneGeometry(0.6, 2000);
    const leftEdge = new THREE.Mesh(edgeGeo, edgeMat1);
    leftEdge.rotation.x = -Math.PI / 2;
    leftEdge.position.set(-8.2, 0.03, -500);
    scene.add(leftEdge);

    const rightEdge = new THREE.Mesh(edgeGeo, edgeMat2);
    rightEdge.rotation.x = -Math.PI / 2;
    rightEdge.position.set(8.2, 0.03, -500);
    scene.add(rightEdge);

    // Skyscrapers along the road
    for (let z = 0; z > -1500; z -= 60) {
        createBuildingPair(z);
    }
}

function createBuildingPair(zPos) {
    const heights = [60, 90, 120, 150];
    const colors = [0x00d4ff, 0x795cff, 0xff3366, 0x00ffcc];
    
    // Left Building
    const h1 = heights[Math.floor(Math.random() * heights.length)];
    const c1 = colors[Math.floor(Math.random() * colors.length)];
    const bLeft = createBuildingMesh(18, h1, 30, c1);
    bLeft.position.set(-30, h1 / 2, zPos);
    scene.add(bLeft);
    buildings.push(bLeft);

    // Right Building
    const h2 = heights[Math.floor(Math.random() * heights.length)];
    const c2 = colors[Math.floor(Math.random() * colors.length)];
    const bRight = createBuildingMesh(18, h2, 30, c2);
    bRight.position.set(30, h2 / 2, zPos);
    scene.add(bRight);
    buildings.push(bRight);
}

function createBuildingMesh(width, height, depth, neonColor) {
    const group = new THREE.Group();
    
    const geom = new THREE.BoxGeometry(width, height, depth);
    const mat = new THREE.MeshStandardMaterial({ 
        color: 0x0b1126, 
        roughness: 0.7, 
        metalness: 0.5 
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    // Neon vertical lines on buildings
    const lineMat = new THREE.MeshBasicMaterial({ color: neonColor });
    const lineGeo = new THREE.BoxGeometry(0.5, height, 0.5);
    
    for (let x = -width/2 + 2; x <= width/2 - 2; x += 4) {
        const vLine = new THREE.Mesh(lineGeo, lineMat);
        vLine.position.set(x, 0, depth/2 + 0.1);
        group.add(vLine);
    }

    return group;
}

// Player Car Model (with GLTFLoader support and high-fidelity procedural fallback)
function createPlayerCarModel() {
    playerCar = new THREE.Group();
    playerCar.position.set(0, 0, 0);
    scene.add(playerCar);

    // Reference model path for GLB/GLTF asset loading
    const modelUrl = 'assets/models/player_car.glb';

    if (gltfLoader) {
        gltfLoader.load(
            modelUrl,
            (gltf) => {
                const model = gltf.scene;
                model.scale.set(1.2, 1.2, 1.2);
                model.position.set(0, 0, 0);
                model.traverse((child) => {
                    if (child.isMesh) {
                        child.castShadow = true;
                        child.receiveShadow = true;
                    }
                });
                playerCar.add(model);

                // Handle embedded animations with AnimationMixer if present in the GLTF model
                if (gltf.animations && gltf.animations.length > 0) {
                    const mixer = new THREE.AnimationMixer(model);
                    const action = mixer.clipAction(gltf.animations[0]);
                    action.play();
                    mixers.push(mixer);
                }
            },
            undefined,
            (error) => {
                // Fallback to procedural high-detail sports car if model file is not found
                buildProceduralPlayerCar(playerCar);
            }
        );
    } else {
        buildProceduralPlayerCar(playerCar);
    }
}

function buildProceduralPlayerCar(group) {
    // Body Chassis
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x795cff, roughness: 0.2, metalness: 0.8 });
    const chassisGeo = new THREE.BoxGeometry(2, 0.8, 4.4);
    const chassis = new THREE.Mesh(chassisGeo, bodyMat);
    chassis.position.y = 0.5;
    chassis.castShadow = true;
    group.add(chassis);

    // Cabin Top
    const cabinMat = new THREE.MeshStandardMaterial({ color: 0x050814, roughness: 0.1, metalness: 0.9 });
    const cabinGeo = new THREE.BoxGeometry(1.6, 0.6, 2.2);
    const cabin = new THREE.Mesh(cabinGeo, cabinMat);
    cabin.position.set(0, 1.1, -0.2);
    cabin.castShadow = true;
    group.add(cabin);

    // Neon Underglow
    const underglowMat = new THREE.MeshBasicMaterial({ color: 0x00d4ff });
    const underglowGeo = new THREE.BoxGeometry(2.1, 0.1, 4.5);
    const underglow = new THREE.Mesh(underglowGeo, underglowMat);
    underglow.position.y = 0.15;
    group.add(underglow);

    // Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.4, 24);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 });
    
    const wheelPositions = [
        [-1.1, 0.4, 1.4],  // Front Left
        [1.1, 0.4, 1.4],   // Front Right
        [-1.1, 0.4, -1.4], // Rear Left
        [1.1, 0.4, -1.4]   // Rear Right
    ];

    group.wheels = [];
    wheelPositions.forEach(pos => {
        const wheel = new THREE.Mesh(wheelGeo, wheelMat);
        wheel.position.set(...pos);
        wheel.castShadow = true;
        group.add(wheel);
        group.wheels.push(wheel);
    });
}

function spawnTrafficCar(zPos) {
    const carGroup = new THREE.Group();
    
    const colors = [0xff3366, 0xffaa00, 0x00ffcc, 0x00d4ff, 0xffffff];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    const bodyMat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.3, metalness: 0.7 });
    const chassisGeo = new THREE.BoxGeometry(2, 0.8, 4.2);
    const chassis = new THREE.Mesh(chassisGeo, bodyMat);
    chassis.position.y = 0.5;
    chassis.castShadow = true;
    carGroup.add(chassis);

    const cabinGeo = new THREE.BoxGeometry(1.6, 0.6, 2);
    const cabinMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.1 });
    const cabin = new THREE.Mesh(cabinGeo, cabinMat);
    cabin.position.set(0, 1.1, 0);
    carGroup.add(cabin);

    // Lanes: -4, 0, 4
    const lanes = [-4, 0, 4];
    const lane = lanes[Math.floor(Math.random() * lanes.length)];
    
    carGroup.position.set(lane, 0, zPos);
    scene.add(carGroup);
    trafficCars.push(carGroup);
}

// Particle System for Speed/Nitro
function createParticles() {
    const particleGeo = new THREE.BufferGeometry();
    const count = 300;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 20;
        positions[i+1] = Math.random() * 10;
        positions[i+2] = (Math.random() - 0.5) * 400;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const particleMat = new THREE.PointsMaterial({
        color: 0x00d4ff,
        size: 0.4,
        transparent: true,
        opacity: 0.7
    });

    particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
}

// Event Listeners for Controls
function setupEventListeners() {
    window.addEventListener('keydown', (e) => {
        if (currentState !== STATE.PLAYING) {
            if (e.code === 'Escape' && currentState === STATE.PAUSED) resumeGame();
            return;
        }
        
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') input.left = true;
        if (e.code === 'ArrowRight' || e.code === 'KeyD') input.right = true;
        if (e.code === 'ArrowUp' || e.code === 'KeyW') input.gas = true;
        if (e.code === 'ArrowDown' || e.code === 'KeyS') input.brake = true;
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') input.nitro = true;
        if (e.code === 'Escape') pauseGame();
    });

    window.addEventListener('keyup', (e) => {
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') input.left = false;
        if (e.code === 'ArrowRight' || e.code === 'KeyD') input.right = false;
        if (e.code === 'ArrowUp' || e.code === 'KeyW') input.gas = false;
        if (e.code === 'ArrowDown' || e.code === 'KeyS') input.brake = false;
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') input.nitro = false;
    });

    // Window blur safety to avoid stuck keys
    window.addEventListener('blur', () => {
        Object.keys(input).forEach(k => input[k] = false);
    });

    // UI Buttons
    document.getElementById('start-btn').addEventListener('click', startGame);
    document.getElementById('controls-btn').addEventListener('click', () => showScreen('controls'));
    document.getElementById('back-btn').addEventListener('click', () => showScreen('menu'));
    document.getElementById('resume-btn').addEventListener('click', resumeGame);
    document.getElementById('pause-restart-btn').addEventListener('click', restartGame);
    document.getElementById('restart-btn').addEventListener('click', restartGame);
    document.getElementById('hud-pause-btn').addEventListener('click', pauseGame);
}

// Touch Controls Binding
function bindTouchButton(id, inputKey) {
    const btn = document.getElementById(id);
    if (!btn) return;
    
    const press = (e) => { e.preventDefault(); input[inputKey] = true; };
    const release = (e) => { e.preventDefault(); input[inputKey] = false; };

    btn.addEventListener('touchstart', press, { passive: false });
    btn.addEventListener('touchend', release, { passive: false });
    btn.addEventListener('mousedown', press);
    btn.addEventListener('mouseup', release);
    btn.addEventListener('mouseleave', release);
}

function setupTouchControls() {
    bindTouchButton('btn-left', 'left');
    bindTouchButton('btn-right', 'right');
    bindTouchButton('btn-gas', 'gas');
    bindTouchButton('btn-brake', 'brake');
    bindTouchButton('btn-nitro', 'nitro');
}

// Game State Transitions
function showScreen(screenName) {
    Object.keys(screens).forEach(key => {
        if (key === 'hud') return;
        screens[key].classList.remove('active');
    });
    if (screens[screenName]) {
        screens[screenName].classList.add('active');
    }
}

function startGame() {
    currentState = STATE.PLAYING;
    screens.menu.classList.remove('active');
    screens.controls.classList.remove('active');
    screens.pause.classList.remove('active');
    screens.gameover.classList.remove('active');
    screens.hud.classList.remove('hidden');
    resetGameState();
}

function pauseGame() {
    if (currentState !== STATE.PLAYING) return;
    currentState = STATE.PAUSED;
    screens.pause.classList.add('active');
}

function resumeGame() {
    if (currentState !== STATE.PAUSED) return;
    currentState = STATE.PLAYING;
    screens.pause.classList.remove('active');
    clock.getDelta(); // reset delta time gap
}

function gameOver() {
    currentState = STATE.GAMEOVER;
    screens.hud.classList.add('hidden');
    screens.gameover.classList.add('active');
    
    ui.finalScore.textContent = Math.floor(score);
    if (score > highScore) {
        highScore = Math.floor(score);
        localStorage.setItem('neon_highscore', highScore);
    }
    ui.finalHighscore.textContent = highScore;
}

function restartGame() {
    resetGameState();
    startGame();
}

function resetGameState() {
    score = 0;
    speed = 0;
    nitro = 100;
    gameDistance = 0;
    difficultyMultiplier = 1;
    if (playerCar) {
        playerCar.position.set(0, 0, 0);
        playerCar.rotation.set(0, 0, 0);
    }
    
    // Clear traffic
    trafficCars.forEach(car => scene.remove(car));
    trafficCars = [];
    
    // Spawn initial traffic
    for (let z = -100; z > -800; z -= 120) {
        spawnTrafficCar(z);
    }
}

// Main Loop
function animate() {
    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.1);

    // Update AnimationMixers if any exist
    mixers.forEach(mixer => mixer.update(delta));

    if (currentState === STATE.PLAYING) {
        updateGame(delta);
    }

    renderer.render(scene, camera);
}

// Game Logic Update
function updateGame(delta) {
    // Acceleration & Speed
    isNitroActive = input.nitro && nitro > 0;
    const targetMaxSpeed = isNitroActive ? maxSpeedNitro : maxSpeedNormal;

    if (input.gas) {
        speed = THREE.MathUtils.lerp(speed, targetMaxSpeed, delta * 2);
    } else if (input.brake) {
        speed = THREE.MathUtils.lerp(speed, 0, delta * 4);
    } else {
        speed = THREE.MathUtils.lerp(speed, 40, delta * 1.5); // natural coasting
    }

    // Nitro depletion / regen
    if (isNitroActive) {
        nitro = Math.max(0, nitro - delta * 35);
    } else {
        nitro = Math.min(100, nitro + delta * 15);
    }

    ui.nitroBar.style.width = `${nitro}%`;

    // Steering lateral movement
    const steeringSpeed = 12;
    if (input.left && playerCar.position.x > -6.5) {
        playerCar.position.x -= steeringSpeed * delta;
        playerCar.rotation.z = THREE.MathUtils.lerp(playerCar.rotation.z, 0.25, delta * 5);
    } else if (input.right && playerCar.position.x < 6.5) {
        playerCar.position.x += steeringSpeed * delta;
        playerCar.rotation.z = THREE.MathUtils.lerp(playerCar.rotation.z, -0.25, delta * 5);
    } else {
        playerCar.rotation.z = THREE.MathUtils.lerp(playerCar.rotation.z, 0, delta * 5);
    }

    // Move world relative to player speed
    const forwardDist = speed * delta * 1.5;
    gameDistance += forwardDist;
    score += speed * delta * 0.1;
    ui.scoreVal.textContent = Math.floor(score);
    ui.speedVal.textContent = Math.floor(speed);

    // Difficulty ramp
    difficultyMultiplier = 1 + Math.floor(score / 500) * 0.15;

    // Move road segments & buildings for infinite scrolling
    roadSegments.forEach(line => {
        line.position.z += forwardDist;
        if (line.position.z > 20) line.position.z -= 1000;
    });

    buildings.forEach(b => {
        b.position.z += forwardDist;
        if (b.position.z > 50) {
            b.position.z -= 1500;
        }
    });

    // Traffic management
    const trafficSpeed = 40 * difficultyMultiplier;
    for (let i = trafficCars.length - 1; i >= 0; i--) {
        const car = trafficCars[i];
        // Traffic moves forward relative to world, player moves faster
        car.position.z += (speed - trafficSpeed) * delta;

        // Collision detection (Bounding Box simulation)
        const dx = Math.abs(playerCar.position.x - car.position.x);
        const dz = Math.abs(playerCar.position.z - car.position.z);
        
        if (dx < 1.8 && dz < 3.5) {
            gameOver();
            return;
        }

        // Recycle traffic far behind or ahead
        if (car.position.z > 20) {
            scene.remove(car);
            trafficCars.splice(i, 1);
            spawnTrafficCar(-800 - Math.random() * 200);
        }
    }

    // Maintain traffic density
    if (trafficCars.length < 10) {
        spawnTrafficCar(-800 - Math.random() * 100);
    }

    // Particles animation
    const positions = particles.geometry.attributes.position.array;
    for (let i = 2; i < positions.length; i += 3) {
        positions[i] += forwardDist * 1.2;
        if (positions[i] > 20) positions[i] -= 400;
    }
    particles.geometry.attributes.position.needsUpdate = true;

    // Camera Follow with smoothing
    const targetCamX = playerCar.position.x * 0.4;
    const targetCamY = 3.5 + (speed / maxSpeedNormal) * 0.5;
    const targetCamZ = playerCar.position.z + 7.5;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, delta * 5);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, delta * 5);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, delta * 10);

    camera.lookAt(playerCar.position.x, playerCar.position.y + 1, playerCar.position.z - 4);
}

// Window Resize Handler
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Run Init on Load
window.addEventListener('load', init);
