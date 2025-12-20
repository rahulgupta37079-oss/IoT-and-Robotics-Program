/* ==================================================
   REAL PSLV ROCKET LAUNCH ANIMATION
   Using Actual PSLV C2 3D Model
   Three.js + GSAP ScrollTrigger Integration
   For ISRO Program Page
   ================================================== */

// Three.js Scene Variables
let rocketScene, rocketCamera, rocketRenderer, pslvModel, launchPadMesh;
let fireParticleSystem = [];
let smokeParticleSystem = [];
let animationFrame;
let modelLoader;

// Initialize Rocket Animation with Real PSLV Model
function initRocketAnimation() {
    const container = document.getElementById('rocket-canvas-container');
    if (!container) {
        console.error('Container #rocket-canvas-container not found');
        return;
    }

    // Scene Setup
    rocketScene = new THREE.Scene();
    rocketScene.fog = new THREE.Fog(0x87CEEB, 50, 300);

    // Camera Setup
    rocketCamera = new THREE.PerspectiveCamera(
        50,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    rocketCamera.position.set(0, 10, 40);
    rocketCamera.lookAt(0, 8, 0);

    // Renderer Setup
    rocketRenderer = new THREE.WebGLRenderer({ 
        antialias: true,
        alpha: true 
    });
    rocketRenderer.setSize(container.clientWidth, container.clientHeight);
    rocketRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rocketRenderer.shadowMap.enabled = true;
    rocketRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rocketRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    rocketRenderer.toneMappingExposure = 1.2;
    container.appendChild(rocketRenderer.domElement);

    // Create Scene Elements
    createRocketLighting();
    createRocketSky();
    createRocketLaunchPad();
    loadPSLVModel(); // Load real PSLV model
    createRocketParticles();

    // Setup Scroll Animation
    setupRocketScrollAnimation();

    // Start Animation Loop
    animateRocket();

    // Handle Resize
    window.addEventListener('resize', onRocketResize);
}

// Create Lighting
function createRocketLighting() {
    // Ambient Light
    const ambient = new THREE.AmbientLight(0xffffff, 0.5);
    rocketScene.add(ambient);

    // Sun Light
    const sun = new THREE.DirectionalLight(0xffffff, 1.8);
    sun.position.set(50, 100, 50);
    sun.castShadow = true;
    sun.shadow.camera.left = -50;
    sun.shadow.camera.right = 50;
    sun.shadow.camera.top = 50;
    sun.shadow.camera.bottom = -50;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    rocketScene.add(sun);

    // Sky Light
    const hemi = new THREE.HemisphereLight(0x87CEEB, 0x8B7355, 0.7);
    rocketScene.add(hemi);

    // Engine Glow Light (dynamic)
    const engineLight = new THREE.PointLight(0xff6600, 0, 15);
    engineLight.position.set(0, 0, 0);
    rocketScene.add(engineLight);
    window.engineGlowLight = engineLight;
}

// Create Sky Gradient
function createRocketSky() {
    const skyGeometry = new THREE.SphereGeometry(500, 32, 32);
    const skyMaterial = new THREE.ShaderMaterial({
        uniforms: {
            topColor: { value: new THREE.Color(0x0077ff) },
            bottomColor: { value: new THREE.Color(0x89b2eb) }
        },
        vertexShader: `
            varying vec3 vWorldPosition;
            void main() {
                vec4 worldPosition = modelMatrix * vec4(position, 1.0);
                vWorldPosition = worldPosition.xyz;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
        fragmentShader: `
            uniform vec3 topColor;
            uniform vec3 bottomColor;
            varying vec3 vWorldPosition;
            void main() {
                float h = normalize(vWorldPosition + 33.0).y;
                gl_FragColor = vec4(mix(bottomColor, topColor, max(pow(max(h, 0.0), 0.6), 0.0)), 1.0);
            }
        `,
        side: THREE.BackSide
    });
    const sky = new THREE.Mesh(skyGeometry, skyMaterial);
    rocketScene.add(sky);
}

// Create Launch Pad
function createRocketLaunchPad() {
    const padGroup = new THREE.Group();

    // Base Platform
    const baseGeo = new THREE.BoxGeometry(18, 0.8, 18);
    const baseMat = new THREE.MeshStandardMaterial({
        color: 0x555555,
        metalness: 0.7,
        roughness: 0.3
    });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = -0.4;
    base.castShadow = true;
    base.receiveShadow = true;
    padGroup.add(base);

    // Support Towers
    const towerGeo = new THREE.BoxGeometry(0.5, 20, 0.5);
    const towerMat = new THREE.MeshStandardMaterial({
        color: 0xcccccc,
        metalness: 0.9,
        roughness: 0.2
    });

    [[-6, 10, -6], [6, 10, -6], [-6, 10, 6], [6, 10, 6]].forEach(pos => {
        const tower = new THREE.Mesh(towerGeo, towerMat);
        tower.position.set(...pos);
        tower.castShadow = true;
        padGroup.add(tower);
    });

    // Ground
    const groundGeo = new THREE.PlaneGeometry(200, 200);
    const groundMat = new THREE.MeshStandardMaterial({
        color: 0x8B7355,
        roughness: 0.9
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1;
    ground.receiveShadow = true;
    padGroup.add(ground);

    launchPadMesh = padGroup;
    rocketScene.add(launchPadMesh);
}

// Load Real PSLV Model
function loadPSLVModel() {
    // GLTFLoader
    modelLoader = new THREE.GLTFLoader();
    
    console.log('Loading PSLV C2 model...');
    
    modelLoader.load(
        '/static/pslv_c2_model.glb',
        (gltf) => {
            console.log('✅ PSLV model loaded successfully!');
            
            pslvModel = gltf.scene;
            
            // Scale and position the model
            // PSLV is typically 44m tall, adjust scale accordingly
            const scaleFactor = 0.15; // Adjust based on model size
            pslvModel.scale.set(scaleFactor, scaleFactor, scaleFactor);
            
            // Position on launch pad
            pslvModel.position.set(0, 0, 0);
            
            // Rotate to upright position if needed
            // pslvModel.rotation.x = 0;
            
            // Enable shadows
            pslvModel.traverse((child) => {
                if (child.isMesh) {
                    child.castShadow = true;
                    child.receiveShadow = true;
                    
                    // Enhance materials
                    if (child.material) {
                        child.material.metalness = 0.7;
                        child.material.roughness = 0.3;
                    }
                }
            });
            
            rocketScene.add(pslvModel);
            
            // Calculate bounding box to get actual height
            const box = new THREE.Box3().setFromObject(pslvModel);
            const size = box.getSize(new THREE.Vector3());
            console.log('PSLV Model size:', size);
            console.log('PSLV Model height:', size.y);
            
            // Store original position
            window.pslvOriginalY = pslvModel.position.y;
        },
        (xhr) => {
            const progress = (xhr.loaded / xhr.total) * 100;
            console.log(`Loading PSLV model: ${progress.toFixed(1)}%`);
        },
        (error) => {
            console.error('❌ Error loading PSLV model:', error);
            console.log('Falling back to procedural rocket geometry');
            createFallbackRocket();
        }
    );
}

// Fallback Rocket (if GLB fails to load)
function createFallbackRocket() {
    const group = new THREE.Group();

    // Body
    const bodyGeo = new THREE.CylinderGeometry(0.6, 0.6, 10, 32);
    const bodyMat = new THREE.MeshStandardMaterial({
        color: 0xf5f5f5,
        metalness: 0.8,
        roughness: 0.2
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.castShadow = true;
    group.add(body);

    // Nose Cone
    const noseGeo = new THREE.ConeGeometry(0.6, 2.5, 32);
    const noseMat = new THREE.MeshStandardMaterial({
        color: 0xff6600,
        metalness: 0.6,
        roughness: 0.3
    });
    const nose = new THREE.Mesh(noseGeo, noseMat);
    nose.position.y = 6.25;
    nose.castShadow = true;
    group.add(nose);

    // Engine Nozzle
    const nozzleGeo = new THREE.CylinderGeometry(0.4, 0.8, 1.5, 32);
    const nozzleMat = new THREE.MeshStandardMaterial({
        color: 0x222222,
        metalness: 0.9,
        roughness: 0.1
    });
    const nozzle = new THREE.Mesh(nozzleGeo, nozzleMat);
    nozzle.position.y = -5.75;
    nozzle.castShadow = true;
    group.add(nozzle);

    group.position.y = 6;
    pslvModel = group;
    window.pslvOriginalY = 6;
    rocketScene.add(pslvModel);
}

// Create Particle Systems
function createRocketParticles() {
    // Fire Particles
    const fireGeo = new THREE.BufferGeometry();
    const fireCount = 500;
    const firePos = new Float32Array(fireCount * 3);

    for (let i = 0; i < fireCount * 3; i += 3) {
        firePos[i] = (Math.random() - 0.5) * 2;
        firePos[i + 1] = Math.random() * -5;
        firePos[i + 2] = (Math.random() - 0.5) * 2;
    }

    fireGeo.setAttribute('position', new THREE.BufferAttribute(firePos, 3));

    const fireMat = new THREE.PointsMaterial({
        color: 0xff6600,
        size: 0.3,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending
    });

    const fire = new THREE.Points(fireGeo, fireMat);
    fire.position.y = 0;
    rocketScene.add(fire);
    fireParticleSystem.push(fire);

    // Smoke Particles
    const smokeGeo = new THREE.BufferGeometry();
    const smokeCount = 300;
    const smokePos = new Float32Array(smokeCount * 3);

    for (let i = 0; i < smokeCount * 3; i += 3) {
        smokePos[i] = (Math.random() - 0.5) * 3;
        smokePos[i + 1] = Math.random() * -7;
        smokePos[i + 2] = (Math.random() - 0.5) * 3;
    }

    smokeGeo.setAttribute('position', new THREE.BufferAttribute(smokePos, 3));

    const smokeMat = new THREE.PointsMaterial({
        color: 0xaaaaaa,
        size: 0.5,
        transparent: true,
        opacity: 0
    });

    const smoke = new THREE.Points(smokeGeo, smokeMat);
    smoke.position.y = -1;
    rocketScene.add(smoke);
    smokeParticleSystem.push(smoke);
}

// Setup Scroll Animation
function setupRocketScrollAnimation() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.warn('GSAP or ScrollTrigger not loaded');
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    gsap.timeline({
        scrollTrigger: {
            trigger: '#rocket-scroll-trigger',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5,
            onUpdate: (self) => {
                updateRocketLaunchAnimation(self.progress);
            }
        }
    });
}

// Update Launch Animation Based on Scroll
function updateRocketLaunchAnimation(progress) {
    if (!pslvModel) return;

    const originalY = window.pslvOriginalY || 0;

    // Phase 1: Ignition (0-0.15)
    if (progress < 0.15) {
        const ignitionProgress = progress / 0.15;
        
        // Show particles
        fireParticleSystem.forEach(fire => {
            fire.material.opacity = ignitionProgress * 0.9;
        });
        smokeParticleSystem.forEach(smoke => {
            smoke.material.opacity = ignitionProgress * 0.6;
        });

        // Engine glow
        if (window.engineGlowLight) {
            window.engineGlowLight.intensity = ignitionProgress * 10;
            window.engineGlowLight.position.y = pslvModel.position.y - 8;
        }
    }

    // Phase 2: Liftoff (0.15-0.85)
    if (progress >= 0.15 && progress <= 0.85) {
        const liftProgress = (progress - 0.15) / 0.7;
        
        // Rocket ascends
        pslvModel.position.y = originalY + (liftProgress * 100);

        // Particles follow
        fireParticleSystem.forEach(fire => {
            fire.position.y = pslvModel.position.y - 9;
        });
        smokeParticleSystem.forEach(smoke => {
            smoke.position.y = pslvModel.position.y - 10;
        });

        // Engine glow follows
        if (window.engineGlowLight) {
            window.engineGlowLight.position.y = pslvModel.position.y - 8;
        }

        // Camera follows
        rocketCamera.position.y = 10 + (liftProgress * 30);
        rocketCamera.lookAt(0, pslvModel.position.y, 0);

        // Fog extends
        rocketScene.fog.near = 50 + (liftProgress * 150);
        rocketScene.fog.far = 300 + (liftProgress * 400);
    }

    // Phase 3: Space (0.85-1.0)
    if (progress > 0.85) {
        const spaceProgress = (progress - 0.85) / 0.15;

        // Fade particles
        fireParticleSystem.forEach(fire => {
            fire.material.opacity = 0.9 * (1 - spaceProgress);
        });
        smokeParticleSystem.forEach(smoke => {
            smoke.material.opacity = 0.6 * (1 - spaceProgress);
        });

        // Rocket continues up
        pslvModel.position.y = originalY + 100 + (spaceProgress * 50);
        
        // Camera final position
        rocketCamera.position.y = 40 + (spaceProgress * 20);
        rocketCamera.lookAt(0, pslvModel.position.y, 0);

        // Fade to space
        const spaceColor = new THREE.Color().lerpColors(
            new THREE.Color(0x87CEEB),
            new THREE.Color(0x000011),
            spaceProgress
        );
        rocketScene.fog.color.copy(spaceColor);
    }
}

// Animation Loop
function animateRocket() {
    animationFrame = requestAnimationFrame(animateRocket);

    // Animate fire particles
    fireParticleSystem.forEach(fire => {
        if (fire.material.opacity > 0) {
            const positions = fire.geometry.attributes.position.array;
            for (let i = 0; i < positions.length; i += 3) {
                positions[i + 1] -= 0.18;
                if (positions[i + 1] < -5) {
                    positions[i + 1] = 0;
                    positions[i] = (Math.random() - 0.5) * 2;
                    positions[i + 2] = (Math.random() - 0.5) * 2;
                }
            }
            fire.geometry.attributes.position.needsUpdate = true;
            fire.rotation.y += 0.025;
        }
    });

    // Animate smoke particles
    smokeParticleSystem.forEach(smoke => {
        if (smoke.material.opacity > 0) {
            const positions = smoke.geometry.attributes.position.array;
            for (let i = 0; i < positions.length; i += 3) {
                positions[i + 1] -= 0.1;
                positions[i] += (Math.random() - 0.5) * 0.04;
                positions[i + 2] += (Math.random() - 0.5) * 0.04;
                if (positions[i + 1] < -7) {
                    positions[i + 1] = 0;
                    positions[i] = (Math.random() - 0.5) * 3;
                    positions[i + 2] = (Math.random() - 0.5) * 3;
                }
            }
            smoke.geometry.attributes.position.needsUpdate = true;
            smoke.rotation.y -= 0.01;
        }
    });

    // Rotate PSLV model slightly for dynamic effect
    if (pslvModel) {
        pslvModel.rotation.y += 0.001;
    }

    rocketRenderer.render(rocketScene, rocketCamera);
}

// Handle Resize
function onRocketResize() {
    const container = document.getElementById('rocket-canvas-container');
    if (!container || !rocketCamera || !rocketRenderer) return;

    rocketCamera.aspect = container.clientWidth / container.clientHeight;
    rocketCamera.updateProjectionMatrix();
    rocketRenderer.setSize(container.clientWidth, container.clientHeight);
}

// Cleanup
function cleanupRocketAnimation() {
    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
    }
    if (rocketRenderer && rocketRenderer.domElement) {
        rocketRenderer.domElement.remove();
        rocketRenderer.dispose();
    }
    window.removeEventListener('resize', onRocketResize);
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRocketAnimation);
} else {
    // Check if Three.js is loaded
    if (typeof THREE !== 'undefined') {
        // Add GLTFLoader script dynamically
        const loaderScript = document.createElement('script');
        loaderScript.src = 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/js/loaders/GLTFLoader.js';
        loaderScript.onload = () => {
            console.log('✅ GLTFLoader loaded');
            initRocketAnimation();
        };
        loaderScript.onerror = () => {
            console.error('❌ Failed to load GLTFLoader');
        };
        document.head.appendChild(loaderScript);
    } else {
        console.error('Three.js not loaded. Please include Three.js before this script.');
    }
}
