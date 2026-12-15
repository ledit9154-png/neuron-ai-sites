/* ==================================================================
   NEON FALL GUYS — ULTIMATE ENGINE (Three.js & Complete Mechanics)
   ================================================================== */

const GameState = {
    MENU: 'MENU',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    GAMEOVER: 'GAMEOVER'
};

let currentState = GameState.MENU;
let scene, camera, renderer;
let player;
let bots = [];
let obstacles = [];
let platforms = [];
let finishLine;

let activeMap = 'sky';
let playerColor = 0x00f0ff;
let aliveCount = 32;
let gameTimer = 90;
let timerInterval = null;
let audioEnabled = true;

// Input state
const keys = { w: false, a: false, s: false, d: false, space: false, shift: false };
let joystickMove = { x: 0, y: 0 };
let isJumping = false;
let jumpVelocity = 0;
let isDash = false;

// Initialize Everything on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    initUI();
    initThree();
    animate();
});

function initUI() {
    const screens = {
        menu: document.getElementById('main-menu'),
        map: document.getElementById('map-modal'),
        garage: document.getElementById('garage-screen'),
        settings: document.getElementById('settings-screen'),
        hud: document.getElementById('game-hud'),
        pause: document.getElementById('pause-screen'),
        end: document.getElementById('end-screen')
    };

    function showScreen(name) {
        Object.values(screens).forEach(s => s.classList.remove('active'));
        if (screens[name]) screens[name].classList.add('active');
    }

    // Main Menu Buttons
    document.getElementById('btn-play').addEventListener('click', () => {
        startGame();
        showScreen('hud');
    });

    document.getElementById('btn-maps').addEventListener('click', () => showScreen('map'));
    document.getElementById('btn-garage').addEventListener('click', () => showScreen('garage'));
    document.getElementById('btn-settings').addEventListener('click', () => showScreen('settings'));

    // Submenu Back Buttons
    document.getElementById('btn-close-map').addEventListener('click', () => showScreen('menu'));
    document.getElementById('btn-close-garage').addEventListener('click', () => showScreen('menu'));
    document.getElementById('btn-close-settings').addEventListener('click', () => showScreen('menu'));

    // Sound Toggle Button
    const btnSound = document.getElementById('btn-sound');
    btnSound.addEventListener('click', () => {
        audioEnabled = !audioEnabled;
        btnSound.textContent = audioEnabled ? 'ВКЛ' : 'ВЫКЛ';
    });

    // Map selection
    document.querySelectorAll('.map-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.map-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            activeMap = card.dataset.map;
        });
    });

    // Garage color picker
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            playerColor = parseInt(btn.dataset.color);
            if (player && player.mesh) {
                const bodyMesh = player.mesh.children[0];
                if (bodyMesh && bodyMesh.material) {
                    bodyMesh.material.color.setHex(playerColor);
                }
            }
        });
    });

    // Pause & Resume
    document.getElementById('btn-pause').addEventListener('click', () => {
        currentState = GameState.PAUSED;
        showScreen('pause');
    });

    document.getElementById('btn-resume').addEventListener('click', () => {
        currentState = GameState.PLAYING;
        showScreen('hud');
    });

    document.getElementById('btn-restart').addEventListener('click', () => {
        startGame();
        showScreen('hud');
    });

    document.getElementById('btn-quit').addEventListener('click', () => {
        currentState = GameState.MENU;
        showScreen('menu');
    });

    document.getElementById('btn-play-again').addEventListener('click', () => {
        startGame();
        showScreen('hud');
    });

    document.getElementById('btn-menu').addEventListener('click', () => {
        currentState = GameState.MENU;
        showScreen('menu');
    });

    // Keyboard Listeners
    window.addEventListener('keydown', (e) => {
        if (e.code === 'KeyW' || e.code === 'ArrowUp') keys.w = true;
        if (e.code === 'KeyS' || e.code === 'ArrowDown') keys.s = true;
        if (e.code === 'KeyA' || e.code === 'ArrowLeft') keys.a = true;
        if (e.code === 'KeyD' || e.code === 'ArrowRight') keys.d = true;
        if (e.code === 'Space') { keys.space = true; triggerJump(); }
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') isDash = true;
    });

    window.addEventListener('keyup', (e) => {
        if (e.code === 'KeyW' || e.code === 'ArrowUp') keys.w = false;
        if (e.code === 'KeyS' || e.code === 'ArrowDown') keys.s = false;
        if (e.code === 'KeyA' || e.code === 'ArrowLeft') keys.a = false;
        if (e.code === 'KeyD' || e.code === 'ArrowRight') keys.d = false;
        if (e.code === 'Space') keys.space = false;
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') isDash = false;
    });

    // Touch Controls / Buttons
    const btnJump = document.getElementById('btn-jump');
    const btnDash = document.getElementById('btn-dash');

    btnJump.addEventListener('touchstart', (e) => { e.preventDefault(); triggerJump(); }, { passive: false });
    btnJump.addEventListener('click', () => { triggerJump(); });

    btnDash.addEventListener('touchstart', (e) => { e.preventDefault(); isDash = true; }, { passive: false });
    btnDash.addEventListener('touchend', (e) => { e.preventDefault(); isDash = false; }, { passive: false });
    btnDash.addEventListener('mousedown', () => { isDash = true; });
    btnDash.addEventListener('mouseup', () => { isDash = false; });

    // Virtual Joystick
    const zone = document.getElementById('joystickZone');
    const knob = document.getElementById('joystickKnob');
    let joystickActive = false;
    let zoneRect = zone.getBoundingClientRect();

    window.addEventListener('resize', () => {
        zoneRect = zone.getBoundingClientRect();
    });

    zone.addEventListener('pointerdown', (e) => {
        joystickActive = true;
        updateJoystick(e);
    });

    window.addEventListener('pointermove', (e) => {
        if (!joystickActive) return;
        updateJoystick(e);
    });

    window.addEventListener('pointerup', () => {
        joystickActive = false;
        joystickMove.x = 0;
        joystickMove.y = 0;
        knob.style.transform = `translate(0px, 0px)`;
    });

    function updateJoystick(e) {
        const dx = e.clientX - (zoneRect.left + zoneRect.width / 2);
        const dy = e.clientY - (zoneRect.top + zoneRect.height / 2);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 40;

        const angle = Math.atan2(dy, dx);
        const limitedDist = Math.min(dist, maxDist);

        const knX = Math.cos(angle) * limitedDist;
        const knY = Math.sin(angle) * limitedDist;
        knob.style.transform = `translate(${knX}px, ${knY}px)`;

        joystickMove.x = knX / maxDist;
        joystickMove.y = knY / maxDist;
    }
}

