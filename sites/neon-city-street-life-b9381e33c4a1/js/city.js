class City {
    constructor(scene) {
        this.scene = scene;
        this.obstacles = [];
        this.buildOpenWorld();
    }

    buildOpenWorld() {
        const roadSize = 30;
        const mapSize = 10; // 10x10 кварталов (огромный мир)
        const streetWidth = 20;

        // Главная плоскость (земля)
        const groundGeo = new THREE.PlaneGeometry(1400, 1400);
        const groundMat = new THREE.MeshStandardMaterial({ color: 0x05050c, roughness: 0.95 });
        const ground = new THREE.Mesh(groundGeo, groundMat);
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = -0.02;
        ground.receiveShadow = true;
        this.scene.add(ground);

        // Построение дорог и кварталов
        for (let x = -mapSize; x <= mapSize; x++) {
            for (let z = -mapSize; z <= mapSize; z++) {
                const posX = x * (roadSize + streetWidth);
                const posZ = z * (roadSize + streetWidth);

                // Дорожное полотно
                this.createRoadSegment(posX, posZ, roadSize);

                // Здание в центре квартала
                if (Math.abs(x) > 0 || Math.abs(z) > 0) {
                    this.createBuilding(posX, posZ, roadSize);
                }
            }
        }

        // Эстакады и мосты
        this.createBridgesAndTunnels();
    }

    createRoadSegment(x, z, size) {
        const roadGeo = new THREE.PlaneGeometry(size, size);
        const roadMat = new THREE.MeshStandardMaterial({ color: 0x0d0d14, roughness: 0.85 });
        const road = new THREE.Mesh(roadGeo, roadMat);
        road.rotation.x = -Math.PI / 2;
        road.position.set(x, 0.01, z);
        road.receiveShadow = true;
        this.scene.add(road);

        // Неоновая разметка по центру полосы
        const lineGeo = new THREE.PlaneGeometry(0.35, size);
        const lineMat = new THREE.MeshBasicMaterial({ color: 0x00ffcc });
        const line = new THREE.Mesh(lineGeo, lineMat);
        line.rotation.x = -Math.PI / 2;
        line.position.set(x, 0.02, z);
        this.scene.add(line);
    }

    createBuilding(x, z, size) {
        const width = size - 4;
        const depth = size - 4;
        const height = 35 + Math.random() * 100;

        const colors = [0x101026, 0x181838, 0x0c1c24, 0x1c0022, 0x181528];
        const color = colors[Math.floor(Math.random() * colors.length)];

        const bGeo = new THREE.BoxGeometry(width, height, depth);
        const bMat = new THREE.MeshStandardMaterial({
            color: color,
            roughness: 0.25,
            metalness: 0.7
        });

        const building = new THREE.Mesh(bGeo, bMat);
        building.position.set(x, height / 2, z);
        building.castShadow = true;
        building.receiveShadow = true;
        this.scene.add(building);

        // Регистрация коллизии здания
        this.obstacles.push({
            minX: x - width / 2,
            maxX: x + width / 2,
            minZ: z - depth / 2,
            maxZ: z + depth / 2
        });

        // Неоновые рекламные вывески на небоскребах
        if (Math.random() > 0.35) {
            const neonGeo = new THREE.BoxGeometry(width * 0.85, 3.5, 0.4);
            const neonMat = new THREE.MeshBasicMaterial({ 
                color: Math.random() > 0.5 ? 0xff0055 : 0x00ffcc 
            });
            const sign = new THREE.Mesh(neonGeo, neonMat);
            sign.position.set(x, height * (0.25 + Math.random() * 0.5), z + depth / 2 + 0.3);
            this.scene.add(sign);
        }
    }

    createBridgesAndTunnels() {
        const bridgeGeo = new THREE.BoxGeometry(16, 2, 900);
        const bridgeMat = new THREE.MeshStandardMaterial({ color: 0x1f1f2e, metalness: 0.85 });
        const bridge = new THREE.Mesh(bridgeGeo, bridgeMat);
        bridge.position.set(0, 16, 0);
        bridge.receiveShadow = true;
        this.scene.add(bridge);

        // Опоры эстакады
        for (let z = -400; z <= 400; z += 100) {
            const pillarGeo = new THREE.BoxGeometry(4, 16, 4);
            const pillar = new THREE.Mesh(pillarGeo, bridgeMat);
            pillar.position.set(0, 8, z);
            this.scene.add(pillar);
            this.obstacles.push({
                minX: -2.2, maxX: 2.2,
                minZ: z - 2.2, maxZ: z + 2.2
            });
        }
    }

    checkCollision(x, z, carW, carL) {
        for (let obs of this.obstacles) {
            if (
                x + carW / 2 > obs.minX &&
                x - carW / 2 < obs.maxX &&
                z + carL / 2 > obs.minZ &&
                z - carL / 2 < obs.maxZ
            ) {
                return true;
            }
        }
        return false;
    }
}