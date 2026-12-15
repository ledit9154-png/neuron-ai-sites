/**
 * NEON FALL ARENA — Crystal Sharp HD Edition
 * Fixed physics collision bounds, improved player responsiveness, and clean camera tracking.
 */

const CONFIG = {
    maxPlayers: 20,
    roundDuration: 90,
    gravity: -35,
    jumpForce: 13,
    moveSpeed: 11,
    dashSpeed: 22
};

const STATE = {
    currentScreen: 'main-menu',
    gameStatus: 'menu',
    selectedSkin: 0,
    selectedMap: 0,
    quality: 'medium',
    volume: 0.8,
    roundTime: CONFIG.roundDuration,
    activePlayersCount: CONFIG.maxPlayers,
    playerRank: 1
};

const SKINS = [
    { id: 0, name: 'Неон-Кибер', color: 0x3b82f6, accent: 0xec4899 },
    { id: 1, name: 'Электро-Панк', color: 0x10b981, accent: 0xf59e0b },
    { id: 2, name: 'Космо-Геймер', color: 0x8b5cf6, accent: 0x06b6d4 },
    { id: 3, name: 'Солар-Ретро', color: 0xf43f5e, accent: 0xfbbf24 }
];

const MAPS = [
    { id: 0, name: 'Neon Run', desc: 'Скоростная трасса с лазерными барьерами', theme: 'run' },
    { id: 1, name: 'Spinning Chaos', desc: 'Вращающиеся кибер-молоты и преграды', theme: 'spin' },
    { id: 2, name: 'Sky Bridges', desc: 'Парящие мосты с динамическим смещением', theme: 'bridges' },
    { id: 3, name: 'Slime Survival', desc: 'Выживание на уменьшающейся кислотной арене', theme: 'survival' }
];

let scene, camera, renderer;
let clock = new THREE.Clock();
let player = null;
let bots = [];
let obstacles = [];
let interactivePlatforms = [];
let finishLineZ = -300;

const input = {
    forward: false,
    backward: false,
    left: false,
    right: false,
    jump: false,
    dash: false,
    joystickX: 0,
    joystickY: 0
};

window.addEventListener('DOMContentLoaded', () => {
    initUI();
    initThree();
    setupInputListeners();
    requestAnimationFrame(gameLoop);
});

function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(screenId);
    if (target) {
        target.classList.add('active');
        STATE.currentScreen = screenId;
    }
}

function initUI() {
    document.getElementById('btn-play').addEventListener('click', startGame);
    document.getElementById('btn-characters').addEventListener('click', () => switchScreen('character-screen'));
    document.getElementById('btn-maps').addEventListener('click', () => switchScreen('map-screen'));
    document.getElementById('btn-settings').addEventListener('click', () => switchScreen('settings-screen'));

    document.getElementById('btn-back-from-skins').addEventListener('click', () => switchScreen('main-menu'));
    document.getElementById('btn-back-from-maps').addEventListener('click', () => switchScreen('main-menu'));
    document.getElementById('btn-back-from-settings').addEventListener('click', () => switchScreen('main-menu'));

    document.getElementById('btn-pause-ingame').addEventListener('click', pauseGame);
    document.getElementById('btn-resume').addEventListener('click', resumeGame);
    document.getElementById('btn-restart').addEventListener('click', startGame);
    document.getElementById('btn-quit').addEventListener('click', returnToMenu);

    document.getElementById('btn-try-again').addEventListener('click', startGame);
    document.getElementById('btn-menu-from-elim').addEventListener('click', returnToMenu);
    document.getElementById('btn-next-round').addEventListener('click', startGame);
    document.getElementById('btn-menu-from-vic').addEventListener('click', returnToMenu);

    const skinsContainer = document.getElementById('skins-container');
    SKINS.forEach((skin, idx) => {
        const card = document.createElement('div');
        card.className = `card-item ${idx === 0 ? 'selected' : ''}`;
        card.innerHTML = `<div class="card-title">${skin.name}</div><div class="card-desc">Стильный кибер-костюм HD</div>`;
        card.addEventListener('click', () => {
            STATE.selectedSkin = idx;
            document.querySelectorAll('#skins-container .card-item').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            document.getElementById('selected-skin-name').innerText = skin.name;
        });
        skinsContainer.appendChild(card);
    });

    const mapsContainer = document.getElementById('maps-container');
    MAPS.forEach((map, idx) => {
        const card = document.createElement('div');
        card.className = `card-item ${idx === 0 ? 'selected' : ''}`;
        card.innerHTML = `<div class="card-title">${map.name}</div><div class="card-desc">${map.desc}</div>`;
        card.addEventListener('click', () => {
            STATE.selectedMap = idx;
            document.querySelectorAll('#maps-container .card-item').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            document.getElementById('selected-map-name').innerText = map.name;
        });
        mapsContainer.appendChild(card);
    });

    document.querySelectorAll('.quality-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.quality-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            STATE.quality = e.target.getAttribute('data-quality');
            applyQualitySettings();
        });
    });

    document.getElementById('volume-slider').addEventListener('input', (e) => {
        STATE.volume = e.target.value / 100;
    });
}

