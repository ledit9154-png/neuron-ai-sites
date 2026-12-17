class TrafficManager {
    constructor(scene) {
        this.scene = scene;
        this.cars = [];
        this.spawnTraffic();
    }

    spawnTraffic() {
        // Создание фонового движущегося трафика
        for (let i = 0; i < 24; i++) {
            const carGroup = new THREE.Group();
            
            const bGeo = new THREE.BoxGeometry(1.8, 0.5, 4.0);
            const bMat = new THREE.MeshStandardMaterial({ 
                color: Math.random() > 0.5 ? 0x2244ff : 0xff6600,
                metalness: 0.75,
                roughness: 0.25
            });
            const mesh = new THREE.Mesh(bGeo, bMat);
            mesh.position.y = 0.4;
            carGroup.add(mesh);

            const x = (Math.random() - 0.5) * 800;
            const z = (Math.random() - 0.5) * 800;
            carGroup.position.set(x, 0, z);

            this.scene.add(carGroup);
            this.cars.push({
                mesh: carGroup,
                speed: 0.35 + Math.random() * 0.35,
                direction: Math.random() > 0.5 ? 1 : -1
            });
        }
    }

    update() {
        this.cars.forEach(c => {
            c.mesh.position.z += c.speed * c.direction;
            if (c.mesh.position.z > 600) c.mesh.position.z = -600;
            if (c.mesh.position.z < -600) c.mesh.position.z = 600;
        });
    }
}