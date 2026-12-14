let scene, camera, renderer;
let player, playerGroup;
let lanes = [-2.5, 0, 2.5];
let currentLane = 1;
let targetX = 0;

let isJumping = false;
let jumpVelocity = 0;
const gravity = -0.025;
const jumpForce = 0.45;
const groundY = 0.5;

let gameSpeed = 0.35;
let baseSpeed = 0.35;
let maxSpeed = 0.8;
let speedIncrement = 0.00005;

let score = 0;
let coins = 0;
let highScore = 0;
let totalCoins = 0;

try {
    highScore = parseInt(localStorage.getItem('neon_rush_highscore')) || 0;
    totalCoins = parseInt(localStorage.getItem('neon_rush_total_coins')) || 0;
} catch (e) {
    console.warn('LocalStorage недоступен:', e);
}

let gameState = 'START';
let obstacles = [];
let collectibleCoins = [];
let buildingRows = [];

const startScreen = document.getElementById('start-screen');
const pauseScreen = document.getElementById('pause-screen');
const gameoverScreen = document.getElementById('gameover-screen');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resumeBtn = document.getElementById('resume-btn');
const restartFromPauseBtn = document.getElementById('restart-from-pause-btn');
const restartBtn = document.getElementById('restart-btn');
const scoreDisplay = document.getElementById('score-display');
const coinsDisplay = document.getElementById('coins-display');
const highScoreVal = document.getElementById('high-score-val');
const totalCoinsVal = document.getElementById('total-coins-val');
const finalScore = document.getElementById('final-score');
const finalCoins = document.getElementById('final-coins');

highScoreVal.textContent = highScore;
totalCoinsVal.textContent = totalCoins;

function init() {
    const container = document.getElementById('game-container');

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080B18);
    scene.fog = new THREE.FogExp2(0x080B18, 0.035);

    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 4, 8);
    camera.lookAt(0, 1, -5);

    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x22D3EE, 1.5);
    dirLight.position.set(10, 20, 10);
    scene.add(dirLight);

    const neonLight1 = new THREE.PointLight(0xA855F7, 2, 50);
    neonLight1.position.set(-5, 5, -10);
    scene.add(neonLight1);

    const neonLight2 = new THREE.PointLight(0xF472B6, 2, 50);
    neonLight2.position.set(5, 5, -20);
    scene.add(neonLight2);

    createEnvironment();
    createPlayer();

    window.addEventListener('resize', onWindowResize);
    setupControls();

    animate();
}

function createEnvironment() {
    const roadGeometry = new THREE.PlaneGeometry(10, 600);
    const roadMaterial = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.2,
        metalness: 0.8
    });
    const road = new THREE.Mesh(roadGeometry, roadMaterial);
    road.rotation.x = -Math.PI / 2;
    road.position.z = -250;
    scene.add(road);

    for (let i = -1; i <= 1; i += 2) {
        const lineGeo = new THREE.BoxGeometry(0.1, 0.05, 600);
        const lineMat = new THREE.MeshBasicMaterial({ color: 0x22D3EE });
        const line = new THREE.Mesh(lineGeo, lineMat);
        line.position.set(i * 1.25, 0.02, -250);
        scene.add(line);
    }

    const buildingMat = new THREE.MeshStandardMaterial({
        color: 0x11182b,
        roughness: 0.5,
        metalness: 0.5
    });

    for (let i = 0; i < 40; i++) {
        const zPos = -i * 25;
        createBuildingPair(zPos, buildingMat);
    }
}

function createBuildingPair(zPos, bMat) {
    const createSideBuilding = (x) => {
        const width = 3 + Math.random() * 4;
        const height = 15 + Math.random() * 25;
        const depth = 6 + Math.random() * 6;

        const geo = new THREE.BoxGeometry(width, height, depth);
        const mesh = new THREE.Mesh(geo, bMat);
        mesh.position.set(x, height / 2, zPos);
        scene.add(mesh);

        const wireGeo = new THREE.EdgesGeometry(geo);
        const wireMat = new THREE.LineBasicMaterial({ color: x < 0 ? 0x22D3EE : 0xF472B6 });
        const wireframe = new THREE.LineSegments(wireGeo, wireMat);
        wireframe.position.copy(mesh.position);
        scene.add(wireframe);

        buildingRows.push(mesh);
        buildingRows.push(wireframe);
    };

    createSideBuilding(-9 - Math.random() * 5);
    createSideBuilding(9 + Math.random() * 5);
}