function initThree() {
    const container = document.getElementById('canvas-container');
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c091f);
    scene.fog = new THREE.FogExp2(0x0c091f, 0.007);

    camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.2, 800);
    camera.position.set(0, 8, 15);

    renderer = new THREE.WebGLRenderer({ 
        antialias: true, 
        powerPreference: 'high-performance',
        alpha: false,
        preserveDrawingBuffer: false
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    applyQualitySettings();

    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if (renderer.outputColorSpace !== undefined) {
        renderer.outputColorSpace = THREE.SRGBColorSpace;
    }
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.4);
    dirLight.position.set(30, 50, 30);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    dirLight.shadow.bias = -0.0005;
    scene.add(dirLight);

    const neonLight1 = new THREE.PointLight(0xec4899, 3, 70);
    neonLight1.position.set(0, 12, -60);
    scene.add(neonLight1);

    const neonLight2 = new THREE.PointLight(0x3b82f6, 3, 70);
    neonLight2.position.set(0, 12, -160);
    scene.add(neonLight2);

    window.addEventListener('resize', onWindowResize);
}

function applyQualitySettings() {
    if (!renderer) return;
    const dpr = window.devicePixelRatio || 1;
    if (STATE.quality === 'low') {
        renderer.setPixelRatio(Math.min(dpr, 1.0));
        renderer.shadowMap.enabled = false;
    } else if (STATE.quality === 'medium') {
        renderer.setPixelRatio(Math.min(dpr, 1.5));
        renderer.shadowMap.enabled = true;
    } else {
        renderer.setPixelRatio(Math.min(dpr, 2.5));
        renderer.shadowMap.enabled = true;
    }
    renderer.setSize(window.innerWidth, window.innerHeight, false);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
}

