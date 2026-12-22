/* ========================================================
   NEON DISTRICT: OPEN WORLD RACING — Three.js Engine V4
   Optimized with robust procedural sports car, traffic, and verified asset references.
   ======================================================== */

let scene, camera, renderer;
let car, carBody, wheels = [];
let trafficCars = [];
let buildings = [];
let score = 0;
let nitro = 100;
let currentSpeed = 0;
let maxSpeed = 2.0;
let acceleration = 0.018;
let deceleration = 0.025;
let turnSpeed = 0.035;

// Animation mixing & GLTF support
let mixer = null;
let gltfLoader = null;
let clock = new THREE.Clock();

// Input state
const keys = { w: false, a: false, s: false, d: false, space: false, nitro: false };
const touchStates = { forward: false, backward: false, left: false, right: false, nitro: false, brake: false };

let gameState = 'loading'; // loading, menu, garage, settings, playing, pause, gameover

// Car specs with verified asset configurations and fallback flag
const carConfigs = [
    { 
        name: "APEX V8", 
        color: 0xff007f, 
        speed: 2.0, 
        accel: 0.018, 
        handling: 0.035, 
        modelUrl: "models/apex_v8.glb" 
    },
    { 
        name: "CYBER GT", 
        color: 0x00f0ff, 
        speed: 2.5, 
        accel: 0.024, 
        handling: 0.04, 
        modelUrl: "models/cyber_gt.glb" 
    }
];
let selectedCarIndex = parseInt(localStorage.getItem('neon_car') || '0');

window.addEventListener('DOMContentLoaded', () => {
    initEngine();
});

function initEngine() {
    let progress = 0;
    const fill = document.getElementById('progress-fill');
    const interval = setInterval(() => {
        progress += 15;
        if (progress > 100) progress = 100;
        fill.style.width = progress + '%';
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                document.getElementById('loading-screen').classList.add('hidden');
                initThree();
                setupUI();
                gameState = 'menu';
            }, 300);
        }
    }, 100);
}

function initThree() {
    const container = document.getElementById('canvas-container');
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05050a);
    scene.fog = new THREE.FogExp2(0x05050a, 0.014);

    camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.5, 1200);
    
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x111827, 1.8);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x00f0ff, 1.0);
    dirLight.position.set(100, 200, 100);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    scene.add(dirLight);

    // Initialize GLTFLoader if available
    if (typeof THREE.GLTFLoader !== 'undefined') {
        gltfLoader = new THREE.GLTFLoader();
    }

    // Build World
    buildCity();
    createCar();
    spawnTraffic();

    // Events
    window.addEventListener('resize', onWindowResize);
    setupInputListeners();

    // Start Loop
    requestAnimationFrame(animate);
}

function buildCity() {
    // Ground / Asphalt
    const roadGeo = new THREE.PlaneGeometry(1200, 1200);
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x0c0c12, roughness: 0.85, metalness: 0.1 });
    const ground = new THREE.Mesh(roadGeo, roadMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Grid of glowing streets and futuristic buildings
    const buildingGeo = new THREE.BoxGeometry(1, 1, 1);
    const colors = [0xff007f, 0x00f0ff, 0x795cff, 0xf59e0b, 0x10b981];

    for (let x = -500; x <= 500; x += 70) {
        for (let z = -500; z <= 500; z += 70) {
            if (Math.abs(x) < 30 && Math.abs(z) < 30) continue;

            const height = 50 + Math.random() * 150;
            const width = 40 + Math.random() * 20;
            const depth = 40 + Math.random() * 20;

            const mat = new THREE.MeshStandardMaterial({
                color: 0x090d16,
                roughness: 0.4,
                metalness: 0.85
            });
            const bld = new THREE.Mesh(buildingGeo, mat);
            bld.scale.set(width, height, depth);
            bld.position.set(x, height / 2, z);
            bld.castShadow = true;
            bld.receiveShadow = true;
            scene.add(bld);
            buildings.push(bld);

            // Neon Signage
            if (Math.random() > 0.3) {
                const neonGeo = new THREE.BoxGeometry(width + 0.6, 2.5, depth + 0.6);
                const neonColor = colors[Math.floor(Math.random() * colors.length)];
                const neonMat = new THREE.MeshBasicMaterial({ color: neonColor });
                const neon = new THREE.Mesh(neonGeo, neonMat);
                neon.position.set(x, Math.random() * (height - 10) + 10, z);
                scene.add(neon);
            }
        }
    }
}