function triggerJump() {
    if (!isJumping && currentState === GameState.PLAYING) {
        isJumping = true;
        jumpVelocity = 0.25;
    }
}

function initThree() {
    const container = document.getElementById('canvas-container');
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b061a);
    scene.fog = new THREE.FogExp2(0x0b061a, 0.015);

    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x00f0ff, 1.2);
    dirLight.position.set(50, 100, 50);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0xff007f, 2, 100);
    pointLight.position.set(0, 20, 0);
    scene.add(pointLight);

    window.addEventListener('resize', onWindowResize);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function createMap() {
    // Clear previous map objects safely
    obstacles.forEach(o => scene.remove(o.mesh));
    platforms.forEach(p => scene.remove(p));
    if (finishLine) scene.remove(finishLine);
    obstacles = [];
    platforms = [];

    // Ground Track
    const trackGeo = new THREE.BoxGeometry(16, 2, 300);
    const trackMat = new THREE.MeshStandardMaterial({ color: 0x1c103b, roughness: 0.3 });
    const track = new THREE.Mesh(trackGeo, trackMat);
    track.position.set(0, -1, 140);
    track.receiveShadow = true;
    scene.add(track);
    platforms.push(track);

    // Side Neon Glow Rails
    const railGeo = new THREE.BoxGeometry(0.5, 2, 300);
    const railMat = new THREE.MeshStandardMaterial({ color: 0x00f0ff, emissive: 0x00f0ff });
    const leftRail = new THREE.Mesh(railGeo, railMat);
    leftRail.position.set(-8, 0, 140);
    scene.add(leftRail);
    const rightRail = new THREE.Mesh(railGeo, railMat);
    rightRail.position.set(8, 0, 140);
    scene.add(rightRail);

    // Obstacles based on selected map type
    for (let i = 40; i < 270; i += 35) {
        if (activeMap === 'spin' || activeMap === 'race') {
            const spinnerGeo = new THREE.BoxGeometry(12, 1, 2);
            const spinnerMat = new THREE.MeshStandardMaterial({ color: 0xff007f, emissive: 0xff007f, roughness: 0.1 });
            const spinner = new THREE.Mesh(spinnerGeo, spinnerMat);
            spinner.position.set(0, 1, i);
            spinner.castShadow = true;
            scene.add(spinner);
            obstacles.push({ mesh: spinner, type: 'spinner', speed: 0.035 + Math.random() * 0.025, z: i });
        } else if (activeMap === 'color') {
            const plateGeo = new THREE.BoxGeometry(4, 0.4, 4);
            const plateMat = new THREE.MeshStandardMaterial({ color: Math.random() > 0.5 ? 0x00f0ff : 0xffe600, emissive: 0x222222 });
            const plate = new THREE.Mesh(plateGeo, plateMat);
            plate.position.set((Math.random() - 0.5) * 10, 0.2, i);
            plate.castShadow = true;
            plate.receiveShadow = true;
            scene.add(plate);
            obstacles.push({ mesh: plate, type: 'colorPlate', collapseTimer: Math.random() * 100 });
        } else {
            const wallGeo = new THREE.BoxGeometry(4, 3, 2);
            const wallMat = new THREE.MeshStandardMaterial({ color: 0xffe600, emissive: 0x333300 });
            const wall = new THREE.Mesh(wallGeo, wallMat);
            wall.position.set((Math.random() - 0.5) * 10, 1.5, i);
            wall.castShadow = true;
            scene.add(wall);
            platforms.push(wall);
        }
    }

    // Finish Line
    const finishGeo = new THREE.BoxGeometry(16, 6, 2);
    const finishMat = new THREE.MeshStandardMaterial({ color: 0xffe600, emissive: 0xffe600, wireframe: true });
    finishLine = new THREE.Mesh(finishGeo, finishMat);
    finishLine.position.set(0, 3, 290);
    scene.add(finishLine);
}

