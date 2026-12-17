let scene, camera, renderer, car;
let buildings = [];
let obstacles = [];
let keys = { forward: false, backward: false, left: false, right: false, handbrake: false };

// Car physics parameters
let carPos = { x: 0, z: 0, angle: 0 };
let carSpeed = 0;
let maxSpeed = 1.2;
let acceleration = 0.015;
let deceleration = 0.01;
let turnSpeed = 0.035;
let score = 0;
let isGameOver = false;
let clock = new THREE.Clock();

init();

function init() {
    // Scene setup
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050510);
    scene.fog = new THREE.FogExp2(0x050510, 0.015);

    // Camera setup
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    
    // Renderer setup
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    document.body.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x00ffff, 0.8);
    dirLight.position.set(50, 100, 50);
    scene.add(dirLight);

    // Build City World
    createCity();

    // Create Player Car (Detailed Procedural 3D Model)
    createCar();

    // Event Listeners
    window.addEventListener('resize', onWindowResize, false);
    setupInput();

    // Remove loading screen
    setTimeout(() => {
        const loader = document.getElementById('loading-screen');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => loader.remove(), 500);
        }
    }, 500);

    // Start animation loop with clock
    clock.start();
    animate();
}

function createCity() {
    // Ground grid / road system
    const groundGeo = new THREE.PlaneGeometry(600, 600);
    const groundMat = new THREE.MeshStandardMaterial({ 
        color: 0x111122, 
        roughness: 0.8,
        metalness: 0.2
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Grid lines (Roads & Neon lines)
    const gridHelper = new THREE.GridHelper(600, 60, 0x00ffff, 0x222244);
    gridHelper.position.y = 0.05;
    scene.add(gridHelper);

    // Generate City Blocks & Buildings
    const buildingMat = new THREE.MeshStandardMaterial({
        color: 0x0a0a1a,
        roughness: 0.5,
        metalness: 0.8
    });

    const neonColors = [0x00ffff, 0xff0077, 0x00ff66, 0x7700ff, 0xffaa00];

    for (let x = -250; x <= 250; x += 40) {
        for (let z = -250; z <= 250; z += 40) {
            // Leave roads empty around center
            if (Math.abs(x) < 20 || Math.abs(z) < 20) continue;

            const width = 25 + Math.random() * 10;
            const depth = 25 + Math.random() * 10;
            const height = 30 + Math.random() * 80;

            const bGeo = new THREE.BoxGeometry(width, height, depth);
            const building = new THREE.Mesh(bGeo, buildingMat);
            building.position.set(x + (Math.random() * 10 - 5), height / 2, z + (Math.random() * 10 - 5));
            building.castShadow = true;
            building.receiveShadow = true;
            scene.add(building);
            buildings.push(building);

            // Add Neon strips on buildings
            if (Math.random() > 0.4) {
                const neonCol = neonColors[Math.floor(Math.random() * neonColors.length)];
                const neonMat = new THREE.MeshBasicMaterial({ color: neonCol });
                const stripGeo = new THREE.BoxGeometry(width + 0.2, 1, depth + 0.2);
                const strip = new THREE.Mesh(stripGeo, neonMat);
                strip.position.set(building.position.x, height * (0.3 + Math.random() * 0.5), building.position.z);
                scene.add(strip);
            }

            // Spawn random obstacles (barriers / cones) on streets
            if (Math.random() > 0.7 && Math.abs(x) > 40 && Math.abs(z) > 40) {
                const obsGeo = new THREE.BoxGeometry(3, 2, 3);
                const obsMat = new THREE.MeshStandardMaterial({ color: 0xff0077, emissive: 0xff0077, emissiveIntensity: 0.5 });
                const obstacle = new THREE.Mesh(obsGeo, obsMat);
                obstacle.position.set(x - 15, 1, z);
                scene.add(obstacle);
                obstacles.push(obstacle);
            }
        }
    }
}

function createCar() {
    car = new THREE.Group();

    // Car Body
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xff0055, metalness: 0.9, roughness: 0.1 });
    const cabinMat = new THREE.MeshStandardMaterial({ color: 0x111122, metalness: 0.9, roughness: 0.2 });

    const lowerGeo = new THREE.BoxGeometry(2, 0.8, 4);
    const lowerMesh = new THREE.Mesh(lowerGeo, bodyMat);
    lowerMesh.position.y = 0.6;
    lowerMesh.castShadow = true;
    car.add(lowerMesh);

    const upperGeo = new THREE.BoxGeometry(1.6, 0.7, 2);
    const upperMesh = new THREE.Mesh(upperGeo, cabinMat);
    upperMesh.position.set(0, 1.3, -0.2);
    upperMesh.castShadow = true;
    car.add(upperMesh);

    // Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.4, 16);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 });

    const wheelPositions = [
        [-1.1, 0.4, 1.3],
        [1.1, 0.4, 1.3],
        [-1.1, 0.4, -1.3],
        [1.1, 0.4, -1.3]
    ];

    car.wheels = [];
    wheelPositions.forEach(pos => {
        const wheel = new THREE.Mesh(wheelGeo, wheelMat);
        wheel.position.set(...pos);
        wheel.castShadow = true;
        car.add(wheel);
        car.wheels.push(wheel);
    });

    // Neon Glow under car
    const underGlowGeo = new THREE.PlaneGeometry(2.4, 4.4);
    const underGlowMat = new THREE.MeshBasicMaterial({ color: 0x00ffff, side: THREE.DoubleSide });
    const underGlow = new THREE.Mesh(underGlowGeo, underGlowMat);
    underGlow.rotation.x = Math.PI / 2;
    underGlow.position.y = 0.1;
    car.add(underGlow);

    scene.add(car);
}

