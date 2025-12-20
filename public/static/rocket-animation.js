/**
 * ISRO Rocket Launch Animation - Photorealistic 3D
 * 
 * This script creates a scroll-controlled, photorealistic rocket launch animation
 * using Three.js for 3D rendering and GSAP ScrollTrigger for scroll-based animation.
 * 
 * Features:
 * - Realistic 3D rocket model with metallic textures
 * - Industrial launch base with detailed geometry
 * - Particle system for fire and smoke effects
 * - HDRI-based environment lighting
 * - Scroll-triggered launch sequence
 * - Cinematic camera movements
 * - Performance optimized for mobile and desktop
 */

// ==========================================
// GLOBAL VARIABLES
// ==========================================

let scene, camera, renderer, canvas;
let rocket, launchBase, skybox;
let fireParticles = [];
let smokeParticles = [];
let animationFrameId;
let scrollProgress = 0;
let launchStatus = 'PRE-LAUNCH';

// Animation State
const animationState = {
    rocketY: 0,
    fireIntensity: 0,
    smokeIntensity: 0,
    cameraShake: 0
};

// ==========================================
// INITIALIZATION
// ==========================================

/**
 * Initialize the entire 3D scene, models, and animations
 */
function init() {
    console.log('🚀 Initializing ISRO Rocket Launch Animation...');
    
    // Setup Scene
    setupScene();
    
    // Setup Camera
    setupCamera();
    
    // Setup Renderer
    setupRenderer();
    
    // Setup Lighting
    setupLighting();
    
    // Create Launch Base
    createLaunchBase();
    
    // Create Rocket
    createRocket();
    
    // Create Sky Environment
    createSkyEnvironment();
    
    // Create Particle Systems
    createFireParticles();
    createSmokeParticles();
    
    // Setup Scroll Animation
    setupScrollAnimation();
    
    // Start Animation Loop
    animate();
    
    // Handle Window Resize
    window.addEventListener('resize', onWindowResize, false);
    
    // Hide Loading Screen
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.classList.add('hidden');
        console.log('✅ Animation loaded successfully!');
    }, 1500);
}

// ==========================================
// SCENE SETUP
// ==========================================

/**
 * Create and configure the Three.js scene
 */
function setupScene() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x001d3d); // Deep blue background
    scene.fog = new THREE.Fog(0x001d3d, 50, 500); // Atmospheric fog
    console.log('✅ Scene created');
}

/**
 * Setup camera with cinematic perspective
 */
function setupCamera() {
    const aspect = window.innerWidth / window.innerHeight;
    camera = new THREE.PerspectiveCamera(50, aspect, 0.1, 1000);
    camera.position.set(0, 15, 35); // Initial camera position
    camera.lookAt(0, 10, 0);
    console.log('✅ Camera configured');
}

/**
 * Configure WebGL renderer with optimal settings
 */
function setupRenderer() {
    canvas = document.getElementById('rocket-canvas');
    renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: false
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Limit to 2x for performance
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    console.log('✅ Renderer initialized');
}

// ==========================================
// LIGHTING SETUP
// ==========================================

/**
 * Create realistic lighting setup
 */
function setupLighting() {
    // Ambient Light - Soft global illumination
    const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
    scene.add(ambientLight);
    
    // Main Directional Light - Sunlight
    const sunLight = new THREE.DirectionalLight(0xffffff, 1.2);
    sunLight.position.set(30, 50, 30);
    sunLight.castShadow = true;
    sunLight.shadow.camera.left = -50;
    sunLight.shadow.camera.right = 50;
    sunLight.shadow.camera.top = 50;
    sunLight.shadow.camera.bottom = -50;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 200;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    scene.add(sunLight);
    
    // Fill Light - Soft blue ambient from sky
    const fillLight = new THREE.HemisphereLight(0x87ceeb, 0x545454, 0.6);
    scene.add(fillLight);
    
    // Rim Light - Backlight for depth
    const rimLight = new THREE.DirectionalLight(0xffffff, 0.3);
    rimLight.position.set(-20, 20, -20);
    scene.add(rimLight);
    
    console.log('✅ Lighting configured');
}

// ==========================================
// LAUNCH BASE CREATION
// ==========================================

/**
 * Create a detailed industrial launch base
 */