class Character {
    constructor(color, isPlayer = false, name = 'Bot') {
        this.isPlayer = isPlayer;
        this.name = name;
        this.speed = 0.22 + (isPlayer ? 0 : Math.random() * 0.08);
        this.zPos = 5;
        this.xPos = (Math.random() - 0.5) * 12;
        this.yPos = 0;
        this.yVel = 0;
        this.finished = false;

        // Create 3D Capsule-like Character Geometry
        const group = new THREE.Group();

        const bodyMat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.2, metalness: 0.1 });
        const bodyGeo = new THREE.SphereGeometry(0.8, 16, 16);
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.position.y = 1;
        body.castShadow = true;
        group.add(body);

        // Eyes
        const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const eyeGeo = new THREE.SphereGeometry(0.18, 8, 8);
        
        const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
        leftEye.position.set(0.3, 1.2, 0.7);
        group.add(leftEye);

        const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
        rightEye.position.set(-0.3, 1.2, 0.7);
        group.add(rightEye);

        scene.add(group);
        this.mesh = group;
        this.mesh.position.set(this.xPos, this.yPos, this.zPos);
    }

    update(delta) {
        if (this.finished) return;

        if (this.isPlayer) {
            let moveX = 0;
            let moveZ = 0;

            if (keys.w || joystickMove.y < -0.1) moveZ += 1;
            if (keys.s || joystickMove.y > 0.1) moveZ -= 1;
            if (keys.a || joystickMove.x < -0.1) moveX -= 1;
            if (keys.d || joystickMove.x > 0.1) moveX += 1;

            const currentSpeed = isDash ? this.speed * 1.6 : this.speed;
            if (moveZ !== 0 || moveX !== 0) {
                const len = Math.sqrt(moveX * moveX + moveZ * moveZ);
                this.xPos += (moveX / len) * currentSpeed;
                this.zPos += (moveZ / len) * currentSpeed;
            }

            // Jump Physics
            if (isJumping) {
                this.yPos += jumpVelocity;
                jumpVelocity -= 0.014;
                if (this.yPos <= 0) {
                    this.yPos = 0;
                    isJumping = false;
                }
            }

            // Bounds
            this.xPos = Math.max(-7.5, Math.min(7.5, this.xPos));
        } else {
            // Bot AI logic
            this.zPos += this.speed;
            this.xPos += Math.sin(this.zPos * 0.1) * 0.03;
            this.xPos = Math.max(-7.5, Math.min(7.5, this.xPos));

            // Bot random jumping over obstacles
            if (Math.abs(this.zPos % 35 - 17) < 1 && Math.random() < 0.06 && this.yPos === 0) {
                this.yVel = 0.22;
            }
            if (this.yPos > 0 || this.yVel !== 0) {
                this.yPos += this.yVel;
                this.yVel -= 0.014;
                if (this.yPos <= 0) {
                    this.yPos = 0;
                    this.yVel = 0;
                }
            }
        }

        this.mesh.position.set(this.xPos, this.yPos, this.zPos);

        // Collision check with spinners
        obstacles.forEach(o => {
            if (o.type === 'spinner') {
                const distZ = Math.abs(this.zPos - o.mesh.position.z);
                const distX = Math.abs(this.xPos - o.mesh.position.x);
                if (distZ < 1.2 && distX < 6 && this.yPos < 1.5) {
                    // Knockback on hit
                    this.zPos -= 2.5;
                    this.xPos += (Math.random() - 0.5) * 3;
                }
            }
        });

        // Check finish line
        if (this.zPos >= 290 && !this.finished) {
            this.finished = true;
            if (this.isPlayer) {
                endGame(true);
            }
        }
    }

    destroy() {
        if (this.mesh) scene.remove(this.mesh);
    }
}

