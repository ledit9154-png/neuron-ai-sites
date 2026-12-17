/**
 * Cyber Monkey 3D — Паркур в Неоновых Джунглях
 * Полноценная 3D игра на Three.js с физикой, уровнями, звуковыми эффектами и анимациями.
 */

// --- ИГРОВЫЕ СОСТОЯНИЯ И ПЕРЕМЕННЫЕ ---
let scene, camera, renderer;
let player, platforms = [], bananas = [], obstacles = [], neonPlants = [];
let portal;
let score = 0, bananaCount = 0, totalBananasOnLevel = 0, level = 1, lives = 3;
let gameState = 'MENU'; // MENU, PLAYING, PAUSED, GAMEOVER, WIN
let clock = new THREE.Clock();

// Управление с клавиатуры
const keys = { w: false, a: false, s: false, d: false, space: false, arrowUp: false, arrowDown: false, arrowLeft: false, arrowRight: false };
let touchMove = { x: 0, y: 0 };
let isTouchActive = false;

// Физика игрока
const playerPhysics = {
    velocity: new THREE.Vector3(),
    speed: 0.14,
    jumpForce: 0.24,
    gravity: 0.012,
    grounded: false
};

// Web Audio API синтезатор звуков (без внешних ассетов)
let audioCtx = null;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playSound(type) {
    if (!audioCtx) return;
    try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);

        const now = audioCtx.currentTime;

        if (type === 'banana') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(587.33, now); // D5
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.15); // A5
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
            osc.start(now);
            osc.stop(now + 0.15);
        } else if (type === 'jump') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(150, now);
            osc.frequency.exponentialRampToValueAtTime(350, now + 0.2);
            gain.gain.setValueAtTime(0.25, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
            osc.start(now);
            osc.stop(now + 0.2);
        } else if (type === 'hit') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(120, now);
            osc.frequency.linearRampToValueAtTime(40, now + 0.3);
            gain.gain.setValueAtTime(0.3, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
            osc.start(now);
            osc.stop(now + 0.3);
        } else if (type === 'portal') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(300, now);
            osc.frequency.exponentialRampToValueAtTime(1200, now + 0.5);
            gain.gain.setValueAtTime(0.3, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
            osc.start(now);
            osc.stop(now + 0.5);
        }
    } catch (e) {
        console.log('Audio error:', e);
    }
}

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', () => {
    initThree();
    setupUI();
    setupControls();
    animate();
});

// --- ИНИЦИАЛИЗАЦИЯ THREE.JS ---
function initThree() {
    const container = document.getElementById('canvas-container');
    
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c0814);
    scene.fog = new THREE.FogExp2(0x0c0814, 0.015);

    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 8, 14);

    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Освещение
    const ambientLight = new THREE.AmbientLight(0x201a35, 1.8);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x00ffcc, 1.5);
    dirLight.position.set(20, 40, 20);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0xff007f, 3, 50);
    pointLight.position.set(0, 5, 0);
    scene.add(pointLight);

    // Создание начального уровня
    buildLevel(level);

    window.addEventListener('resize', onWindowResize);
}

