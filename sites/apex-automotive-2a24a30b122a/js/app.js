document.addEventListener('DOMContentLoaded', () => {
    // Cursor Glow Effect (skipped on touch/reduced motion)
    const cursorGlow = document.querySelector('.cursor-glow');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (cursorGlow && !prefersReducedMotion) {
        window.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
        });
    } else if (cursorGlow) {
        cursorGlow.style.display = 'none';
    }

    // Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('open');
        });

        // Close mobile menu on link click
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('open');
            });
        });
    }

    // Three.js Interactive 3D Wireframe / Mesh Studio Visualizer
    const container = document.getElementById('threeContainer');
    if (container && typeof THREE !== 'undefined') {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0xff5500, 2);
        dirLight.position.set(5, 10, 7);
        scene.add(dirLight);

        const blueLight = new THREE.DirectionalLight(0x00aaff, 1.5);
        blueLight.position.set(-5, -5, -5);
        scene.add(blueLight);

        // Car Group Placeholder (Stylized Sculpted Hypercar Representation)
        const carGroup = new THREE.Group();

        // Body Material
        const bodyMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x111111, 
            roughness: 0.2, 
            metalness: 0.9 
        });

        // Chassis main
        const chassisGeo = new THREE.BoxGeometry(3.6, 0.7, 1.6);
        const chassis = new THREE.Mesh(chassisGeo, bodyMaterial);
        chassis.position.y = 0.35;
        carGroup.add(chassis);

        // Cabin top
        const cabinGeo = new THREE.BoxGeometry(1.8, 0.55, 1.3);
        const cabin = new THREE.Mesh(cabinGeo, bodyMaterial);
        cabin.position.set(-0.2, 0.85, 0);
        carGroup.add(cabin);

        // Headlights representation
        const headlightMat = new THREE.MeshBasicMaterial({ color: 0x00ffff });
        const headlightGeo = new THREE.BoxGeometry(0.1, 0.1, 0.4);
        const leftHeadlight = new THREE.Mesh(headlightGeo, headlightMat);
        leftHeadlight.position.set(1.8, 0.4, 0.6);
        carGroup.add(leftHeadlight);

        const rightHeadlight = new THREE.Mesh(headlightGeo, headlightMat);
        rightHeadlight.position.set(1.8, 0.4, -0.6);
        carGroup.add(rightHeadlight);

        // Active Rear Wing
        const wingMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.3, metalness: 0.8 });
        const wingGeo = new THREE.BoxGeometry(0.4, 0.05, 1.5);
        const rearWing = new THREE.Mesh(wingGeo, wingMat);
        rearWing.position.set(-1.6, 0.8, 0);
        carGroup.add(rearWing);

        // Wheels
        const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 32);
        wheelGeo.rotateX(Math.PI / 2);
        const wheelMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.5 });

        const wheelPositions = [
            [1.2, 0.4, 0.9],
            [1.2, 0.4, -0.9],
            [-1.2, 0.4, 0.9],
            [-1.2, 0.4, -0.9]
        ];

        wheelPositions.forEach(pos => {
            const wheelMesh = new THREE.Mesh(wheelGeo, wheelMat);
            wheelMesh.position.set(...pos);
            carGroup.add(wheelMesh);
        });

        scene.add(carGroup);
        camera.position.set(5, 3, 5);
        camera.lookAt(0, 0, 0);

        // Interaction rotation
        let isDragging = false;
        let previousMousePosition = { x: 0, y: 0 };

        container.addEventListener('mousedown', (e) => {
            isDragging = true;
            previousMousePosition = { x: e.clientX, y: e.clientY };
        });

        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const deltaX = e.clientX - previousMousePosition.x;
            carGroup.rotation.y += deltaX * 0.008;
            previousMousePosition = { x: e.clientX, y: e.clientY };
        });

        window.addEventListener('mouseup', () => {
            isDragging = false;
        });

        // Touch support
        container.addEventListener('touchstart', (e) => {
            if (e.touches.length === 1) {
                isDragging = true;
                previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
            }
        });

        window.addEventListener('touchmove', (e) => {
            if (!isDragging || e.touches.length !== 1) return;
            const deltaX = e.touches[0].clientX - previousMousePosition.x;
            carGroup.rotation.y += deltaX * 0.008;
            previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        });

        window.addEventListener('touchend', () => {
            isDragging = false;
        });

        // Resize handler
        window.addEventListener('resize', () => {
            if (!container) return;
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        });

        // Animation loop
        function animate() {
            requestAnimationFrame(animate);
            if (!isDragging && !prefersReducedMotion) {
                carGroup.rotation.y += 0.003;
            }
            renderer.render(scene, camera);
        }
        animate();

        // Expose car material update for swatches
        window.updateCarColor = (hexColor) => {
            bodyMaterial.color.setHex(hexColor);
        };

        // Headlight & Aero Toggle controllers
        const headlightToggle = document.getElementById('headlightToggle');
        const aeroToggle = document.getElementById('aeroToggle');

        if (headlightToggle) {
            headlightToggle.addEventListener('change', (e) => {
                leftHeadlight.visible = e.target.checked;
                rightHeadlight.visible = e.target.checked;
            });
        }

        if (aeroToggle) {
            aeroToggle.addEventListener('change', (e) => {
                rearWing.visible = e.target.checked;
            });
        }
    }

    // Model Tab Switching & Viewer Updates
    const modelTabs = document.querySelectorAll('.model-tab');
    const sumModelName = document.getElementById('sumModelName');
    const basePriceEl = document.getElementById('sumBasePrice');
    const modelInterestSelect = document.getElementById('modelInterest');

    const modelData = {
        gt9: { name: 'GT-9 RS', price: 345000 },
        spider: { name: 'GT-9 Spider', price: 375000 },
        track: { name: 'GT-R Pista', price: 420000 }
    };

    let currentModelKey = 'gt9';

    modelTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            modelTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const modelKey = tab.getAttribute('data-model');
            currentModelKey = modelKey;
            const data = modelData[modelKey];
            if (sumModelName) sumModelName.textContent = data.name;
            if (basePriceEl) basePriceEl.textContent = `$${data.price.toLocaleString()}`;
            if (modelInterestSelect) modelInterestSelect.value = data.name;
            updateTotalPrice();
        });
    });

    // Paint Swatches
    const swatches = document.querySelectorAll('.swatch');
    const selectedPaintName = document.getElementById('selectedPaintName');
    const sumColor = document.getElementById('sumColor');

    swatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            swatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
            const colorHex = swatch.getAttribute('data-color');
            const colorName = swatch.getAttribute('data-name');
            if (selectedPaintName) selectedPaintName.textContent = colorName;
            if (sumColor) sumColor.textContent = colorName;
            if (window.updateCarColor) {
                window.updateCarColor(parseInt(colorHex.replace('#', '0x')));
            }
        });
    });

    // Wheel Options
    const wheelBtns = document.querySelectorAll('.wheel-btn');
    const sumWheels = document.getElementById('sumWheels');
    let currentWheelPrice = 0;

    wheelBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            wheelBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const wheelName = btn.getAttribute('data-wheel');
            currentWheelPrice = parseInt(btn.getAttribute('data-price')) || 0;
            if (sumWheels) sumWheels.textContent = wheelName;
            updateTotalPrice();
        });
    });

    // Configurator Trim Cards
    const trimCards = document.querySelectorAll('#trimOptions .option-card');
    const sumInterior = document.getElementById('sumInterior');
    let currentTrimPrice = 0;
    let currentTrimName = 'Pure Track';

    trimCards.forEach(card => {
        card.addEventListener('click', () => {
            trimCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            currentTrimName = card.getAttribute('data-trim');
            currentTrimPrice = parseInt(card.getAttribute('data-price')) || 0;
            updateInteriorSummary();
            updateTotalPrice();
        });
    });

    // Interior Cards
    const interiorCards = document.querySelectorAll('#interiorOptions .option-card');
    let currentInteriorName = 'Obsidian Alcantara';

    interiorCards.forEach(card => {
        card.addEventListener('click', () => {
            interiorCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            currentInteriorName = card.getAttribute('data-interior');
            updateInteriorSummary();
            updateTotalPrice();
        });
    });

    function updateInteriorSummary() {
        if (sumInterior) sumInterior.textContent = `${currentTrimName} / ${currentInteriorName}`;
    }

    // Addons Checkboxes
    const addonCheckboxes = document.querySelectorAll('.addon-checkbox');
    const sumAddons = document.getElementById('sumAddons');

    addonCheckboxes.forEach(cb => {
        cb.addEventListener('change', () => {
            updateTotalPrice();
        });
    });

    function updateTotalPrice() {
        const basePrice = modelData[currentModelKey].price;
        let addonsTotal = 0;
        const selectedAddonNames = [];

        addonCheckboxes.forEach(cb => {
            if (cb.checked) {
                addonsTotal += parseInt(cb.getAttribute('data-price'));
                selectedAddonNames.push(cb.getAttribute('data-name'));
            }
        });

        const total = basePrice + currentWheelPrice + currentTrimPrice + addonsTotal;
        const totalPriceEl = document.getElementById('totalPrice');
        if (totalPriceEl) totalPriceEl.textContent = `$${total.toLocaleString()}`;

        if (sumAddons) {
            sumAddons.textContent = selectedAddonNames.length > 0 ? selectedAddonNames.join(', ') : 'None';
        }
    }

    // Reset Config
    const resetConfigBtn = document.getElementById('resetConfigBtn');
    if (resetConfigBtn) {
        resetConfigBtn.addEventListener('click', () => {
            if (swatches[0]) swatches[0].click();
            if (wheelBtns[0]) wheelBtns[0].click();
            if (trimCards[0]) trimCards[0].click();
            if (interiorCards[0]) interiorCards[0].click();
            addonCheckboxes.forEach(cb => cb.checked = false);
            updateTotalPrice();
            showToast('Configuration reset to default.');
        });
    }

    // Save Configuration to LocalStorage
    const saveConfigBtn = document.getElementById('saveConfigBtn');
    const savedCountEl = document.getElementById('savedCount');
    const savedModal = document.getElementById('savedModal');
    const openSavedModal = document.getElementById('openSavedModal');
    const modalClose = document.getElementById('modalClose');
    const savedList = document.getElementById('savedList');

    let savedConfigs = [];
    try {
        savedConfigs = JSON.parse(localStorage.getItem('apex_saved_configs') || '[]');
    } catch (e) {
        savedConfigs = [];
    }

    function updateSavedCount() {
        if (savedCountEl) savedCountEl.textContent = savedConfigs.length;
    }
    updateSavedCount();

    if (saveConfigBtn) {
        saveConfigBtn.addEventListener('click', () => {
            const config = {
                model: modelData[currentModelKey].name,
                paint: selectedPaintName ? selectedPaintName.textContent : 'Obsidian Black',
                wheels: sumWheels ? sumWheels.textContent : 'Forged Aero',
                interior: sumInterior ? sumInterior.textContent : 'Pure Track / Alcantara',
                price: document.getElementById('totalPrice') ? document.getElementById('totalPrice').textContent : '$345,000',
                date: new Date().toLocaleDateString()
            };
            savedConfigs.push(config);
            try {
                localStorage.setItem('apex_saved_configs', JSON.stringify(savedConfigs));
            } catch (e) {
                console.error('Storage error:', e);
            }
            updateSavedCount();
            showToast('Configuration saved successfully!');
        });
    }

    if (openSavedModal && savedModal) {
        openSavedModal.addEventListener('click', () => {
            renderSavedConfigs();
            savedModal.classList.add('active');
        });
    }

    if (modalClose && savedModal) {
        modalClose.addEventListener('click', () => {
            savedModal.classList.remove('active');
        });
    }

    // Close modals on backdrop click
    if (savedModal) {
        savedModal.addEventListener('click', (e) => {
            if (e.target === savedModal) {
                savedModal.classList.remove('active');
            }
        });
    }

    function renderSavedConfigs() {
        if (!savedList) return;
        if (savedConfigs.length === 0) {
            savedList.innerHTML = '<p class="empty-msg">No saved configurations yet. Use the configurator to save your bespoke build.</p>';
            return;
        }

        savedList.innerHTML = savedConfigs.map((cfg, idx) => `
            <div class="saved-card-item">
                <div>
                    <strong>${cfg.model} (${cfg.price})</strong>
                    <p style="font-size: 0.8rem; color: var(--text-muted);">${cfg.paint} | ${cfg.wheels} | ${cfg.date}</p>
                </div>
                <button class="btn btn-outline" type="button" onclick="window.deleteConfig(${idx})">Remove</button>
            </div>
        `).join('');
    }

    window.deleteConfig = (index) => {
        savedConfigs.splice(index, 1);
        try {
            localStorage.setItem('apex_saved_configs', JSON.stringify(savedConfigs));
        } catch (e) {
            console.error('Storage error:', e);
        }
        updateSavedCount();
        renderSavedConfigs();
        showToast('Configuration removed.');
    };

    // Toast notification helper
    function showToast(msg) {
        const toast = document.getElementById('toastNotification');
        const toastText = document.getElementById('toastText');
        if (!toast || !toastText) return;
        toastText.textContent = msg;
        toast.classList.add('active');
        setTimeout(() => {
            toast.classList.remove('active');
        }, 3000);
    }

    // Gallery Lightbox
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgUrl = item.getAttribute('data-img');
            if (lightboxImg) lightboxImg.src = imgUrl;
            if (lightbox) lightbox.classList.add('active');
        });
    });

    if (lightboxClose && lightbox) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
        });
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
            }
        });
    }

    // Footer legal links handlers
    const privacyLink = document.getElementById('privacyLink');
    const cookieLink = document.getElementById('cookieLink');
    const wltpLink = document.getElementById('wltpLink');

    if (privacyLink) {
        privacyLink.addEventListener('click', (e) => {
            e.preventDefault();
            showToast('Apex Automotive Legal Terms: All rights reserved.');
        });
    }

    if (cookieLink) {
        cookieLink.addEventListener('click', (e) => {
            e.preventDefault();
            showToast('Apex Automotive Cookie Settings: Essential cookies active.');
        });
    }

    if (wltpLink) {
        wltpLink.addEventListener('click', (e) => {
            e.preventDefault();
            showToast('Global emissions & WLTP compliance certified.');
        });
    }

    // Contact Form Submission
    const inquiryForm = document.getElementById('inquiryForm');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('fullName');
            const name = nameInput ? nameInput.value : 'Client';
            showToast(`Thank you, ${name}. Private concierge assigned.`);
            inquiryForm.reset();
        });
    }

    // GSAP ScrollTrigger Animations & Counter Animation
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !prefersReducedMotion) {
        gsap.registerPlugin(ScrollTrigger);

        // Spec card counter animation on scroll
        const counters = document.querySelectorAll('.spec-value[data-count]');
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-count'));
            const suffix = counter.getAttribute('data-suffix') || '';
            const decimals = parseInt(counter.getAttribute('data-decimals')) || 0;

            ScrollTrigger.create({
                trigger: counter,
                start: 'top 85%',
                once: true,
                onEnter: () => {
                    let obj = { val: 0 };
                    gsap.to(obj, {
                        val: target,
                        duration: 2,
                        ease: 'power2.out',
                        onUpdate: () => {
                            counter.textContent = obj.val.toFixed(decimals) + suffix;
                        }
                    });
                }
            });
        });

        // Section Header reveals
        document.querySelectorAll('.section-header').forEach(header => {
            gsap.from(header, {
                scrollTrigger: {
                    trigger: header,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                },
                y: 40,
                opacity: 0,
                duration: 1,
                ease: 'power3.out'
            });
        });
    } else {
        // Fallback for reduced motion or missing gsap
        const counters = document.querySelectorAll('.spec-value[data-count]');
        counters.forEach(counter => {
            const target = counter.getAttribute('data-count');
            const suffix = counter.getAttribute('data-suffix') || '';
            counter.textContent = target + suffix;
        });
    }
});