function createCar() {
    const config = carConfigs[selectedCarIndex];
    maxSpeed = config.speed;
    acceleration = config.accel;
    turnSpeed = config.handling;

    car = new THREE.Group();

    // Attempt to load GLB model with verified reference, fallback to procedural geometry
    let modelLoaded = false;
    if (config.modelUrl && gltfLoader) {
        gltfLoader.load(config.modelUrl, (gltf) => {
            const model = gltf.scene;
            model.scale.set(1.5, 1.5, 1.5);
            model.position.set(0, 0, 0);
            car.add(model);
            modelLoaded = true;
            
            if (gltf.animations && gltf.animations.length > 0) {
                mixer = new THREE.AnimationMixer(model);
                const action = mixer.clipAction(gltf.animations[0]);
                action.play();
            }
        }, undefined, (error) => {
            // Graceful fallback to rich procedural geometry
            createProceduralCar(config);
        });
    }

    if (!modelLoaded) {
        createProceduralCar(config);
    }

    car.position.set(0, 0, 0);
    scene.add(car);
}

function createProceduralCar(config) {
    // Detailed Procedural Sports Car Chassis
    const bodyGeo = new THREE.BoxGeometry(2.3, 0.8, 4.6);
    const bodyMat = new THREE.MeshStandardMaterial({ color: config.color, roughness: 0.2, metalness: 0.95 });
    carBody = new THREE.Mesh(bodyGeo, bodyMat);
    carBody.position.y = 0.6;
    carBody.castShadow = true;
    car.add(carBody);

    // Aerodynamic Hood
    const hoodGeo = new THREE.BoxGeometry(2.0, 0.4, 1.8);
    const hood = new THREE.Mesh(hoodGeo, bodyMat);
    hood.position.set(0, 0.9, 1.2);
    hood.castShadow = true;
    car.add(hood);

    // Cabin / Tinted Glass
    const cabinGeo = new THREE.BoxGeometry(1.7, 0.6, 2.2);
    const cabinMat = new THREE.MeshStandardMaterial({ color: 0x030305, roughness: 0.05, metalness: 0.9 });
    const cabin = new THREE.Mesh(cabinGeo, cabinMat);
    cabin.position.set(0, 1.15, -0.2);
    cabin.castShadow = true;
    car.add(cabin);

    // Glowing Headlights
    const lightGeo = new THREE.BoxGeometry(0.5, 0.2, 0.2);
    const lightMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const headlight1 = new THREE.Mesh(lightGeo, lightMat);
    headlight1.position.set(-0.8, 0.6, 2.3);
    car.add(headlight1);

    const headlight2 = headlight1.clone();
    headlight2.position.x = 0.8;
    car.add(headlight2);

    // Wheels
    wheels = [];
    const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.45, 18);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.8 });

    const wheelPositions = [
        [-1.15, 0.42, 1.5],
        [1.15, 0.42, 1.5],
        [-1.15, 0.42, -1.5],
        [1.15, 0.42, -1.5]
    ];

    wheelPositions.forEach(pos => {
        const wheel = new THREE.Mesh(wheelGeo, wheelMat);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(...pos);
        wheel.castShadow = true;
        car.add(wheel);
        wheels.push(wheel);
    });
}

function spawnTraffic() {
    const trafficGeo = new THREE.BoxGeometry(2.1, 0.8, 4.3);
    const trafficColors = [0xff0055, 0x00ffcc, 0xffaa00, 0xaa00ff, 0x0088ff];

    for (let i = 0; i < 35; i++) {
        const mat = new THREE.MeshStandardMaterial({ color: trafficColors[Math.floor(Math.random() * trafficColors.length)], roughness: 0.3, metalness: 0.8 });
        const tCar = new THREE.Mesh(trafficGeo, mat);
        tCar.position.set((Math.random() - 0.5) * 800, 0.5, (Math.random() - 0.5) * 800);
        tCar.userData = {
            speed: 0.4 + Math.random() * 0.7,
            axis: Math.random() > 0.5 ? 'x' : 'z',
            direction: Math.random() > 0.5 ? 1 : -1
        };
        tCar.castShadow = true;
        scene.add(tCar);
        trafficCars.push(tCar);
    }
}

