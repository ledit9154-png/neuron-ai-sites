const GameState = {
    START: 'START',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    GAMEOVER: 'GAMEOVER'
};

class Game {
    constructor() {
        this.state = GameState.START;
        this.score = 0;
        this.distance = 0;
        this.clock = new THREE.Clock();

        this.initThree();
        this.initWorld();
        this.initVehicle();
        this.initControls();
        this.initUI();

        window.addEventListener('resize', () => this.onWindowResize());
        
        // Hide touch controls on desktop
        if (!('ontouchstart' in window) && window.innerWidth > 768) {
            const touchEl = document.querySelector('.touch-controls');
            if (touchEl) touchEl.style.display = 'none';
        }

        this.animate();
    }

    initThree() {
        const container = document.getElementById('canvas-container');
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x05050a);
        this.scene.fog = new THREE.FogExp2(0x05050a, 0.015);

        this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        container.appendChild(this.renderer.domElement);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0x1a1a3a, 1.5);
        this.scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0x00f3ff, 0.8);
        dirLight.position.set(50, 100, 50);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = 2048;
        dirLight.shadow.mapSize.height = 2048;
        this.scene.add(dirLight);
    }

    initWorld() {
        this.world = new WorldGenerator(this.scene);
    }

    initVehicle() {
        this.vehicle = new Vehicle(this.scene);
    }

    initControls() {
        this.controls = new Controls();
    }

    initUI() {
        this.ui = new UI(this);
    }

    start() {
        this.state = GameState.PLAYING;
        this.score = 0;
        this.distance = 0;
        this.vehicle.reset();
        this.ui.showScreen('hud');
    }

    pause() {
        if (this.state === GameState.PLAYING) {
            this.state = GameState.PAUSED;
            this.ui.showScreen('pause');
        }
    }

    resume() {
        if (this.state === GameState.PAUSED) {
            this.state = GameState.PLAYING;
            this.ui.showScreen('hud');
        }
    }

    restart() {
        this.state = GameState.PLAYING;
        this.score = 0;
        this.distance = 0;
        this.vehicle.reset();
        this.world.reset();
        this.ui.showScreen('hud');
    }

    gameOver() {
        this.state = GameState.GAMEOVER;
        this.ui.showGameOver(this.score, Math.floor(this.distance));
    }

    toMenu() {
        this.state = GameState.START;
        this.ui.showScreen('start');
    }

    update(dt) {
        if (this.state !== GameState.PLAYING) return;

        // Update vehicle physics and controls
        this.vehicle.update(dt, this.controls);
        
        // Update distance and score
        const speedKmH = Math.abs(this.vehicle.speed * 3.6);
        const moved = speedKmH * dt * 0.2778;
        this.distance += moved;
        this.score += Math.floor(speedKmH * dt * 0.5);

        // Update world chunks/traffic
        this.world.update(this.vehicle.mesh.position.z);

        // Check collisions
        if (this.world.checkCollisions(this.vehicle.getBoundingBox())) {
            this.vehicle.speed *= 0.2;
            this.score = Math.max(0, this.score - 500);
        }

        // Camera follow (Third person)
        const idealOffset = new THREE.Vector3(0, 4, -12);
        idealOffset.applyQuaternion(this.vehicle.mesh.quaternion);
        idealOffset.add(this.vehicle.mesh.position);

        this.camera.position.lerp(idealOffset, 0.1);
        
        const lookTarget = this.vehicle.mesh.position.clone();
        lookTarget.y += 1.5;
        this.camera.lookAt(lookTarget);

        // Update HUD
        this.ui.updateHUD(speedKmH, this.vehicle.gear, Math.floor(this.distance), this.score);
        this.world.updateMinimap(this.vehicle.mesh.position);
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        const dt = Math.min(this.clock.getDelta(), 0.1);
        this.update(dt);
        this.renderer.render(this.scene, this.camera);
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.game = new Game();
});