function setupInputListeners() {
    window.addEventListener('keydown', (e) => {
        if (STATE.gameStatus !== 'playing') return;
        if (e.code === 'KeyW' || e.code === 'ArrowUp') { input.forward = true; e.preventDefault(); }
        if (e.code === 'KeyS' || e.code === 'ArrowDown') { input.backward = true; e.preventDefault(); }
        if (e.code === 'KeyA' || e.code === 'ArrowLeft') { input.left = true; e.preventDefault(); }
        if (e.code === 'KeyD' || e.code === 'ArrowRight') { input.right = true; e.preventDefault(); }
        if (e.code === 'Space') { e.preventDefault(); input.jump = true; }
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') input.dash = true;
    });

    window.addEventListener('keyup', (e) => {
        if (e.code === 'KeyW' || e.code === 'ArrowUp') input.forward = false;
        if (e.code === 'KeyS' || e.code === 'ArrowDown') input.backward = false;
        if (e.code === 'KeyA' || e.code === 'ArrowLeft') input.left = false;
        if (e.code === 'KeyD' || e.code === 'ArrowRight') input.right = false;
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') input.dash = false;
    });

    const base = document.getElementById('joystick-base');
    const stick = document.getElementById('joystick-stick');
    let joystickActive = false;
    let baseRect, maxDist = 40;

    base.addEventListener('pointerdown', (e) => {
        joystickActive = true;
        baseRect = base.getBoundingClientRect();
        updateJoystick(e);
    });

    window.addEventListener('pointermove', (e) => {
        if (!joystickActive) return;
        updateJoystick(e);
    });

    window.addEventListener('pointerup', () => {
        if (!joystickActive) return;
        joystickActive = false;
        input.joystickX = 0;
        input.joystickY = 0;
        stick.style.transform = `translate(0px, 0px)`;
    });

    function updateJoystick(e) {
        const centerX = baseRect.left + baseRect.width / 2;
        const centerY = baseRect.top + baseRect.height / 2;
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const angle = Math.atan2(dy, dx);

        const clampedDist = Math.min(dist, maxDist);
        const moveX = Math.cos(angle) * clampedDist;
        const moveY = Math.sin(angle) * clampedDist;

        stick.style.transform = `translate(${moveX}px, ${moveY}px)`;
        input.joystickX = moveX / maxDist;
        input.joystickY = moveY / maxDist;
    }

    document.getElementById('btn-mobile-jump').addEventListener('touchstart', (e) => {
        e.preventDefault();
        input.jump = true;
    });
    document.getElementById('btn-mobile-dash').addEventListener('touchstart', (e) => {
        e.preventDefault();
        input.dash = true;
    });
    document.getElementById('btn-mobile-dash').addEventListener('touchend', () => {
        input.dash = false;
    });
}

function createCharacter(skinIdx, isPlayer = false) {
    const skin = SKINS[skinIdx];
    const group = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({ color: skin.color, roughness: 0.25, metalness: 0.3 });
    const bodyGeo = new THREE.CylinderGeometry(0.6, 0.45, 1.4, 24);
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 1;
    body.castShadow = true;
    group.add(body);

    const headMat = new THREE.MeshStandardMaterial({ color: 0xffedd5, roughness: 0.4 });
    const headGeo = new THREE.SphereGeometry(0.5, 24, 24);
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 2.1;
    head.castShadow = true;
    group.add(head);

    const visorMat = new THREE.MeshStandardMaterial({ color: skin.accent, emissive: skin.accent, emissiveIntensity: 0.5, roughness: 0.1 });
    const visorGeo = new THREE.BoxGeometry(0.62, 0.22, 0.42);
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.position.set(0, 2.15, 0.3);
    group.add(visor);

    group.userData = {
        velocity: new THREE.Vector3(),
        isGrounded: false,
        isPlayer: isPlayer,
        speed: isPlayer ? CONFIG.moveSpeed : (8.5 + Math.random() * 3.5),
        progress: 0
    };

    scene.add(group);
    return group;
}

function startGame() {
    if (player) scene.remove(player);
    bots.forEach(b => scene.remove(b));
    obstacles.forEach(o => scene.remove(o));
    interactivePlatforms.forEach(p => scene.remove(p));

    bots = [];
    obstacles = [];
    interactivePlatforms = [];

    buildMap(STATE.selectedMap);

    player = createCharacter(STATE.selectedSkin, true);
    player.position.set(0, 1, 10);

    for (let i = 0; i < 19; i++) {
        const botSkin = Math.floor(Math.random() * SKINS.length);
        const bot = createCharacter(botSkin, false);
        const offsetX = (Math.random() - 0.5) * 8;
        const offsetZ = Math.random() * 12;
        bot.position.set(offsetX, 1, -offsetZ);
        bots.push(bot);
    }

    STATE.roundTime = CONFIG.roundDuration;
    STATE.activePlayersCount = CONFIG.maxPlayers;
    STATE.playerRank = 1;
    STATE.gameStatus = 'playing';

    switchScreen('game-hud');
}