// --- ГЕНЕРАЦИЯ УРОВНЯ В СТИЛЕ КИБЕРПАНК-ДЖУНГЛЕЙ ---
function buildLevel(lvl) {
    // Очистка старых объектов
    platforms.forEach(p => scene.remove(p));
    bananas.forEach(b => scene.remove(b));
    obstacles.forEach(o => scene.remove(o));
    neonPlants.forEach(p => scene.remove(p));
    if (portal) scene.remove(portal);

    platforms = [];
    bananas = [];
    obstacles = [];
    neonPlants = [];
    totalBananasOnLevel = 0;

    // Создание стартовой платформы
    createPlatform(0, 0, 0, 10, 1, 10, 0x19122c);

    // Генерация цепочки платформ для паркура
    let currentZ = -12;
    let currentX = 0;
    let currentY = 0;
    const platformCount = 10 + lvl * 4;

    for (let i = 0; i < platformCount; i++) {
        currentX += (Math.random() - 0.5) * 9;
        currentY += (Math.random() * 2.2) - 0.6;
        currentY = Math.max(-2, Math.min(7, currentY));
        currentZ -= (6 + Math.random() * 4);

        const width = 4 + Math.random() * 3;
        const depth = 4 + Math.random() * 3;
        const color = i % 2 === 0 ? 0x251b3a : 0x1f1636;

        createPlatform(currentX, currentY, currentZ, width, 1, depth, color);

        // Добавляем банан на платформу
        if (Math.random() > 0.25) {
            createBanana(currentX, currentY + 1.2, currentZ);
            totalBananasOnLevel++;
        }

        // Добавляем кибер-препятствие (лазерный дрон / шипы)
        if (i > 1 && Math.random() > 0.45) {
            createObstacle(currentX, currentY + 1, currentZ);
        }

        // Неоновые лианы / декор
        if (Math.random() > 0.4) {
            createNeonPlant(currentX + width/2, currentY, currentZ);
        }
    }

    // Финальная платформа с порталом парковки
    createPlatform(currentX, currentY, currentZ - 10, 8, 1, 8, 0x2b133b);
    createPortal(currentX, currentY + 1.5, currentZ - 10);

    // Сброс позиции игрока
    if (player) {
        player.position.set(0, 2, 0);
        playerPhysics.velocity.set(0, 0, 0);
    } else {
        createPlayer();
    }

    bananaCount = 0;
    document.getElementById('total-bananas').innerText = totalBananasOnLevel;
    updateHUD();
}

// Создание процедурной детализированной 3D-модели Обезьяны (Cyber Monkey)
function createPlayer() {
    const group = new THREE.Group();

    // Тело
    const bodyGeo = new THREE.BoxGeometry(1.2, 1.5, 0.8);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x9b72f2, roughness: 0.3, metalness: 0.8 });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.castShadow = true;
    group.add(body);

    // Голова
    const headGeo = new THREE.BoxGeometry(1.0, 1.0, 1.0);
    const headMat = new THREE.MeshStandardMaterial({ color: 0xb9afcb, roughness: 0.4 });
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 1.2;
    head.castShadow = true;
    group.add(head);

    // Неоновые глаза
    const eyeGeo = new THREE.BoxGeometry(0.3, 0.15, 0.2);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x00ffcc });
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.25, 1.3, 0.5);
    const rightEye = leftEye.clone();
    rightEye.position.x = 0.25;
    group.add(leftEye);
    group.add(rightEye);

    // Кибер-уши
    const earGeo = new THREE.BoxGeometry(0.3, 0.3, 0.2);
    const earMat = new THREE.MeshStandardMaterial({ color: 0xff007f });
    const leftEar = new THREE.Mesh(earGeo, earMat);
    leftEar.position.set(-0.6, 1.3, 0);
    const rightEar = leftEar.clone();
    rightEar.position.x = 0.6;
    group.add(leftEar);
    group.add(rightEar);

    // Конечности для анимации бега
    const limbGeo = new THREE.BoxGeometry(0.3, 0.8, 0.3);
    const limbMat = new THREE.MeshStandardMaterial({ color: 0x7c52c8, roughness: 0.4 });

    const leftArm = new THREE.Mesh(limbGeo, limbMat);
    leftArm.position.set(-0.8, 0.3, 0);
    leftArm.name = 'leftArm';
    group.add(leftArm);

    const rightArm = new THREE.Mesh(limbGeo, limbMat);
    rightArm.position.set(0.8, 0.3, 0);
    rightArm.name = 'rightArm';
    group.add(rightArm);

    const leftLeg = new THREE.Mesh(limbGeo, limbMat);
    leftLeg.position.set(-0.35, -1.1, 0);
    leftLeg.name = 'leftLeg';
    group.add(leftLeg);

    const rightLeg = new THREE.Mesh(limbGeo, limbMat);
    rightLeg.position.set(0.35, -1.1, 0);
    rightLeg.name = 'rightLeg';
    group.add(rightLeg);

    group.position.set(0, 2, 0);
    scene.add(group);
    player = group;
}