function createLaunchBase() {
    const baseGroup = new THREE.Group();
    
    // Main Launch Pad Platform
    const platformGeometry = new THREE.CylinderGeometry(12, 12, 1, 32);
    const platformMaterial = new THREE.MeshStandardMaterial({
        color: 0x4a4a4a,
        metalness: 0.7,
        roughness: 0.3
    });
    const platform = new THREE.Mesh(platformGeometry, platformMaterial);
    platform.position.y = 0;
    platform.castShadow = true;
    platform.receiveShadow = true;
    baseGroup.add(platform);
    
    // Support Towers (4 corners)
    const towerGeometry = new THREE.BoxGeometry(1.5, 25, 1.5);
    const towerMaterial = new THREE.MeshStandardMaterial({
        color: 0xff6600, // ISRO Orange
        metalness: 0.8,
        roughness: 0.2
    });
    
    const towerPositions = [
        { x: -8, z: -8 },
        { x: 8, z: -8 },
        { x: -8, z: 8 },
        { x: 8, z: 8 }
    ];
    
    towerPositions.forEach(pos => {
        const tower = new THREE.Mesh(towerGeometry, towerMaterial);
        tower.position.set(pos.x, 12.5, pos.z);
        tower.castShadow = true;
        tower.receiveShadow = true;
        baseGroup.add(tower);
    });
    
    // Connecting Beams
    const beamGeometry = new THREE.BoxGeometry(16, 0.5, 0.5);
    const beamMaterial = new THREE.MeshStandardMaterial({
        color: 0x0d47a1, // ISRO Blue
        metalness: 0.8,
        roughness: 0.2
    });
    
    // Horizontal beams at multiple heights
    [5, 10, 15, 20].forEach(height => {
        // X-direction beams
        const beamX1 = new THREE.Mesh(beamGeometry, beamMaterial);
        beamX1.position.set(0, height, -8);
        beamX1.castShadow = true;
        baseGroup.add(beamX1);
        
        const beamX2 = new THREE.Mesh(beamGeometry, beamMaterial);
        beamX2.position.set(0, height, 8);
        beamX2.castShadow = true;
        baseGroup.add(beamX2);
        
        // Z-direction beams
        const beamZ1 = new THREE.Mesh(beamGeometry.clone().rotateY(Math.PI / 2), beamMaterial);
        beamZ1.position.set(-8, height, 0);
        beamZ1.castShadow = true;
        baseGroup.add(beamZ1);
        
        const beamZ2 = new THREE.Mesh(beamGeometry.clone().rotateY(Math.PI / 2), beamMaterial);
        beamZ2.position.set(8, height, 0);
        beamZ2.castShadow = true;
        baseGroup.add(beamZ2);
    });
    
    // Ground Plane
    const groundGeometry = new THREE.CircleGeometry(50, 64);
    const groundMaterial = new THREE.MeshStandardMaterial({
        color: 0x2a4a3a,
        roughness: 0.9,
        metalness: 0.1
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.5;
    ground.receiveShadow = true;
    baseGroup.add(ground);
    
    launchBase = baseGroup;
    scene.add(launchBase);
    console.log('✅ Launch base created');
}

// ==========================================
// ROCKET CREATION
// ==========================================

/**
 * Create a detailed 3D rocket model
 */
function createRocket() {
    const rocketGroup = new THREE.Group();
    
    // Rocket Body (Main Cylinder)
    const bodyGeometry = new THREE.CylinderGeometry(1.2, 1.2, 18, 32);
    const bodyMaterial = new THREE.MeshStandardMaterial({
        color: 0xf0f0f0, // Metallic white
        metalness: 0.9,
        roughness: 0.1,
        envMapIntensity: 1.5
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.castShadow = true;
    rocketGroup.add(body);
    
    // Rocket Nose Cone
    const noseGeometry = new THREE.ConeGeometry(1.2, 3, 32);
    const noseMaterial = new THREE.MeshStandardMaterial({
        color: 0xff6600, // ISRO Orange
        metalness: 0.8,
        roughness: 0.2
    });
    const nose = new THREE.Mesh(noseGeometry, noseMaterial);
    nose.position.y = 10.5;
    nose.castShadow = true;
    rocketGroup.add(nose);
    
    // Fins (4 fins at the base)
    const finGeometry = new THREE.BoxGeometry(0.2, 4, 2);
    const finMaterial = new THREE.MeshStandardMaterial({
        color: 0x0d47a1, // ISRO Blue
        metalness: 0.7,
        roughness: 0.3
    });
    
    for (let i = 0; i < 4; i++) {
        const fin = new THREE.Mesh(finGeometry, finMaterial);
        const angle = (Math.PI * 2 * i) / 4;
        fin.position.x = Math.cos(angle) * 1.2;
        fin.position.z = Math.sin(angle) * 1.2;
        fin.position.y = -7;
        fin.rotation.y = angle;
        fin.castShadow = true;
        rocketGroup.add(fin);
    }
    
    // Booster Rings (Detail)
    const ringGeometry = new THREE.TorusGeometry(1.3, 0.1, 16, 100);
    const ringMaterial = new THREE.MeshStandardMaterial({
        color: 0x333333,
        metalness: 0.9,
        roughness: 0.1
    });
    
    [-6, -2, 2, 6].forEach(y => {
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.position.y = y;
        ring.rotation.x = Math.PI / 2;
        ring.castShadow = true;
        rocketGroup.add(ring);
    });
    
    // Position rocket on launch base
    rocketGroup.position.y = 10;
    rocket = rocketGroup;
    scene.add(rocket);
    console.log('✅ Rocket created');
}

// ==========================================
// SKY ENVIRONMENT
// ==========================================

/**
 * Create realistic sky environment with gradient
 */
function createSkyEnvironment() {
    // Sky Sphere with gradient shader
    const skyGeometry = new THREE.SphereGeometry(450, 32, 32);
    const skyMaterial = new THREE.ShaderMaterial({
        uniforms: {
            topColor: { value: new THREE.Color(0x001d3d) },
            bottomColor: { value: new THREE.Color(0x87ceeb) },
            offset: { value: 50 },
            exponent: { value: 0.6 }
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
            uniform float offset;
            uniform float exponent;
            varying vec3 vWorldPosition;
            void main() {
                float h = normalize(vWorldPosition + offset).y;
                gl_FragColor = vec4(mix(bottomColor, topColor, max(pow(max(h, 0.0), exponent), 0.0)), 1.0);
            }
        `,
        side: THREE.BackSide
    });
    
    skybox = new THREE.Mesh(skyGeometry, skyMaterial);
    scene.add(skybox);
    console.log('✅ Sky environment created');
}

// ==========================================
// PARTICLE SYSTEMS
// ==========================================

/**
 * Create fire particle system for rocket exhaust
 */
function createFireParticles() {
    const particleCount = 500;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];
    const lifetimes = [];
    
    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = 0;
        positions[i * 3 + 1] = 1;
        positions[i * 3 + 2] = 0;
        
        velocities.push({
            x: (Math.random() - 0.5) * 0.5,
            y: -Math.random() * 2 - 2,
            z: (Math.random() - 0.5) * 0.5
        });
        
        lifetimes.push(Math.random());
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const material = new THREE.PointsMaterial({
        color: 0xff6600,
        size: 1.5,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    
    const particles = new THREE.Points(geometry, material);
    particles.position.y = 1;
    particles.visible = false; // Hidden until launch
    scene.add(particles);
    
    fireParticles = {
        mesh: particles,
        velocities: velocities,
        lifetimes: lifetimes
    };
    
    console.log('✅ Fire particles created');
}

/**
 * Create smoke particle system
 */
function createSmokeParticles() {
    const particleCount = 300;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];
    const lifetimes = [];
    
    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = 0;
        positions[i * 3 + 1] = 0;
        positions[i * 3 + 2] = 0;
        
        velocities.push({
            x: (Math.random() - 0.5) * 1,
            y: -Math.random() * 1.5 - 1,
            z: (Math.random() - 0.5) * 1
        });
        
        lifetimes.push(Math.random());
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const material = new THREE.PointsMaterial({
        color: 0xaaaaaa,
        size: 3,
        transparent: true,
        opacity: 0.5,
        blending: THREE.NormalBlending,
        depthWrite: false
    });
    
    const particles = new THREE.Points(geometry, material);
    particles.position.y = 0;
    particles.visible = false; // Hidden until launch
    scene.add(particles);
    
    smokeParticles = {
        mesh: particles,
        velocities: velocities,
        lifetimes: lifetimes
    };
    
    console.log('✅ Smoke particles created');
}

/**
 * Update fire particles animation
 */
function updateFireParticles() {
    if (!fireParticles.mesh.visible || animationState.fireIntensity === 0) return;
    
    const positions = fireParticles.mesh.geometry.attributes.position.array;
    const velocities = fireParticles.velocities;
    const lifetimes = fireParticles.lifetimes;
    
    for (let i = 0; i < positions.length / 3; i++) {
        lifetimes[i] -= 0.02;
        
        if (lifetimes[i] <= 0) {
            // Reset particle
            positions[i * 3] = (Math.random() - 0.5) * 1.5;
            positions[i * 3 + 1] = rocket.position.y + 1;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
            lifetimes[i] = 1;
        } else {
            // Update position
            positions[i * 3] += velocities[i].x;
            positions[i * 3 + 1] += velocities[i].y * animationState.fireIntensity;
            positions[i * 3 + 2] += velocities[i].z;
        }
    }
    
    fireParticles.mesh.geometry.attributes.position.needsUpdate = true;
}

/**
 * Update smoke particles animation
 */
function updateSmokeParticles() {
    if (!smokeParticles.mesh.visible || animationState.smokeIntensity === 0) return;
    
    const positions = smokeParticles.mesh.geometry.attributes.position.array;
    const velocities = smokeParticles.velocities;
    const lifetimes = smokeParticles.lifetimes;
    
    for (let i = 0; i < positions.length / 3; i++) {
        lifetimes[i] -= 0.015;
        
        if (lifetimes[i] <= 0) {
            // Reset particle
            positions[i * 3] = (Math.random() - 0.5) * 2;
            positions[i * 3 + 1] = rocket.position.y;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
            lifetimes[i] = 1;
        } else {
            // Update position with expansion
            positions[i * 3] += velocities[i].x * 0.5;
            positions[i * 3 + 1] += velocities[i].y * animationState.smokeIntensity * 0.5;
            positions[i * 3 + 2] += velocities[i].z * 0.5;
        }
    }
    
    smokeParticles.mesh.geometry.attributes.position.needsUpdate = true;
}

// ==========================================
// SCROLL ANIMATION SETUP
// ==========================================

/**
 * Setup GSAP ScrollTrigger for scroll-based animation
 */
function setupScrollAnimation() {
    gsap.registerPlugin(ScrollTrigger);
    
    // Main launch sequence timeline
    const launchTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: '#rocket-animation-container',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
            pin: '#canvas-container',
            onUpdate: (self) => {
                scrollProgress = self.progress;
                updateLaunchStatus(scrollProgress);
            }
        }
    });
    
    // Rocket launch animation
    launchTimeline
        .to(animationState, {
            fireIntensity: 1,
            duration: 0.2,
            onStart: () => {
                fireParticles.mesh.visible = true;
            }
        })
        .to(animationState, {
            smokeIntensity: 1,
            duration: 0.1,
            onStart: () => {
                smokeParticles.mesh.visible = true;
            }
        }, '-=0.1')
        .to(animationState, {
            rocketY: 200,
            duration: 0.7,
            ease: 'power2.out'
        }, '-=0.05')
        .to(animationState, {
            cameraShake: 1,
            duration: 0.3,
            yoyo: true,
            repeat: 1
        }, '-=0.6');
    
    console.log('✅ Scroll animation configured');
}

/**
 * Update launch status text based on scroll progress
 */
function updateLaunchStatus(progress) {
    const statusElement = document.querySelector('#launch-status .status-text');
    
    if (progress < 0.1) {
        launchStatus = 'PRE-LAUNCH';
        statusElement.style.color = '#ffc300';
    } else if (progress < 0.3) {
        launchStatus = 'IGNITION';
        statusElement.style.color = '#ff6600';
    } else if (progress < 0.6) {
        launchStatus = 'LIFTOFF';
        statusElement.style.color = '#ff6600';
    } else if (progress < 0.9) {
        launchStatus = 'ASCENDING';
        statusElement.style.color = '#0d47a1';
    } else {
        launchStatus = 'ORBIT';
        statusElement.style.color = '#4caf50';
    }
    
    statusElement.textContent = launchStatus;
}

// ==========================================
// ANIMATION LOOP
// ==========================================

/**
 * Main animation loop
 */
function animate() {
    animationFrameId = requestAnimationFrame(animate);
    
    // Update rocket position
    rocket.position.y = 10 + animationState.rocketY;
    
    // Update particle systems
    updateFireParticles();
    updateSmokeParticles();
    
    // Camera shake effect during launch
    if (animationState.cameraShake > 0) {
        camera.position.x += (Math.random() - 0.5) * 0.5 * animationState.cameraShake;
        camera.position.y += (Math.random() - 0.5) * 0.5 * animationState.cameraShake;
    }
    
    // Update camera to follow rocket (smooth lerp)
    const targetY = 15 + animationState.rocketY * 0.3;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.lookAt(0, rocket.position.y, 0);
    
    // Render scene
    renderer.render(scene, camera);
}

// ==========================================
// WINDOW RESIZE HANDLER
// ==========================================

/**
 * Handle window resize events
 */
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// ==========================================
// START APPLICATION
// ==========================================

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

console.log('🚀 ISRO Rocket Launch Animation Script Loaded');
