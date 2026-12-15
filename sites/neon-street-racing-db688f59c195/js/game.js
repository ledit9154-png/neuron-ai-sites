/**
 * NEON STREET RACING - 3D Browser Game Engine
 * Built with Three.js
 */

// Game State Management
const GameState = {
    MENU: 'MENU',
    GARAGE: 'GARAGE',
    SETTINGS: 'SETTINGS',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    GAMEOVER: 'GAMEOVER'
};

let currentState = GameState.MENU;

// Player Progression & Garage
let playerSave = {
    money: 15000,
    highscore: 999.9,
    selectedCar: 0,
    upgrades: {
        engine: 1,
        nitro: 1,
        handling: 1
    }
};

const carData = [
    { name: "VOLT APEX GT", speed: 75, accel: 80, nitro: 70, price: 0, color: 0x00f3ff, desc: "Легендарный электрокар с невероятным разгоном и цепким неоновым полным приводом." },
    { name: "NEON SPECTRE", speed: 88, accel: 85, nitro: 85, price: 25000, color: 0xff007f, desc: "Стремительный кибер-спорткар для ночных улиц с усиленным турбонаддувом." },
    { name: "CYBER VIPER", speed: 98, accel: 95, nitro: 95, price: 50000, color: 0xffe600, desc: "Топовый гоночный болид с максимальной скоростью и квантовыми двигателями." }
];

// Three.js Core Variables
let scene, camera, renderer;
let cityGroup, playerCar, trafficCars = [], buildings = [], particles;
let clock = new THREE.Clock();

// Controls
const keys = { w: false, a: false, s: false, d: false, shift: false, space: false };
const touchControls = { left: false, right: false, gas: false, brake: false, nitro: false };

// Physics & Vehicle State
let carSpeed = 0;
let maxSpeed = 1.2;
let acceleration = 0.004;
let deceleration = 0.006;
let steering = 0;
let maxSteer = 0.04;
let nitroAmount = 100;
let health = 100;
let raceTimer = 0;
let raceActive = false;

window.addEventListener('DOMContentLoaded', () => {
    initEngine();
    initUI();
});

function initEngine() {
    const canvas = document.getElementById('game-canvas');
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050814);
    scene.fog = new THREE.FogExp2(0x050814, 0.012);

    camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1000);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x1a233a, 1.5);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x00f3ff, 1.2);
    dirLight.position.set(50, 100, 50);
    dirLight.castShadow = true;
    scene.add(dirLight);

    buildWorld();
    createPlayerCar();

    window.addEventListener('resize', onWindowResize);
    setupInputListeners();

    // Start Animation Loop
    requestAnimationFrame(gameLoop);
}

// Procedural Cyberpunk City Generator
function buildWorld() {
    cityGroup = new THREE.Group();
    scene.add(cityGroup);

    // Ground / Road
    const roadGeo = new THREE.PlaneGeometry(60, 2000);
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x0f1423, roughness: 0.8, metalness: 0.2 });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.receiveShadow = true;
    cityGroup.add(road);

    // Road glowing center lines
    for (let i = -900; i < 900; i += 40) {
        const lineGeo = new THREE.PlaneGeometry(0.8, 15);
        const lineMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });
        const line = new THREE.Mesh(lineGeo, lineMat);
        line.rotation.x = -Math.PI / 2;
        line.position.set(0, 0.05, i);
        cityGroup.add(line);
    }

    // Buildings & Neon Skyscrapers
    const buildingColors = [0x00f3ff, 0xff007f, 0xffe600, 0x8b5cf6];
    for (let i = -800; i < 800; i += 50) {
        // Left side buildings
        createBuilding(-45, i, buildingColors[Math.floor(Math.random() * buildingColors.length)]);
        // Right side buildings
        createBuilding(45, i, buildingColors[Math.floor(Math.random() * buildingColors.length)]);
    }

    // Traffic Cars
    for (let i = -150; i > -800; i -= 120) {
        createTrafficCar(i);
    }
}

function createBuilding(x, z, neonColor) {
    const width = 18 + Math.random() * 12;
    const height = 60 + Math.random() * 100;
    const depth = 18 + Math.random() * 12;

    const geom = new THREE.BoxGeometry(width, height, depth);
    const mat = new THREE.MeshStandardMaterial({ color: 0x0b1021, roughness: 0.5, metalness: 0.8 });
    const bldg = new THREE.Mesh(geom, mat);
    bldg.position.set(x, height / 2, z);
    cityGroup.add(bldg);

    // Neon vertical strip
    const neonGeo = new THREE.BoxGeometry(0.8, height * 0.9, 0.8);
    const neonMat = new THREE.MeshBasicMaterial({ color: neonColor });
    const neon = new THREE.Mesh(neonGeo, neonMat);
    neon.position.set(x > 0 ? -width/2 - 0.4 : width/2 + 0.4, height/2, z);
    cityGroup.add(neon);
}