function setupInput() {
    window.addEventListener('keydown', (e) => {
        if (e.code === 'ArrowUp' || e.code === 'KeyW') keys.forward = true;
        if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.backward = true;
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;
        if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
        if (e.code === 'Space') {
            keys.handbrake = true;
            e.preventDefault();
        }
    });

    window.addEventListener('keyup', (e) => {
        if (e.code === 'ArrowUp' || e.code === 'KeyW') keys.forward = false;
        if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.backward = false;
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
        if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
        if (e.code === 'Space') keys.handbrake = false;
    });

    // Mobile controls binding
    const bindTouch = (id, keyName) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        btn.addEventListener('pointerdown', (e) => { e.preventDefault(); keys[keyName] = true; btn.classList.add('active'); });
        btn.addEventListener('pointerup', (e) => { e.preventDefault(); keys[keyName] = false; btn.classList.remove('active'); });
        btn.addEventListener('pointercancel', (e) => { e.preventDefault(); keys[keyName] = false; btn.classList.remove('active'); });
        btn.addEventListener('pointerleave', (e) => { e.preventDefault(); keys[keyName] = false; btn.classList.remove('active'); });
    };

    bindTouch('btn-left', 'left');
    bindTouch('btn-right', 'right');
    bindTouch('btn-gas', 'forward');
    bindTouch('btn-brake', 'backward');
    bindTouch('btn-handbrake', 'handbrake');

    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            resetGame();
        });
    }
}

function updateCar(delta) {
    if (isGameOver) return;

    // Frame-rate independent scaling factor
    const dt = Math.min(delta, 0.1) / 0.016;

    // Acceleration / Braking
    if (keys.forward) {
        carSpeed += acceleration * dt;
        if (carSpeed > maxSpeed) carSpeed = maxSpeed;
        score += Math.round(Math.abs(carSpeed) * 2 * dt);
    } else if (keys.backward) {
        carSpeed -= acceleration * dt;
        if (carSpeed < -maxSpeed / 3) carSpeed = -maxSpeed / 3;
    } else {
        if (carSpeed > 0) {
            carSpeed -= deceleration * dt;
            if (carSpeed < 0) carSpeed = 0;
        }
        if (carSpeed < 0) {
            carSpeed += deceleration * dt;
            if (carSpeed > 0) carSpeed = 0;
        }
    }

    if (keys.handbrake) {
        carSpeed *= Math.pow(0.92, dt);
    }

    // Steering
    let currentTurnSpeed = turnSpeed * (Math.abs(carSpeed) / maxSpeed) * dt;
    if (Math.abs(carSpeed) > 0.01) {
        if (keys.left) carPos.angle += currentTurnSpeed;
        if (keys.right) carPos.angle -= currentTurnSpeed;
    }

    // Move car
    carPos.x += Math.sin(carPos.angle) * carSpeed * dt;
    carPos.z += Math.cos(carPos.angle) * carSpeed * dt;

    // Boundary check (City limits)
    if (Math.abs(carPos.x) > 290 || Math.abs(carPos.z) > 290) {
        carSpeed = -carSpeed * 0.5;
        carPos.x = Math.max(-290, Math.min(290, carPos.x));
        carPos.z = Math.max(-290, Math.min(290, carPos.z));
    }

    // Obstacles collision check
    for (let obs of obstacles) {
        const dx = carPos.x - obs.position.x;
        const dz = carPos.z - obs.position.z;
        const dist = Math.sqrt(dx * dx + dz * dz);
        if (dist < 2.2) {
            gameOver();
            return;
        }
    }

    // Update car mesh transform
    car.position.set(carPos.x, 0, carPos.z);
    car.rotation.y = carPos.angle;

    // Rotate wheels when moving
    if (car.wheels) {
        car.wheels.forEach(w => w.rotation.x += carSpeed * 2 * dt);
    }

    // Camera follow
    const targetCameraPos = new THREE.Vector3(
        carPos.x - Math.sin(carPos.angle) * 10,
        4.5,
        carPos.z - Math.cos(carPos.angle) * 10
    );
    camera.position.lerp(targetCameraPos, 0.1 * dt);

    const lookAtPos = new THREE.Vector3(
        carPos.x + Math.sin(carPos.angle) * 5,
        1.5,
        carPos.z + Math.cos(carPos.angle) * 5
    );
    camera.lookAt(lookAtPos);

    // Update HUD
    const speedElem = document.getElementById('speed-val');
    const scoreElem = document.getElementById('score-val');
    if (speedElem) speedElem.innerText = Math.round(Math.abs(carSpeed) * 120);
    if (scoreElem) scoreElem.innerText = score;
}

function gameOver() {
    isGameOver = true;
    const finalScoreElem = document.getElementById('final-score');
    const gameOverScreen = document.getElementById('game-over-screen');
    if (finalScoreElem) finalScoreElem.innerText = score;
    if (gameOverScreen) gameOverScreen.classList.remove('hidden');
}

function resetGame() {
    isGameOver = false;
    carPos = { x: 0, z: 0, angle: 0 };
    carSpeed = 0;
    score = 0;
    const gameOverScreen = document.getElementById('game-over-screen');
    if (gameOverScreen) gameOverScreen.classList.add('hidden');
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);
    const delta = clock.getDelta();
    updateCar(delta);
    renderer.render(scene, camera);
}
