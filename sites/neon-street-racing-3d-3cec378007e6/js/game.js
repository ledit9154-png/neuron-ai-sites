/**
 * NEON HORIZON // Street Racing 3D
 * Core Engine & Gameplay Logic using Three.js & GLTFLoader
 */

const STATE = {
    MENU: 'MENU',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    GAMEOVER: 'GAMEOVER'
};

class GameApp {
    constructor() {
        this.currentState = STATE.MENU;
        this.score = 0;
        this.highScore = localStorage.getItem('neon_horizon_highscore') || 0;
        this.speed = 0;
        this.maxSpeed = 120;
        this.nitroSpeed = 220;
        this.nitro = 100;
        this.isNitroActive = false;

        this.input = {
            left: false,
            right: false,
            up: false,
            down: false,
            nitro: false
        };

        this.trafficCars = [];
        this.buildings = [];
        this.roadLength = 600;
        this.mixer = null; // AnimationMixer for GLTF clips
        this.animations = [];

        this.initThree();
        this.initWorld();
        this.initPlayerCar();
        this.initUI();
        this.initEvents();

        this.clock = new THREE.Clock();
        this.animate = this.animate.bind(this);
        requestAnimationFrame(this.animate);
    }

    initThree() {
        const container = document.getElementById('canvas-container');
        
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x050814);
        this.scene.fog = new THREE.FogExp2(0x050814, 0.012);

        this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(0, 4.5, -9);
        this.camera.lookAt(0, 1, 3);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        container.appendChild(this.renderer.domElement);