function createPlatform(x, y, z, w, h, d, colorHex) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.5, metalness: 0.5 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.receiveShadow = true;
    mesh.castShadow = true;

    // Неоновая кромка
    const edges = new THREE.EdgesGeometry(geo);
    const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x00ffcc }));
    mesh.add(line);

    scene.add(mesh);
    platforms.push(mesh);
}

function createBanana(x, y, z) {
    const group = new THREE.Group();
    const geo = new THREE.CylinderGeometry(0.15, 0.05, 0.8, 6);
    const mat = new THREE.MeshStandardMaterial({ color: 0xffd700, roughness: 0.3, emissive: 0x443300 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.z = Math.PI / 4;
    mesh.castShadow = true;
    group.add(mesh);
    group.position.set(x, y, z);
    scene.add(group);
    bananas.push(group);
}

function createObstacle(x, y, z) {
    const geo = new THREE.ConeGeometry(0.6, 1.2, 4);
    const mat = new THREE.MeshStandardMaterial({ color: 0xff007f, emissive: 0x550022, roughness: 0.2 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y + 0.6, z);
    mesh.castShadow = true;
    scene.add(mesh);
    obstacles.push(mesh);
}

function createNeonPlant(x, y, z) {
    const geo = new THREE.CylinderGeometry(0.05, 0.2, 3, 5);
    const mat = new THREE.MeshBasicMaterial({ color: 0xff007f });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y + 1.5, z);
    scene.add(mesh);
    neonPlants.push(mesh);
}

function createPortal(x, y, z) {
    const geo = new THREE.TorusGeometry(1.6, 0.18, 16, 32);
    const mat = new THREE.MeshBasicMaterial({ color: 0x00ffcc, wireframe: true });
    portal = new THREE.Mesh(geo, mat);
    portal.position.set(x, y, z);
    scene.add(portal);
}

// --- ОБРАБОТКА ИНПУТА И УПРАВЛЕНИЯ ---
function setupControls() {
    window.addEventListener('keydown', (e) => {
        initAudio();
        if (e.code === 'KeyW' || e.code === 'ArrowUp') keys.w = true;
        if (e.code === 'KeyS' || e.code === 'ArrowDown') keys.s = true;
        if (e.code === 'KeyA' || e.code === 'ArrowLeft') keys.a = true;
        if (e.code === 'KeyD' || e.code === 'ArrowRight') keys.d = true;
        if (e.code === 'Space') {
            e.preventDefault();
            if (playerPhysics.grounded && gameState === 'PLAYING') {
                playerPhysics.velocity.y = playerPhysics.jumpForce;
                playerPhysics.grounded = false;
                playSound('jump');
            }
        }
        if (e.code === 'KeyP') {
            togglePause();
        }
    });

    window.addEventListener('keyup', (e) => {
        if (e.code === 'KeyW' || e.code === 'ArrowUp') keys.w = false;
        if (e.code === 'KeyS' || e.code === 'ArrowDown') keys.s = false;
        if (e.code === 'KeyA' || e.code === 'ArrowLeft') keys.a = false;
        if (e.code === 'KeyD' || e.code === 'ArrowRight') keys.d = false;
    });

    // Мобильный джойстик
    const joystickZone = document.getElementById('joystick-zone');
    const joystickKnob = document.getElementById('joystick-knob');

    joystickZone.addEventListener('pointerdown', (e) => {
        initAudio();
        isTouchActive = true;
        updateJoystick(e);
    });

    window.addEventListener('pointermove', (e) => {
        if (isTouchActive) updateJoystick(e);
    });

    window.addEventListener('pointerup', () => {
        isTouchActive = false;
        touchMove.x = 0;
        touchMove.y = 0;
        joystickKnob.style.transform = `translate(0px, 0px)`;
    });

    document.getElementById('jump-btn').addEventListener('pointerdown', () => {
        initAudio();
        if (playerPhysics.grounded && gameState === 'PLAYING') {
            playerPhysics.velocity.y = playerPhysics.jumpForce;
            playerPhysics.grounded = false;
            playSound('jump');
        }
    });
}

function updateJoystick(e) {
    const zone = document.getElementById('joystick-zone');
    const rect = zone.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let dx = e.clientX - centerX;
    let dy = e.clientY - centerY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const maxDist = 45;

    if (dist > maxDist) {
        dx = (dx / dist) * maxDist;
        dy = (dy / dist) * maxDist;
    }

    document.getElementById('joystick-knob').style.transform = `translate(${dx}px, ${dy}px)`;
    touchMove.x = dx / maxDist;
    touchMove.y = dy / maxDist;
}

// --- ИГРОВОЙ ЦИКЛ (GAME LOOP) ---
function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();

    if (gameState === 'PLAYING') {
        updateGame(delta);
    }

    renderer.render(scene, camera);
}

function updateGame(delta) {
    // Вращение бананов и портала
    bananas.forEach(b => b.rotation.y += 2 * delta);
    if (portal) portal.rotation.z += 1.5 * delta;

    // Движение игрока
    let moveX = 0;
    let moveZ = 0;

    if (keys.w || keys.arrowUp || touchMove.y < -0.2) moveZ -= 1;
    if (keys.s || keys.arrowDown || touchMove.y > 0.2) moveZ += 1;
    if (keys.a || keys.arrowLeft || touchMove.x < -0.2) moveX -= 1;
    if (keys.d || keys.arrowRight || touchMove.x > 0.2) moveX += 1;

    let isMoving = (moveX !== 0 || moveZ !== 0);

    if (isMoving) {
        const angle = Math.atan2(moveX, moveZ);
        player.rotation.y = angle;
        player.position.x += Math.sin(angle) * playerPhysics.speed;
        player.position.z += Math.cos(angle) * playerPhysics.speed;

        // Анимация конечностей при беге
        const walkCycle = Date.now() * 0.015;
        const leftArm = player.getObjectByName('leftArm');
        const rightArm = player.getObjectByName('rightArm');
        const leftLeg = player.getObjectByName('leftLeg');
        const rightLeg = player.getObjectByName('rightLeg');

        if (leftArm) leftArm.rotation.x = Math.sin(walkCycle) * 0.8;
        if (rightArm) rightArm.rotation.x = -Math.sin(walkCycle) * 0.8;
        if (leftLeg) leftLeg.rotation.x = -Math.sin(walkCycle) * 0.8;
        if (rightLeg) rightLeg.rotation.x = Math.sin(walkCycle) * 0.8;
    }

    // Гравитация и прыжки
    playerPhysics.velocity.y -= playerPhysics.gravity;
    player.position.y += playerPhysics.velocity.y;

    // Проверка столкновений с платформами
    playerPhysics.grounded = false;
    const pBox = new THREE.Box3().setFromObject(player);

    platforms.forEach(plat => {
        const platBox = new THREE.Box3().setFromObject(plat);
        if (pBox.intersectsBox(platBox)) {
            // Если падаем сверху на платформу
            if (playerPhysics.velocity.y < 0 && player.position.y > plat.position.y) {
                player.position.y = plat.position.y + 1.25;
                playerPhysics.velocity.y = 0;
                playerPhysics.grounded = true;
            }
        }
    });

    // Проверка падения в пропасть
    if (player.position.y < -15) {
        playSound('hit');
        loseLife();
    }

    // Сбор бананов
    bananas.forEach((banana, index) => {
        if (player.position.distanceTo(banana.position) < 1.6) {
            scene.remove(banana);
            bananas.splice(index, 1);
            score += 100;
            bananaCount++;
            playSound('banana');
            updateHUD();
        }
    });

    // Столкновение с препятствиями (шипами/дронами)
    obstacles.forEach(obs => {
        if (player.position.distanceTo(obs.position) < 1.1) {
            playSound('hit');
            loseLife();
        }
    });

    // Проверка финиша (портал)
    if (portal && player.position.distanceTo(portal.position) < 2.2) {
        playSound('portal');
        nextLevel();
    }

    // Камера следует за игроком с плавной интерполяцией
    const targetCamX = player.position.x;
    const targetCamY = player.position.y + 6;
    const targetCamZ = player.position.z + 12;

    camera.position.x += (targetCamX - camera.position.x) * 0.1;
    camera.position.y += (targetCamY - camera.position.y) * 0.1;
    camera.position.z += (targetCamZ - camera.position.z) * 0.1;
    camera.lookAt(player.position.x, player.position.y, player.position.z);
}

function loseLife() {
    lives--;
    updateHUD();
    if (lives <= 0) {
        gameOver();
    } else {
        player.position.set(0, 4, 0);
        playerPhysics.velocity.set(0, 0, 0);
    }
}

function nextLevel() {
    level++;
    if (level > 3) {
        winGame();
    } else {
        buildLevel(level);
    }
}

function winGame() {
    gameState = 'WIN';
    document.getElementById('game-over-title').innerText = 'ПОБЕДА!';
    document.getElementById('final-score').innerText = score;
    document.getElementById('game-over-screen').classList.remove('hidden');
    document.getElementById('hud').classList.add('hidden');
    document.getElementById('mobile-controls').classList.add('hidden');
}

function gameOver() {
    gameState = 'GAMEOVER';
    document.getElementById('game-over-title').innerText = 'ИГРА ОКОНЧЕНА';
    document.getElementById('final-score').innerText = score;
    document.getElementById('game-over-screen').classList.remove('hidden');
    document.getElementById('hud').classList.add('hidden');
    document.getElementById('mobile-controls').classList.add('hidden');
}

function updateHUD() {
    document.getElementById('score').innerText = score;
    document.getElementById('bananas').innerText = bananaCount;
    document.getElementById('level').innerText = level;
    document.getElementById('lives').innerText = '❤️'.repeat(Math.max(0, lives));
}

// --- UI И СОСТОЯНИЯ ---
function setupUI() {
    document.getElementById('start-btn').addEventListener('click', () => {
        initAudio();
        startGame();
    });
    document.getElementById('restart-btn').addEventListener('click', () => {
        initAudio();
        restartGame();
    });
    document.getElementById('resume-btn').addEventListener('click', () => {
        initAudio();
        togglePause();
    });
    document.getElementById('restart-btn-pause').addEventListener('click', () => {
        initAudio();
        restartGame();
    });
}

function startGame() {
    document.getElementById('main-menu').classList.add('hidden');
    document.getElementById('pause-screen').classList.add('hidden');
    document.getElementById('game-over-screen').classList.add('hidden');
    document.getElementById('hud').classList.remove('hidden');
    document.getElementById('mobile-controls').classList.remove('hidden');
    score = 0;
    bananaCount = 0;
    level = 1;
    lives = 3;
    buildLevel(level);
    gameState = 'PLAYING';
}

function restartGame() {
    document.getElementById('game-over-screen').classList.add('hidden');
    document.getElementById('pause-screen').classList.add('hidden');
    startGame();
}

function togglePause() {
    if (gameState === 'PLAYING') {
        gameState = 'PAUSED';
        document.getElementById('pause-screen').classList.remove('hidden');
    } else if (gameState === 'PAUSED') {
        gameState = 'PLAYING';
        document.getElementById('pause-screen').classList.add('hidden');
    }
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}