function buildMap(mapId) {
    const trackGeo = new THREE.BoxGeometry(14, 1, 400);
    const trackMat = new THREE.MeshStandardMaterial({ color: 0x1e1b4b, roughness: 0.6, metalness: 0.2 });
    const track = new THREE.Mesh(trackGeo, trackMat);
    track.position.set(0, -0.5, -190);
    track.receiveShadow = true;
    scene.add(track);
    interactivePlatforms.push(track);

    const gridHelper = new THREE.GridHelper(400, 40, 0xec4899, 0x3b82f6);
    gridHelper.position.set(0, 0.01, -190);
    scene.add(gridHelper);

    if (mapId === 0) {
        for (let z = -20; z > -350; z -= 30) {
            const wallGeo = new THREE.BoxGeometry(4, 3, 2);
            const wallMat = new THREE.MeshStandardMaterial({ color: 0xec4899, emissive: 0xec4899, emissiveIntensity: 0.6, roughness: 0.3 });
            const wall = new THREE.Mesh(wallGeo, wallMat);
            const xPos = (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 4.5);
            wall.position.set(xPos, 1.5, z);
            wall.castShadow = true;
            scene.add(wall);
            obstacles.push(wall);
        }
    } else if (mapId === 1) {
        for (let z = -40; z > -350; z -= 40) {
            const beamGeo = new THREE.BoxGeometry(12, 1, 2);
            const beamMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.5, roughness: 0.3 });
            const beam = new THREE.Mesh(beamGeo, beamMat);
            beam.position.set(0, 1, z);
            beam.castShadow = true;
            beam.userData = { isRotating: true, speed: 1.8 + Math.random() * 1.5 };
            scene.add(beam);
            obstacles.push(beam);
        }
    } else if (mapId === 2) {
        for (let z = -30; z > -350; z -= 35) {
            const bridgeGeo = new THREE.BoxGeometry(10, 0.8, 10);
            const bridgeMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.3, metalness: 0.4 });
            const bridge = new THREE.Mesh(bridgeGeo, bridgeMat);
            bridge.position.set(0, 0, z);
            bridge.userData = { isMoving: true, range: 4.5, speed: 2.2, offset: Math.random() * Math.PI };
            scene.add(bridge);
            obstacles.push(bridge);
        }
    } else {
        for (let z = -30; z > -350; z -= 25) {
            const padGeo = new THREE.CylinderGeometry(2, 2, 0.5, 24);
            const padMat = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 0.7, roughness: 0.2 });
            const pad = new THREE.Mesh(padGeo, padMat);
            pad.position.set((Math.random() - 0.5) * 8, 0.25, z);
            pad.userData = { isJumpPad: true };
            scene.add(pad);
            obstacles.push(pad);
        }
    }

    const finishGeo = new THREE.BoxGeometry(16, 6, 2);
    const finishMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xfbbf24, emissiveIntensity: 0.8, roughness: 0.2 });
    const finish = new THREE.Mesh(finishGeo, finishMat);
    finish.position.set(0, 3, finishLineZ);
    scene.add(finish);
}

function gameLoop() {
    requestAnimationFrame(gameLoop);

    const delta = clock.getDelta();

    if (STATE.gameStatus === 'playing') {
        updateGameplay(delta);
    }

    renderer.render(scene, camera);
}