function createTrafficCar(zPos) {
    const carGroup = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xff3333, metalness: 0.7, roughness: 0.3 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.2, 4.5), bodyMat);
    body.position.y = 0.8;
    carGroup.add(body);

    // Random lane (-6 or 6)
    carGroup.position.set((Math.random() > 0.5 ? 1 : -1) * 6, 0, zPos);
    cityGroup.add(carGroup);
    trafficCars.push(carGroup);
}

function createPlayerCar() {
    const activeCarCfg = carData[playerSave.selectedCar];
    const carGroup = new THREE.Group();

    // Car Body
    const bodyMat = new THREE.MeshStandardMaterial({ color: activeCarCfg.color, metalness: 0.9, roughness: 0.2, emissive: activeCarCfg.color, emissiveIntensity: 0.2 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.9, 4.4), bodyMat);
    body.position.y = 0.6;
    body.castShadow = true;
    carGroup.add(body);

    // Roof/Glass
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.9, roughness: 0.1 });
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.7, 2.2), roofMat);
    roof.position.set(0, 1.2, -0.2);
    carGroup.add(roof);

    // Headlights
    const lightMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });
    const headlightL = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.2, 0.2), lightMat);
    headlightL.position.set(-0.7, 0.6, -2.2);
    const headlightR = headlightL.clone();
    headlightR.position.x = 0.7;
    carGroup.add(headlightL);
    carGroup.add(headlightR);

    playerCar = carGroup;
    playerCar.position.set(0, 0, 0);
    scene.add(playerCar);
}

function updatePlayerCarModel() {
    if (playerCar) {
        scene.remove(playerCar);
    }
    createPlayerCar();
}

// Input Management
function setupInputListeners() {
    window.addEventListener('keydown', (e) => {
        if (e.key === 'w' || e.key === 'ArrowUp') keys.w = true;
        if (e.key === 's' || e.key === 'ArrowDown') keys.s = true;
        if (e.key === 'a' || e.key === 'ArrowLeft') keys.a = true;
        if (e.key === 'd' || e.key === 'ArrowRight') keys.d = true;
        if (e.key === 'Shift') keys.shift = true;
        if (e.key === ' ') keys.space = true;
        if (e.key === 'Escape' && currentState === GameState.PLAYING) togglePause();
    });

    window.addEventListener('keyup', (e) => {
        if (e.key === 'w' || e.key === 'ArrowUp') keys.w = false;
        if (e.key === 's' || e.key === 'ArrowDown') keys.s = false;
        if (e.key === 'a' || e.key === 'ArrowLeft') keys.a = false;
        if (e.key === 'd' || e.key === 'ArrowRight') keys.d = false;
        if (e.key === 'Shift') keys.shift = false;
        if (e.key === ' ') keys.space = false;
    });

    // Touch controls
    bindTouchButton('touch-left', 'left');
    bindTouchButton('touch-right', 'right');
    bindTouchButton('touch-gas', 'gas');
    bindTouchButton('touch-brake', 'brake');
    bindTouchButton('touch-nitro', 'nitro');
}

function bindTouchButton(id, flag) {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener('touchstart', (e) => { e.preventDefault(); touchControls[flag] = true; });
    btn.addEventListener('touchend', (e) => { e.preventDefault(); touchControls[flag] = false; });
    btn.addEventListener('mousedown', () => { touchControls[flag] = true; });
    btn.addEventListener('mouseup', () => { touchControls[flag] = false; });
}

// UI Wiring
function initUI() {
    document.getElementById('btn-start').addEventListener('click', startRace);
    document.getElementById('btn-garage').addEventListener('click', () => switchScreen(GameState.GARAGE));
    document.getElementById('btn-settings').addEventListener('click', () => switchScreen(GameState.SETTINGS));
    document.getElementById('btn-garage-back').addEventListener('click', () => switchScreen(GameState.MENU));
    document.getElementById('btn-settings-back').addEventListener('click', () => switchScreen(GameState.MENU));
    document.getElementById('btn-garage-start').addEventListener('click', startRace);
    document.getElementById('btn-pause').addEventListener('click', togglePause);
    document.getElementById('btn-resume').addEventListener('click', togglePause);
    document.getElementById('btn-restart').addEventListener('click', startRace);
    document.getElementById('btn-quit').addEventListener('click', () => switchScreen(GameState.MENU));
    document.getElementById('btn-next-race').addEventListener('click', startRace);
    document.getElementById('btn-result-menu').addEventListener('click', () => switchScreen(GameState.MENU));

    // Garage car cards
    document.querySelectorAll('.car-card').forEach((card, idx) => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.car-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            selectCar(idx);
        });
    });

    // Upgrades
    document.getElementById('btn-upg-engine').addEventListener('click', () => buyUpgrade('engine', 5000));
    document.getElementById('btn-upg-nitro').addEventListener('click', () => buyUpgrade('nitro', 4000));
    document.getElementById('btn-upg-handling').addEventListener('click', () => buyUpgrade('handling', 3500));

    updateMenuStats();
}