function startGame() {
    currentState = GameState.PLAYING;
    aliveCount = 32;
    gameTimer = 90;
    if (timerInterval) clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        if (currentState === GameState.PLAYING) {
            gameTimer--;
            const mins = String(Math.floor(gameTimer / 60)).padStart(2, '0');
            const secs = String(gameTimer % 60).padStart(2, '0');
            document.getElementById('hud-timer').textContent = `${mins}:${secs}`;
            if (gameTimer <= 0) {
                clearInterval(timerInterval);
                endGame(false);
            }
        }
    }, 1000);

    createMap();

    // Clear existing characters
    if (player) player.destroy();
    bots.forEach(b => b.destroy());
    bots = [];

    // Create Player
    player = new Character(playerColor, true, 'Игрок');

    // Create 31 Bots
    const botColors = [0xff007f, 0xffe600, 0x7f00ff, 0x00ff66, 0xff5ca8, 0x22d3ee];
    for (let i = 0; i < 31; i++) {
        const col = botColors[Math.floor(Math.random() * botColors.length)];
        bots.push(new Character(col, false, `Bot_${i+1}`));
    }
}

function endGame(won) {
    currentState = GameState.GAMEOVER;
    if (timerInterval) clearInterval(timerInterval);
    const endScreen = document.getElementById('end-screen');
    const endTitle = document.getElementById('end-title');
    const endStats = document.getElementById('end-stats');

    if (won) {
        endTitle.textContent = 'ПОБЕДА!';
        endStats.textContent = 'Вы успешно прошли полосу препятствий и заняли 1 место!';
    } else {
        endTitle.textContent = 'ПОРАЖЕНИЕ';
        endStats.textContent = 'Время вышло! Попробуйте снова.';
    }
    endScreen.classList.add('active');
}

// Main Animation Loop
function animate() {
    requestAnimationFrame(animate);

    if (currentState === GameState.PLAYING) {
        const delta = 0.016;

        // Update obstacles rotation / behavior
        obstacles.forEach(o => {
            if (o.type === 'spinner') {
                o.mesh.rotation.y += o.speed;
            }
        });

        // Update Player
        if (player) player.update(delta);

        // Update Bots
        let activeBots = 0;
        bots.forEach(b => {
            b.update(delta);
            if (!b.finished) activeBots++;
        });

        aliveCount = activeBots + (player && !player.finished ? 1 : 0);
        document.getElementById('hud-alive').textContent = Math.max(1, aliveCount);

        // Smooth Third-Person Camera Follow
        if (player && player.mesh) {
            const targetCamPos = new THREE.Vector3(
                player.mesh.position.x,
                player.mesh.position.y + 5,
                player.mesh.position.z - 10
            );
            camera.position.lerp(targetCamPos, 0.1);
            camera.lookAt(player.mesh.position.x, player.mesh.position.y + 1, player.mesh.position.z + 5);
        }
    }

    if (renderer && scene && camera) {
        renderer.render(scene, camera);
    }
}