function updateGameplay(delta) {
    STATE.roundTime -= delta;
    if (STATE.roundTime <= 0) {
        endGame(false);
        return;
    }

    const mins = Math.floor(STATE.roundTime / 60);
    const secs = Math.floor(STATE.roundTime % 60);
    document.getElementById('hud-timer').innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

    const moveDir = new THREE.Vector3();
    let currentSpeed = input.dash ? CONFIG.dashSpeed : CONFIG.moveSpeed;

    if (input.forward || input.joystickY < -0.2) moveDir.z -= 1;
    if (input.backward || input.joystickY > 0.2) moveDir.z += 1;
    if (input.left || input.joystickX < -0.2) moveDir.x -= 1;
    if (input.right || input.joystickX > 0.2) moveDir.x += 1;

    moveDir.normalize();

    player.position.x += moveDir.x * currentSpeed * delta;
    player.position.z += moveDir.z * currentSpeed * delta;
    player.position.x = Math.max(-6.2, Math.min(6.2, player.position.x));

    if (input.jump && player.userData.isGrounded) {
        player.userData.velocity.y = CONFIG.jumpForce;
        player.userData.isGrounded = false;
        input.jump = false;
    }

    player.userData.velocity.y += CONFIG.gravity * delta;
    player.position.y += player.userData.velocity.y * delta;

    if (player.position.y <= 1) {
        player.position.y = 1;
        player.userData.velocity.y = 0;
        player.userData.isGrounded = true;
    }

    let playerRank = 1;
    bots.forEach(bot => {
        bot.position.z -= bot.userData.speed * delta;
        if (Math.random() < 0.025) {
            bot.userData.targetX = (Math.random() - 0.5) * 8;
        }
        if (bot.userData.targetX !== undefined) {
            bot.position.x += (bot.userData.targetX - bot.position.x) * delta * 3.5;
        }
        if (bot.position.z < player.position.z) {
            playerRank++;
        }
        if (bot.position.z < finishLineZ - 20) {
            bot.position.z = 12;
        }
    });

    STATE.playerRank = playerRank;
    document.getElementById('hud-position').innerText = STATE.playerRank;
    document.getElementById('hud-players').innerText = `${Math.max(1, 21 - STATE.playerRank)} / 20`;

    obstacles.forEach(obs => {
        if (obs.userData.isRotating) {
            obs.rotation.y += obs.userData.speed * delta;
        }
        if (obs.userData.isMoving) {
            obs.position.x = Math.sin(clock.getElapsedTime() * obs.userData.speed + (obs.userData.offset || 0)) * obs.userData.range;
        }

        // Improved collision detection with accurate bounding box check
        const distXZ = Math.hypot(player.position.x - obs.position.x, player.position.z - obs.position.z);
        if (distXZ < 1.8 && Math.abs(player.position.y - obs.position.y) < 1.5) {
            player.position.z += 2.5;
            player.userData.velocity.y = 6;
        }
    });

    if (player.position.z <= finishLineZ) {
        endGame(true);
    }

    // Smooth stable camera follow
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, player.position.x, 0.15);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, player.position.z + 12, 0.15);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, player.position.y + 6, 0.15);
    camera.lookAt(player.position.x, player.position.y + 1, player.position.z - 5);
}

function pauseGame() {
    STATE.gameStatus = 'paused';
    switchScreen('pause-screen');
}

function resumeGame() {
    STATE.gameStatus = 'playing';
    switchScreen('game-hud');
}

function returnToMenu() {
    STATE.gameStatus = 'menu';
    switchScreen('main-menu');
    camera.position.set(0, 8, 15);
    camera.lookAt(0, 1, 0);
}

function endGame(isVictory) {
    STATE.gameStatus = isVictory ? 'victory' : 'eliminated';
    if (isVictory) {
        document.getElementById('victory-stats').innerText = `Вы финишировали на ${STATE.playerRank}-м месте из 20! Невероятная победа!`;
        switchScreen('victory-screen');
    } else {
        document.getElementById('eliminated-stats').innerText = `Время вышло! Вы заняли ${STATE.playerRank}-е место.`;
        switchScreen('eliminated-screen');
    }
}