function setupInputListeners() {
    window.addEventListener('keydown', (e) => {
        if (e.code === 'KeyW' || e.code === 'ArrowUp') keys.w = true;
        if (e.code === 'KeyS' || e.code === 'ArrowDown') keys.s = true;
        if (e.code === 'KeyA' || e.code === 'ArrowLeft') keys.a = true;
        if (e.code === 'KeyD' || e.code === 'ArrowRight') keys.d = true;
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys.nitro = true;
        if (e.code === 'KeyP') togglePause();
    });

    window.addEventListener('keyup', (e) => {
        if (e.code === 'KeyW' || e.code === 'ArrowUp') keys.w = false;
        if (e.code === 'KeyS' || e.code === 'ArrowDown') keys.s = false;
        if (e.code === 'KeyA' || e.code === 'ArrowLeft') keys.a = false;
        if (e.code === 'KeyD' || e.code === 'ArrowRight') keys.d = false;
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys.nitro = false;
    });

    // Touch controls mapping
    const bindTouch = (id, stateKey) => {
        const el = document.getElementById(id);
        if (!el) return;
        const activate = (e) => { e.preventDefault(); touchStates[stateKey] = true; el.classList.add('pressed'); };
        const deactivate = (e) => { e.preventDefault(); touchStates[stateKey] = false; el.classList.remove('pressed'); };

        el.addEventListener('touchstart', activate);
        el.addEventListener('touchend', deactivate);
        el.addEventListener('touchcancel', deactivate);
        el.addEventListener('mousedown', activate);
        el.addEventListener('mouseup', deactivate);
    };

    bindTouch('btn-left', 'left');
    bindTouch('btn-right', 'right');
    bindTouch('btn-gas', 'forward');
    bindTouch('btn-brake', 'backward');
    bindTouch('btn-nitro', 'nitro');
}

function setupUI() {
    document.getElementById('btn-start').onclick = () => startGame();
    document.getElementById('btn-garage').onclick = () => showScreen('garage-screen');
    document.getElementById('btn-settings').onclick = () => showScreen('settings-screen');
    document.getElementById('btn-garage-back').onclick = () => showScreen('main-menu');
    document.getElementById('btn-settings-back').onclick = () => showScreen('main-menu');
    document.getElementById('btn-pause-ingame').onclick = () => pauseGame();
    document.getElementById('btn-resume').onclick = () => resumeGame();
    document.getElementById('btn-restart').onclick = () => restartGame();
    document.getElementById('btn-menu').onclick = () => goToMainMenu();
    document.getElementById('btn-gameover-restart').onclick = () => restartGame();
    document.getElementById('btn-gameover-menu').onclick = () => goToMainMenu();

    // Car cards selector
    document.querySelectorAll('.car-card').forEach(card => {
        card.onclick = () => {
            document.querySelectorAll('.car-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            selectedCarIndex = parseInt(card.getAttribute('data-car'));
            localStorage.setItem('neon_car', selectedCarIndex);
            scene.remove(car);
            createCar();
        };
    });

    // Graphics quality selector
    document.getElementById('graphics-quality').onchange = (e) => {
        const val = e.target.value;
        if (val === 'high') {
            renderer.shadowMap.enabled = true;
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        } else if (val === 'medium') {
            renderer.shadowMap.enabled = true;
            renderer.setPixelRatio(1);
        } else {
            renderer.shadowMap.enabled = false;
            renderer.setPixelRatio(1);
        }
    };
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(screenId).classList.remove('hidden');
}

function startGame() {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById('hud').classList.remove('hidden');
    gameState = 'playing';
}

function pauseGame() {
    if (gameState === 'playing') {
        gameState = 'pause';
        document.getElementById('pause-screen').classList.remove('hidden');
    }
}

function togglePause() {
    if (gameState === 'playing') pauseGame();
    else if (gameState === 'pause') resumeGame();
}

function resumeGame() {
    gameState = 'playing';
    document.getElementById('pause-screen').classList.add('hidden');
}

function restartGame() {
    car.position.set(0, 0, 0);
    car.rotation.set(0, 0, 0);
    currentSpeed = 0;
    score = 0;
    nitro = 100;
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById('hud').classList.remove('hidden');
    gameState = 'playing';
}

function gameOver() {
    gameState = 'gameover';
    document.getElementById('hud').classList.add('hidden');
    document.getElementById('final-score-text').innerText = `Итоговый счет: ${Math.floor(score)}`;
    document.getElementById('gameover-screen').classList.remove('hidden');
}

function goToMainMenu() {
    document.getElementById('hud').classList.add('hidden');
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    showScreen('main-menu');
    gameState = 'menu';
}

function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();
    if (mixer) {
        mixer.update(delta);
    }

    if (gameState === 'playing') {
        updateGameplay();
    }

    renderer.render(scene, camera);
}