        const ambientLight = new THREE.AmbientLight(0x1a2b4c, 1.5);
        this.scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0x00d4ff, 1.0);
        dirLight.position.set(20, 40, -20);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = 1024;
        dirLight.shadow.mapSize.height = 1024;
        this.scene.add(dirLight);
    }

    initWorld() {
        const roadWidth = 18;
        const roadGeometry = new THREE.PlaneGeometry(roadWidth, this.roadLength);
        const roadMat = new THREE.MeshStandardMaterial({
            color: 0x111622,
            roughness: 0.3,
            metalness: 0.8
        });
        this.road = new THREE.Mesh(roadGeometry, roadMat);
        this.road.rotation.x = -Math.PI / 2;
        this.road.receiveShadow = true;
        this.scene.add(this.road);

        const lineGeo = new THREE.PlaneGeometry(0.4, 4);
        const lineMat = new THREE.MeshBasicMaterial({ color: 0x00d4ff });
        
        for (let i = -this.roadLength / 2; i < this.roadLength / 2; i += 12) {
            const line = new THREE.Mesh(lineGeo, lineMat);
            line.rotation.x = -Math.PI / 2;
            line.position.set(0, 0.02, i);
            this.scene.add(line);
        }

        const barrierMat = new THREE.MeshBasicMaterial({ color: 0x795cff });
        const leftBarrierGeo = new THREE.BoxGeometry(0.5, 0.8, this.roadLength);
        const leftBarrier = new THREE.Mesh(leftBarrierGeo, barrierMat);
        leftBarrier.position.set(-roadWidth / 2 - 0.25, 0.4, 0);
        this.scene.add(leftBarrier);

        const rightBarrier = new THREE.Mesh(leftBarrierGeo, barrierMat);
        rightBarrier.position.set(roadWidth / 2 + 0.25, 0.4, 0);
        this.scene.add(rightBarrier);

        const buildingColors = [0x111b30, 0x1a1230, 0x0c2233, 0x1f1124];
        for (let z = -this.roadLength / 2; z < this.roadLength / 2; z += 25) {
            this.createBuildingBlock(z, -roadWidth / 2 - 8, buildingColors);
            this.createBuildingBlock(z, roadWidth / 2 + 8, buildingColors);
        }

        for (let i = 0; i < 10; i++) {
            this.spawnTrafficCar(-this.roadLength / 2 + i * 45 + Math.random() * 20);
        }
    }

    createBuildingBlock(z, xOffset, colors) {
        const width = 8 + Math.random() * 8;
        const height = 30 + Math.random() * 50;
        const depth = 12 + Math.random() * 12;

        const geometry = new THREE.BoxGeometry(width, height, depth);
        const color = colors[Math.floor(Math.random() * colors.length)];
        const material = new THREE.MeshStandardMaterial({
            color: color,
            roughness: 0.4,
            metalness: 0.5
        });

        const building = new THREE.Mesh(geometry, material);
        building.position.set(xOffset + (xOffset < 0 ? -width/2 : width/2), height / 2, z);
        building.castShadow = true;
        building.receiveShadow = true;
        this.scene.add(building);
        this.buildings.push(building);

        if (Math.random() > 0.5) {
            const neonGeo = new THREE.BoxGeometry(width + 0.2, 0.5, depth + 0.2);
            const neonMat = new THREE.MeshBasicMaterial({ color: Math.random() > 0.5 ? 0x00d4ff : 0xff007a });
            const neonStrip = new THREE.Mesh(neonGeo, neonMat);
            neonStrip.position.set(building.position.x, height * (0.3 + Math.random() * 0.5), z);
            this.scene.add(neonStrip);
            this.buildings.push(neonStrip);
        }
    }

    initPlayerCar() {
        this.car = new THREE.Group();
        this.carX = 0;
        this.carZ = -20;
        this.targetCarX = 0;
        this.wheels = [];

        // Attempt to load GLTF model with GLTFLoader and setup AnimationMixer fallback/integration
        if (typeof THREE.GLTFLoader !== 'undefined') {
            const loader = new THREE.GLTFLoader();
            // Example model reference for demonstration / production fallback
            const modelUrl = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/CesiumMilkTruck/glTF/CesiumMilkTruck.gltf';
            loader.load(
                modelUrl,
                (gltf) => {
                    const model = gltf.scene;
                    model.scale.set(0.8, 0.8, 0.8);
                    model.position.set(0, 0, 0);
                    model.rotation.y = Math.PI;
                    this.car.add(model);

                    if (gltf.animations && gltf.animations.length > 0) {
                        this.mixer = new THREE.AnimationMixer(model);
                        gltf.animations.forEach((clip) => {
                            const action = this.mixer.clipAction(clip);
                            action.play();
                        });
                    }
                },
                undefined,
                (error) => {
                    console.warn('GLTF load fallback to procedural build due to network or CORS:', error);
                    this.buildProceduralCar();
                }
            );
        } else {
            this.buildProceduralCar();
        }

        this.car.position.set(0, 0, -20);
        this.scene.add(this.car);
    }

    buildProceduralCar() {
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0xff007a, roughness: 0.2, metalness: 0.9 });
        const darkMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.5, metalness: 0.5 });
        const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x00d4ff, roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.6, transmission: 0.9 });
        const headlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const taillightMat = new THREE.MeshBasicMaterial({ color: 0xff0033 });

        const chassisGeo = new THREE.BoxGeometry(1.8, 0.6, 4.2);
        const chassis = new THREE.Mesh(chassisGeo, bodyMat);
        chassis.position.y = 0.5;
        chassis.castShadow = true;
        this.car.add(chassis);

        const cabinGeo = new THREE.BoxGeometry(1.5, 0.5, 2.0);
        const cabin = new THREE.Mesh(cabinGeo, glassMat);
        cabin.position.set(0, 0.95, -0.2);
        this.car.add(cabin);

        const wheelGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.3, 16);
        wheelGeo.rotateZ(Math.PI / 2);

        const wheelPositions = [
            [-0.95, 0.35, 1.3],
            [0.95, 0.35, 1.3],
            [-0.95, 0.35, -1.3],
            [0.95, 0.35, -1.3]
        ];

        wheelPositions.forEach(pos => {
            const wheel = new THREE.Mesh(wheelGeo, darkMat);
            wheel.position.set(...pos);
            wheel.castShadow = true;
            this.car.add(wheel);
            this.wheels.push(wheel);
        });

        const lightGeo = new THREE.BoxGeometry(0.3, 0.15, 0.1);
        const hl1 = new THREE.Mesh(lightGeo, headlightMat);
        hl1.position.set(-0.6, 0.5, 2.11);
        this.car.add(hl1);
        
        const hl2 = new THREE.Mesh(lightGeo, headlightMat);
        hl2.position.set(0.6, 0.5, 2.11);
        this.car.add(hl2);

        const tl1 = new THREE.Mesh(lightGeo, taillightMat);
        tl1.position.set(-0.6, 0.5, -2.11);
        this.car.add(tl1);

        const tl2 = new THREE.Mesh(lightGeo, taillightMat);
        tl2.position.set(0.6, 0.5, -2.11);
        this.car.add(tl2);
    }

    spawnTrafficCar(zPos) {
        const trafficGroup = new THREE.Group();
        const colors = [0x00d4ff, 0x795cff, 0xffffff, 0x33ff99, 0xffaa00];
        const bodyMat = new THREE.MeshStandardMaterial({
            color: colors[Math.floor(Math.random() * colors.length)],
            roughness: 0.3,
            metalness: 0.8
        });

        const chassisGeo = new THREE.BoxGeometry(1.8, 0.7, 4.0);
        const chassis = new THREE.Mesh(chassisGeo, bodyMat);
        chassis.position.y = 0.5;
        chassis.castShadow = true;
        trafficGroup.add(chassis);

        const lanes = [-5, 0, 5];
        const lane = lanes[Math.floor(Math.random() * lanes.length)];

        trafficGroup.position.set(lane, 0, zPos);
        this.scene.add(trafficGroup);

        this.trafficCars.push({
            mesh: trafficGroup,
            speed: 40 + Math.random() * 30,
            lane: lane
        });
    }

    initUI() {
        this.ui = {
            mainMenu: document.getElementById('main-menu'),
            pauseMenu: document.getElementById('pause-menu'),
            gameOverMenu: document.getElementById('gameover-menu'),
            hud: document.getElementById('hud'),
            scoreValue: document.getElementById('score-value'),
            speedValue: document.getElementById('speed-value'),
            nitroBar: document.getElementById('nitro-bar'),
            finalScore: document.getElementById('final-score'),
            finalHighscore: document.getElementById('final-highscore'),
            startBtn: document.getElementById('start-btn'),
            resumeBtn: document.getElementById('resume-btn'),
            pauseBtn: document.getElementById('pause-btn'),
            pauseRestartBtn: document.getElementById('pause-restart-btn'),
            restartBtn: document.getElementById('restart-btn'),
            touchLeft: document.getElementById('touch-left'),
            touchRight: document.getElementById('touch-right'),
            touchNitro: document.getElementById('touch-nitro')
        };

        this.ui.startBtn.addEventListener('click', () => this.startGame());
        this.ui.pauseBtn.addEventListener('click', () => this.pauseGame());
        this.ui.resumeBtn.addEventListener('click', () => this.resumeGame());
        this.ui.pauseRestartBtn.addEventListener('click', () => this.restartGame());
        this.ui.restartBtn.addEventListener('click', () => this.restartGame());

        this.bindTouchButton(this.ui.touchLeft, 'left');
        this.bindTouchButton(this.ui.touchRight, 'right');
        this.bindTouchButton(this.ui.touchNitro, 'nitro');
    }

    bindTouchButton(btn, action) {
        const setAction = (val) => {
            this.input[action] = val;
            if (val) btn.classList.add('pressed');
            else btn.classList.remove('pressed');
        };

        btn.addEventListener('touchstart', (e) => { e.preventDefault(); setAction(true); }, { passive: false });
        btn.addEventListener('touchend', (e) => { e.preventDefault(); setAction(false); }, { passive: false });
        btn.addEventListener('mousedown', () => setAction(true));
        btn.addEventListener('mouseup', () => setAction(false));
        btn.addEventListener('mouseleave', () => setAction(false));
    }

    initEvents() {
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });

        window.addEventListener('keydown', (e) => this.handleKey(e, true));
        window.addEventListener('keyup', (e) => this.handleKey(e, false));

        window.addEventListener('blur', () => {
            this.input.left = false;
            this.input.right = false;
            this.input.up = false;
            this.input.down = false;
            this.input.nitro = false;
        });
    }

    handleKey(e, isDown) {
        switch (e.code) {
            case 'ArrowLeft':
            case 'KeyA':
                this.input.left = isDown;
                break;
            case 'ArrowRight':
            case 'KeyD':
                this.input.right = isDown;
                break;
            case 'ArrowUp':
            case 'KeyW':
                this.input.up = isDown;
                break;
            case 'ArrowDown':
            case 'KeyS':
                this.input.down = isDown;
                break;
            case 'Space':
                e.preventDefault();
                this.input.nitro = isDown;
                break;
            case 'KeyP':
                if (isDown && this.currentState === STATE.PLAYING) this.pauseGame();
                else if (isDown && this.currentState === STATE.PAUSED) this.resumeGame();
                break;
        }
    }

    startGame() {
        this.currentState = STATE.PLAYING;
        this.ui.mainMenu.classList.remove('active');
        this.ui.pauseMenu.classList.remove('active');
        this.ui.gameOverMenu.classList.remove('active');
        this.ui.hud.classList.remove('hidden');
        this.resetWorldState();
    }

    pauseGame() {
        if (this.currentState !== STATE.PLAYING) return;
        this.currentState = STATE.PAUSED;
        this.ui.pauseMenu.classList.add('active');
    }

    resumeGame() {
        if (this.currentState !== STATE.PAUSED) return;
        this.currentState = STATE.PLAYING;
        this.ui.pauseMenu.classList.remove('active');
        this.clock.getDelta();
    }

    gameOver() {
        this.currentState = STATE.GAMEOVER;
        this.ui.hud.classList.add('hidden');
        this.ui.gameOverMenu.classList.add('active');
        this.ui.finalScore.innerText = Math.floor(this.score);
        
        if (this.score > this.highScore) {
            this.highScore = Math.floor(this.score);
            localStorage.setItem('neon_horizon_highscore', this.highScore);
        }
        this.ui.finalHighscore.innerText = this.highScore;
    }

    restartGame() {
        this.resetWorldState();
        this.startGame();
    }

    resetWorldState() {
        this.score = 0;
        this.speed = 60;
        this.nitro = 100;
        this.carX = 0;
        this.carZ = -20;
        this.targetCarX = 0;
        this.car.position.set(0, 0, this.carZ);
        
        this.trafficCars.forEach((tc, idx) => {
            tc.mesh.position.z = this.carZ + 60 + idx * 45;
        });

        this.clock.getDelta();
    }

    update(dt) {
        if (this.currentState !== STATE.PLAYING) return;

        if (this.mixer) {
            this.mixer.update(dt);
        }

        this.isNitroActive = this.input.nitro && this.nitro > 0;
        if (this.isNitroActive) {
            this.nitro = Math.max(0, this.nitro - dt * 35);
        } else {
            if (this.nitro < 100) this.nitro = Math.min(100, this.nitro + dt * 10);
        }

        let targetMaxSpeed = this.isNitroActive ? this.nitroSpeed : this.maxSpeed;
        if (this.input.up) {
            this.speed = THREE.MathUtils.lerp(this.speed, targetMaxSpeed, dt * 2);
        } else if (this.input.down) {
            this.speed = THREE.MathUtils.lerp(this.speed, 30, dt * 3);
        } else {
            this.speed = THREE.MathUtils.lerp(this.speed, 90, dt * 1);
        }

        const steerSpeed = 12;
        if (this.input.left) {
            this.targetCarX -= steerSpeed * dt;
        }
        if (this.input.right) {
            this.targetCarX += steerSpeed * dt;
        }
        this.targetCarX = THREE.MathUtils.clamp(this.targetCarX, -7.5, 7.5);
        this.carX = THREE.MathUtils.lerp(this.carX, this.targetCarX, dt * 10);

        const forwardMove = this.speed * dt;
        this.carZ += forwardMove;
        this.score += forwardMove * 0.5;

        this.car.position.x = this.carX;
        this.car.position.z = this.carZ;
        const tilt = (this.carX - this.targetCarX) * 0.1;
        this.car.rotation.z = THREE.MathUtils.lerp(this.car.rotation.z, tilt, dt * 10);
        this.car.rotation.y = -tilt * 0.5;

        this.wheels.forEach(w => w.rotation.x += this.speed * dt * 0.2);

        const targetCamX = this.carX * 0.4;
        const targetCamZ = this.carZ - 9 - (this.speed / 30);
        this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, targetCamX, dt * 5);
        this.camera.position.z = THREE.MathUtils.lerp(this.camera.position.z, targetCamZ, dt * 5);
        this.camera.position.y = THREE.MathUtils.lerp(this.camera.position.y, 4.2 + (this.speed / 100), dt * 5);
        this.camera.lookAt(this.carX, 1, this.carZ + 5);

        if (this.road.position.z < this.carZ - this.roadLength / 2) {
            this.road.position.z += this.roadLength;
        }

        this.trafficCars.forEach(tc => {
            tc.mesh.position.z -= (this.speed - tc.speed) * dt;

            if (tc.mesh.position.z < this.carZ - 30) {
                tc.mesh.position.z = this.carZ + 350 + Math.random() * 50;
                const lanes = [-5, 0, 5];
                tc.lane = lanes[Math.floor(Math.random() * lanes.length)];
                tc.mesh.position.x = tc.lane;
            }

            const dx = Math.abs(this.car.position.x - tc.mesh.position.x);
            const dz = Math.abs(this.car.position.z - tc.mesh.position.z);
            if (dx < 1.6 && dz < 3.2) {
                this.gameOver();
            }
        });

        this.ui.scoreValue.innerText = Math.floor(this.score);
        this.ui.speedValue.innerText = Math.floor(this.speed);
        this.ui.nitroBar.style.width = `${this.nitro}%`;
    }

    animate() {
        requestAnimationFrame(this.animate);
        const dt = Math.min(this.clock.getDelta(), 0.1);
        this.update(dt);
        this.renderer.render(this.scene, this.camera);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.gameApp = new GameApp();
});