function switchScreen(state) {
    currentState = state;
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('hud').classList.remove('active');

    if (state === GameState.MENU) {
        document.getElementById('main-menu').classList.add('active');
        updateMenuStats();
    } else if (state === GameState.GARAGE) {
        document.getElementById('garage-screen').classList.add('active');
        updateGarageUI();
    } else if (state === GameState.SETTINGS) {
        document.getElementById('settings-screen').classList.add('active');
    } else if (state === GameState.PLAYING) {
        document.getElementById('hud').classList.add('active');
    } else if (state === GameState.PAUSED) {
        document.getElementById('pause-screen').classList.add('active');
        document.getElementById('hud').classList.add('active');
    } else if (state === GameState.GAMEOVER) {
        document.getElementById('result-screen').classList.add('active');
    }
}

function updateMenuStats() {
    document.getElementById('menu-money').innerText = `$${playerSave.money.toLocaleString()}`;
    document.getElementById('menu-highscore').innerText = playerSave.highscore === 999.9 ? 'НЕТ' : `${playerSave.highscore.toFixed(1)} с`;
}

function updateGarageUI() {
    document.getElementById('garage-money').innerText = `$${playerSave.money.toLocaleString()}`;
    document.getElementById('lvl-engine').innerText = `Уровень ${playerSave.upgrades.engine}`;
    document.getElementById('lvl-nitro').innerText = `Уровень ${playerSave.upgrades.nitro}`;
    document.getElementById('lvl-handling').innerText = `Уровень ${playerSave.upgrades.handling}`;

    const cfg = carData[playerSave.selectedCar];
    document.getElementById('car-name').innerText = cfg.name;
    document.getElementById('car-desc').innerText = cfg.desc;
    document.getElementById('spec-speed').style.width = `${cfg.speed}%`;
    document.getElementById('spec-accel').style.width = `${cfg.accel}%`;
    document.getElementById('spec-nitro').style.width = `${cfg.nitro}%`;

    // Update card buttons text/status
    document.querySelectorAll('.car-card').forEach((card, idx) => {
        const cardCfg = carData[idx];
        const priceEl = card.querySelector('.car-card-price');
        if (idx === playerSave.selectedCar) {
            priceEl.innerText = 'ВЫБРАНО';
        } else if (cardCfg.price === 0 || playerSave.money >= cardCfg.price) {
            priceEl.innerText = cardCfg.price === 0 ? 'В СОБСТВЕННОСТИ' : 'КУПИТЬ';
        } else {
            priceEl.innerText = `$${cardCfg.price.toLocaleString()}`;
        }
    });
}

function selectCar(idx) {
    const cfg = carData[idx];
    if (cfg.price === 0 || playerSave.money >= cfg.price || playerSave.selectedCar === idx) {
        if (idx > 0 && playerSave.selectedCar !== idx && cfg.price > 0 && playerSave.money >= cfg.price) {
            playerSave.money -= cfg.price;
            cfg.price = 0;
        }
        playerSave.selectedCar = idx;
        updatePlayerCarModel();
        updateGarageUI();
    }
}

function buyUpgrade(type, cost) {
    if (playerSave.money >= cost && playerSave.upgrades[type] < 5) {
        playerSave.money -= cost;
        playerSave.upgrades[type]++;
        updateGarageUI();
    }
}

function startRace() {
    switchScreen(GameState.PLAYING);
    carSpeed = 0;
    steering = 0;
    nitroAmount = 100;
    health = 100;
    raceTimer = 0;
    raceActive = true;
    if (playerCar) playerCar.position.set(0, 0, 0);

    // Reset traffic cars positions ahead
    let startZ = -150;
    for (let tCar of trafficCars) {
        tCar.position.set((Math.random() > 0.5 ? 1 : -1) * 6, 0, startZ);
        startZ -= 120;
    }
}

function togglePause() {
    if (currentState === GameState.PLAYING) {
        switchScreen(GameState.PAUSED);
        raceActive = false;
    } else if (currentState === GameState.PAUSED) {
        switchScreen(GameState.PLAYING);
        raceActive = true;
    }
}