function createPlayer() {
    playerGroup = new THREE.Group();

    const bodyGeo = new THREE.BoxGeometry(0.6, 0.9, 0.4);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x22D3EE, emissive: 0x0ea5e9, emissiveIntensity: 0.5 });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 0.45;
    playerGroup.add(body);

    const headGeo = new THREE.BoxGeometry(0.4, 0.4, 0.4);
    const headMat = new THREE.MeshStandardMaterial({ color: 0xF472B6, emissive: 0xdb2777, emissiveIntensity: 0.6 });
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 1.1;
    playerGroup.add(head);

    const visorGeo = new THREE.BoxGeometry(0.42, 0.12, 0.2);
    const visorMat = new THREE.MeshBasicMaterial({ color: 0x22D3EE });
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.position.set(0, 1.15, -0.15);
    playerGroup.add(visor);

    playerGroup.position.set(0, groundY, 0);
    scene.add(playerGroup);
    player = playerGroup;
}

let spawnTimer = 0;

function spawnEntities() {
    if (spawnTimer > 0) {
        spawnTimer -= gameSpeed;
        return;
    }

    spawnTimer = 45 - Math.min(gameSpeed * 25, 25);

    const laneIndex = Math.floor(Math.random() * 3);
    const zSpawn = -120;
    const rand = Math.random();

    if (rand < 0.5) {
        const obsType = Math.random() > 0.5 ? 'barrier' : 'gate';
        
        if (obsType === 'barrier') {
            const geo = new THREE.BoxGeometry(1.8, 1.2, 0.6);
            const mat = new THREE.MeshStandardMaterial({ color: 0xF472B6, emissive: 0x9f1239, emissiveIntensity: 0.8 });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(lanes[laneIndex], 0.6, zSpawn);
            scene.add(mesh);
            obstacles.push({ mesh, type: 'barrier', lane: laneIndex, active: true });
        } else {
            const geo = new THREE.BoxGeometry(1.8, 0.5, 0.6);
            const mat = new THREE.MeshStandardMaterial({ color: 0xA855F7, emissive: 0x581c87, emissiveIntensity: 0.8 });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(lanes[laneIndex], 2.2, zSpawn);
            scene.add(mesh);
            obstacles.push({ mesh, type: 'high', lane: laneIndex, active: true });
        }
    } else {
        for (let i = 0; i < 4; i++) {
            const coinGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.1, 16);
            const coinMat = new THREE.MeshStandardMaterial({ color: 0xFFE600, emissive: 0xca8a04, emissiveIntensity: 0.9 });
            const coin = new THREE.Mesh(coinGeo, coinMat);
            coin.rotation.x = Math.PI / 2;
            coin.position.set(lanes[laneIndex], 0.8, zSpawn - (i * 2.5));
            scene.add(coin);
            collectibleCoins.push({ mesh: coin, active: true });
        }
    }
}

function setupControls() {
    window.addEventListener('keydown', (e) => {
        if (gameState !== 'PLAYING') return;

        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
            moveLane(-1);
            e.preventDefault();
        } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
            moveLane(1);
            e.preventDefault();
        } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
            jump();
            e.preventDefault();
        }
    });

    const touchLeft = document.getElementById('touch-left');
    const touchRight = document.getElementById('touch-right');
    const touchJump = document.getElementById('touch-jump');

    if (touchLeft) touchLeft.addEventListener('click', (e) => { e.preventDefault(); moveLane(-1); });
    if (touchRight) touchRight.addEventListener('click', (e) => { e.preventDefault(); moveLane(1); });
    if (touchJump) touchJump.addEventListener('click', (e) => { e.preventDefault(); jump(); });

    if (startBtn) startBtn.addEventListener('click', startGame);
    if (pauseBtn) pauseBtn.addEventListener('click', pauseGame);
    if (resumeBtn) resumeBtn.addEventListener('click', resumeGame);
    if (restartFromPauseBtn) restartFromPauseBtn.addEventListener('click', restartGame);
    if (restartBtn) restartBtn.addEventListener('click', restartGame);
}

function moveLane(direction) {
    currentLane += direction;
    if (currentLane < 0) currentLane = 0;
    if (currentLane > 2) currentLane = 2;
    targetX = lanes[currentLane];
}

function jump() {
    if (!isJumping) {
        isJumping = true;
        jumpVelocity = jumpForce;
    }
}

function startGame() {
    if (startScreen) startScreen.classList.add('hidden');
    resetGameVariables();
    gameState = 'PLAYING';
}