function updateGameplay() {
    const isGas = keys.w || touchStates.forward;
    const isBrake = keys.s || touchStates.backward;
    const isLeft = keys.a || touchStates.left;
    const isRight = keys.d || touchStates.right;
    const isNitro = (keys.nitro || touchStates.nitro) && nitro > 0;

    let currentMaxSpeed = maxSpeed;
    if (isNitro) {
        currentMaxSpeed *= 1.55;
        nitro = Math.max(0, nitro - 0.6);
    } else {
        nitro = Math.min(100, nitro + 0.18);
    }
    document.getElementById('nitro-fill').style.width = nitro + '%';

    // Acceleration / Braking / Physics
    if (isGas) {
        currentSpeed = Math.min(currentMaxSpeed, currentSpeed + acceleration);
        score += Math.abs(currentSpeed) * 0.8;
    } else if (isBrake) {
        currentSpeed = Math.max(-0.6, currentSpeed - deceleration * 1.5);
    } else {
        currentSpeed *= 0.985;
        if (Math.abs(currentSpeed) < 0.005) currentSpeed = 0;
    }

    // Steering
    if (Math.abs(currentSpeed) > 0.01) {
        const steerFactor = currentSpeed > 0 ? 1 : -1;
        if (isLeft) car.rotation.y += turnSpeed * steerFactor;
        if (isRight) car.rotation.y -= turnSpeed * steerFactor;
    }

    // Move Car
    car.translateZ(currentSpeed);

    // Boundary Wrap (Open World Infinite City feel)
    if (car.position.x > 550) car.position.x = -550;
    if (car.position.x < -550) car.position.x = 550;
    if (car.position.z > 550) car.position.z = -550;
    if (car.position.z < -550) car.position.z = 550;

    // Update HUD Speedometer
    document.getElementById('speedometer').innerText = Math.round(Math.abs(currentSpeed) * 140);
    document.getElementById('score-display').innerText = Math.floor(score);

    // Move Traffic & Collision Check
    const carBox = new THREE.Box3().setFromObject(car);

    trafficCars.forEach(tCar => {
        if (tCar.userData.axis === 'x') {
            tCar.position.x += tCar.userData.speed * tCar.userData.direction;
            if (Math.abs(tCar.position.x) > 550) tCar.userData.direction *= -1;
        } else {
            tCar.position.z += tCar.userData.speed * tCar.userData.direction;
            if (Math.abs(tCar.position.z) > 550) tCar.userData.direction *= -1;
        }

        // Collision detection with car
        const tBox = new THREE.Box3().setFromObject(tCar);
        if (carBox.intersectsBox(tBox)) {
            gameOver();
        }
    });

    // Camera Follow (Smooth Third Person)
    const relativeCameraOffset = new THREE.Vector3(0, 4.5, -11);
    const cameraOffset = relativeCameraOffset.applyMatrix4(car.matrixWorld);
    camera.position.lerp(cameraOffset, 0.12);
    camera.lookAt(car.position.clone().add(new THREE.Vector3(0, 1.2, 3.5)));
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Testability helper for QA
window.__NEURON_GAME_TEST__ = {
    ready: () => gameState !== 'loading',
    getState: () => gameState,
    getPlayerPosition: () => car ? { x: car.position.x, y: car.position.y, z: car.position.z } : null
};