function gameOver(victory, reward, time) {
    raceActive = false;
    currentState = GameState.GAMEOVER;
    playerSave.money += reward;
    if (victory && (playerSave.highscore === 999.9 || time < playerSave.highscore)) {
        playerSave.highscore = time;
    }
    document.getElementById('result-title').innerText = victory ? 'ПОБЕДА В ГОНКЕ!' : 'АВАРИЯ / ЗАЕЗД ОКОНЧЕН';
    document.getElementById('res-time').innerText = `${time.toFixed(1)} с`;
    document.getElementById('res-money').innerText = `+$${reward.toLocaleString()}`;
    switchScreen(GameState.GAMEOVER);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Main Game Loop
function gameLoop() {
    requestAnimationFrame(gameLoop);

    const delta = clock.getDelta();

    if (currentState === GameState.PLAYING && raceActive) {
        raceTimer += delta;
        document.getElementById('hud-timer').innerText = formatTime(raceTimer);

        // Acceleration & Braking
        let isGas = keys.w || touchControls.gas;
        let isBrake = keys.s || touchControls.brake;
        let isNitro = (keys.shift || keys.space || touchControls.nitro) && nitroAmount > 0;

        let currentMaxSpeed = maxSpeed + (playerSave.upgrades.engine * 0.1);
        if (isNitro) {
            currentMaxSpeed *= 1.5;
            nitroAmount = Math.max(0, nitroAmount - delta * 35);
        } else {
            nitroAmount = Math.min(100, nitroAmount + delta * 10);
        }

        if (isGas) {
            carSpeed += acceleration;
            if (carSpeed > currentMaxSpeed) carSpeed = currentMaxSpeed;
        } else if (isBrake) {
            carSpeed -= deceleration * 1.5;
            if (carSpeed < 0) carSpeed = 0;
        } else {
            carSpeed -= deceleration * 0.5;
            if (carSpeed < 0) carSpeed = 0;
        }

        // Steering
        let steerSpeed = maxSteer + (playerSave.upgrades.handling * 0.005);
        if (keys.a || touchControls.left) {
            steering += 0.005;
            if (steering > steerSpeed) steering = steerSpeed;
            playerCar.rotation.y += 0.02 * (carSpeed / maxSpeed);
        } else if (keys.d || touchControls.right) {
            steering -= 0.005;
            if (steering < -steerSpeed) steering = -steerSpeed;
            playerCar.rotation.y -= 0.02 * (carSpeed / maxSpeed);
        } else {
            steering *= 0.8;
            playerCar.rotation.y *= 0.9;
        }

        playerCar.position.x += steering * carSpeed * 20;
        playerCar.position.x = Math.max(-25, Math.min(25, playerCar.position.x));
        playerCar.position.z -= carSpeed * 35;

        // Move traffic cars towards player or loop them
        for (let tCar of trafficCars) {
            // Traffic moves slightly slower forward (negative Z)
            tCar.position.z += (carSpeed * 15) * delta * 10;
            if (tCar.position.z > playerCar.position.z + 20) {
                tCar.position.z = playerCar.position.z - 700 - Math.random() * 200;
                tCar.position.x = (Math.random() > 0.5 ? 1 : -1) * 6;
            }
        }

        // Win condition: reach finish line at Z < -800
        if (playerCar.position.z < -800) {
            gameOver(true, 5000 + playerSave.upgrades.engine * 1000, raceTimer);
        }

        // Camera follow
        camera.position.x = playerCar.position.x * 0.5;
        camera.position.y = playerCar.position.y + 4.5;
        camera.position.z = playerCar.position.z + 10;
        camera.lookAt(playerCar.position.x, playerCar.position.y + 1, playerCar.position.z - 5);

        // HUD updates
        document.getElementById('speed-val').innerText = Math.floor(carSpeed * 180);
        document.getElementById('nitro-bar').style.width = `${nitroAmount}%`;
        document.getElementById('health-bar').style.width = `${health}%`;

        // Traffic collision check
        for (let tCar of trafficCars) {
            if (playerCar.position.distanceTo(tCar.position) < 3.2) {
                health -= 25;
                carSpeed *= 0.2;
                tCar.position.z -= 40;
                if (health <= 0) {
                    gameOver(false, 1000, raceTimer);
                }
            }
        }
    }

    renderer.render(scene, camera);
}

function formatTime(timeInSec) {
    let mins = Math.floor(timeInSec / 60);
    let secs = Math.floor(timeInSec % 60);
    let mils = Math.floor((timeInSec % 1) * 10);
    return `${mins < 10 ? '0' + mins : mins}:${secs < 10 ? '0' + secs : secs}.${mils}`;
}