function pauseGame() {
    if (gameState === 'PLAYING') {
        gameState = 'PAUSED';
        if (pauseScreen) pauseScreen.classList.remove('hidden');
    }
}

function resumeGame() {
    if (pauseScreen) pauseScreen.classList.add('hidden');
    gameState = 'PLAYING';
}

function restartGame() {
    if (pauseScreen) pauseScreen.classList.add('hidden');
    if (gameoverScreen) gameoverScreen.classList.add('hidden');
    resetGameVariables();
    gameState = 'PLAYING';
}

function resetGameVariables() {
    score = 0;
    coins = 0;
    gameSpeed = baseSpeed;
    currentLane = 1;
    targetX = 0;
    if (player) player.position.set(0, groundY, 0);
    isJumping = false;

    obstacles.forEach(obs => scene.remove(obs.mesh));
    obstacles = [];
    collectibleCoins.forEach(c => scene.remove(c.mesh));
    collectibleCoins = [];

    if (scoreDisplay) scoreDisplay.textContent = '0';
    if (coinsDisplay) coinsDisplay.textContent = '0';
}

function gameOver() {
    gameState = 'GAMEOVER';
    if (finalScore) finalScore.textContent = Math.floor(score);
    if (finalCoins) finalCoins.textContent = coins;

    if (score > highScore) {
        highScore = Math.floor(score);
        try {
            localStorage.setItem('neon_rush_highscore', highScore);
        } catch (e) {}
        if (highScoreVal) highScoreVal.textContent = highScore;
    }

    totalCoins = parseInt(totalCoins) + coins;
    try {
        localStorage.setItem('neon_rush_total_coins', totalCoins);
    } catch (e) {}
    if (totalCoinsVal) totalCoinsVal.textContent = totalCoins;

    if (gameoverScreen) gameoverScreen.classList.remove('hidden');
}

function animate() {
    requestAnimationFrame(animate);

    if (gameState === 'PLAYING') {
        if (gameSpeed < maxSpeed) {
            gameSpeed += speedIncrement;
        }

        score += gameSpeed * 2;
        if (scoreDisplay) scoreDisplay.textContent = Math.floor(score);

        if (player) {
            player.position.x += (targetX - player.position.x) * 0.2;

            if (isJumping) {
                player.position.y += jumpVelocity;
                jumpVelocity += gravity;

                if (player.position.y <= groundY) {
                    player.position.y = groundY;
                    isJumping = false;
                    jumpVelocity = 0;
                }
            }
        }

        spawnEntities();

        for (let i = obstacles.length - 1; i >= 0; i--) {
            let obs = obstacles[i];
            obs.mesh.position.z += gameSpeed;

            if (obs.active && obs.mesh.position.z > -1.5 && obs.mesh.position.z < 1.5) {
                if (obs.lane === currentLane) {
                    if (obs.type === 'barrier' && player.position.y < 1.2) {
                        gameOver();
                    } else if (obs.type === 'high' && player.position.y < 1.5) {
                        gameOver();
                    }
                }
            }

            if (obs.mesh.position.z > 10) {
                scene.remove(obs.mesh);
                obstacles.splice(i, 1);
            }
        }

        for (let i = collectibleCoins.length - 1; i >= 0; i--) {
            let c = collectibleCoins[i];
            c.mesh.position.z += gameSpeed;
            c.mesh.rotation.z += 0.05;

            if (c.active && c.mesh.position.z > -1.5 && c.mesh.position.z < 1.5) {
                let coinLane = -1;
                if (Math.abs(c.mesh.position.x - (-2.5)) < 0.5) coinLane = 0;
                else if (Math.abs(c.mesh.position.x - 0) < 0.5) coinLane = 1;
                else if (Math.abs(c.mesh.position.x - 2.5) < 0.5) coinLane = 2;

                if (coinLane === currentLane) {
                    coins++;
                    if (coinsDisplay) coinsDisplay.textContent = coins;
                    scene.remove(c.mesh);
                    collectibleCoins.splice(i, 1);
                    continue;
                }
            }

            if (c.mesh.position.z > 10) {
                scene.remove(c.mesh);
                collectibleCoins.splice(i, 1);
            }
        }

        buildingRows.forEach(b => {
            b.position.z += gameSpeed;
            if (b.position.z > 20) {
                b.position.z -= 1000;
            }
        });
    }

    if (renderer && scene && camera) {
        renderer.render(scene, camera);
    }
}

function onWindowResize() {
    if (!camera || !renderer) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

window.onload = init;