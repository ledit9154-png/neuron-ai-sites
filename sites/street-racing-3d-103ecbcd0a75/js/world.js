class WorldGenerator {
    constructor(scene) {
        this.scene = scene;
        this.chunks = [];
        this.chunkLength = 100;
        this.visibleChunks = 6;
        this.obstacles = [];
        
        this.initMinimap();
        this.generateInitialWorld();
    }

    generateInitialWorld() {
        // Ground / Road
        const roadGeo = new THREE.PlaneGeometry(40, this.chunkLength * this.visibleChunks);
        roadGeo.rotateX(-Math.PI / 2);
        const roadMat = new THREE.MeshStandardMaterial({ color: 0x111118, roughness: 0.9 });
        this.road = new THREE.Mesh(roadGeo, roadMat);
        this.road.receiveShadow = true;
        this.road.position.set(0, -0.01, (this.chunkLength * this.visibleChunks) / 2 - 20);
        this.scene.add(this.road);

        // Road lines
        for (let i = 0; i < this.visibleChunks * 3; i++) {
            const lineGeo = new THREE.PlaneGeometry(0.4, 6);
            lineGeo.rotateX(-Math.PI / 2);
            const lineMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });
            const line = new THREE.Mesh(lineGeo, lineMat);
            line.position.set(0, 0.02, i * 20 - 20);
            this.scene.add(line);
        }

        // Generate Buildings & Neon lights along the road
        for (let i = -2; i < this.visibleChunks * 2; i++) {
            this.spawnCityBlock(i * 50);
        }
    }

    spawnCityBlock(zPos) {
        // Left and Right buildings
        [-22, 22].forEach(xSide => {
            const width = 12 + Math.random() * 8;
            const height = 30 + Math.random() * 50;
            const depth = 20 + Math.random() * 15;

            const bldgGeo = new THREE.BoxGeometry(width, height, depth);
            const bldgMat = new THREE.MeshStandardMaterial({ 
                color: 0x0b0b16, 
                roughness: 0.3, 
                metalness: 0.8 
            });
            const bldg = new THREE.Mesh(bldgGeo, bldgMat);
            bldg.position.set(xSide + (xSide < 0 ? -width/2 : width/2), height / 2, zPos);
            bldg.castShadow = true;
            bldg.receiveShadow = true;
            this.scene.add(bldg);

            // Neon strips on buildings
            const neonGeo = new THREE.BoxGeometry(width + 0.2, 0.5, depth + 0.2);
            const neonColors = [0x00f3ff, 0xb000ff, 0xff0055];
            const neonMat = new THREE.MeshBasicMaterial({ color: neonColors[Math.floor(Math.random() * neonColors.length)] });
            const neon = new THREE.Mesh(neonGeo, neonMat);
            neon.position.set(xSide + (xSide < 0 ? -width/2 : width/2), height * (0.3 + Math.random() * 0.4), zPos);
            this.scene.add(neon);
        });

        // Random obstacle / traffic car
        if (Math.random() > 0.4 && zPos > 40) {
            const obsX = (Math.random() - 0.5) * 20;
            const obsGeo = new THREE.BoxGeometry(1.8, 1.2, 4);
            const obsMat = new THREE.MeshStandardMaterial({ color: 0xff0055, roughness: 0.2, metalness: 0.8 });
            const obs = new THREE.Mesh(obsGeo, obsMat);
            obs.position.set(obsX, 0.6, zPos);
            obs.castShadow = true;
            this.scene.add(obs);

            this.obstacles.push({
                mesh: obs,
                box: new THREE.Box3().setFromObject(obs)
            });
        }
    }

    update(playerZ) {
        // Recycle obstacles and road elements if passed by player
        this.obstacles.forEach((obs, idx) => {
            if (obs.mesh.position.z < playerZ - 30) {
                obs.mesh.position.z += 300;
                obs.box.setFromObject(obs.mesh);
            } else {
                obs.box.setFromObject(obs.mesh);
            }
        });

        // Move road infinitely
        if (playerZ > this.road.position.z + 100) {
            this.road.position.z += 200;
        }
    }

    checkCollisions(playerBox) {
        for (let obs of this.obstacles) {
            if (playerBox.intersectsBox(obs.box)) {
                return true;
            }
        }
        return false;
    }

    reset() {
        // Reset obstacle positions
        let startZ = 100;
        this.obstacles.forEach(obs => {
            obs.mesh.position.z = startZ;
            startZ += 40;
            obs.box.setFromObject(obs.mesh);
        });
    }

    initMinimap() {
        const canvas = document.getElementById('minimap-canvas');
        if (canvas) {
            this.minimapCtx = canvas.getContext('2d');
        }
    }

    updateMinimap(playerPos) {
        if (!this.minimapCtx) return;
        const ctx = this.minimapCtx;
        ctx.clearRect(0, 0, 120, 180);

        // Background
        ctx.fillStyle = '#0a0a12';
        ctx.fillRect(0, 0, 120, 180);

        // Road
        ctx.fillStyle = '#222233';
        ctx.fillRect(40, 0, 40, 180);

        // Player dot
        ctx.fillStyle = '#00f3ff';
        ctx.beginPath();
        ctx.arc(60, 140, 5, 0, Math.PI * 2);
        ctx.fill();

        // Obstacles on minimap
        ctx.fillStyle = '#ff0055';
        this.obstacles.forEach(obs => {
            const relZ = obs.mesh.position.z - playerPos.z;
            if (Math.abs(relZ) < 80) {
                const mapX = 60 + obs.mesh.position.x * 2;
                const mapY = 140 - relZ * 1.5;
                ctx.fillRect(mapX - 3, mapY - 3, 6, 6);
            }
        });
    }
}