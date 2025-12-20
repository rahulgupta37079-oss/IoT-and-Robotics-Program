/* ==================================================
   PSLV C2 MODEL VIEWER - BRIGHT WHITE VERSION
   Forces bright white materials to show rocket properly
   Three.js + GLTFLoader
   ================================================== */

let pslvScene, pslvCamera, pslvRenderer, pslvModel;
let pslvAnimationFrame;

// Initialize PSLV Model Viewer
async function initPSLVViewer() {
    const container = document.getElementById('pslv-model-container');
    const loading = document.getElementById('pslv-loading');
    
    if (!container) {
        console.error('Container #pslv-model-container not found');
        return;
    }

    console.log('🚀 Initializing PSLV Model Viewer (BRIGHT MODE)...');

    // Scene Setup with brighter background
    pslvScene = new THREE.Scene();
    // Gradient from dark blue to lighter blue (space to atmosphere)
    pslvScene.background = new THREE.Color(0x1a2a4a); // Lighter blue

    // Camera Setup - better angle to see rocket
    pslvCamera = new THREE.PerspectiveCamera(
        50,  // Slightly wider FOV
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    pslvCamera.position.set(20, 10, 20);  // Better viewing angle
    pslvCamera.lookAt(0, 0, 0);

    // Renderer Setup with enhanced settings
    pslvRenderer = new THREE.WebGLRenderer({ 
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance'
    });
    pslvRenderer.setSize(container.clientWidth, container.clientHeight);
    pslvRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    pslvRenderer.shadowMap.enabled = true;
    pslvRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    // Enhanced tone mapping for better colors
    pslvRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    pslvRenderer.toneMappingExposure = 2.5; // Much brighter
    pslvRenderer.outputEncoding = THREE.sRGBEncoding; // Proper color space
    
    container.appendChild(pslvRenderer.domElement);

    // Create Super Bright Lighting
    createSuperBrightLighting();

    // Load PSLV model
    await loadPSLVModelBright();

    // Hide loading indicator
    if (loading) {
        loading.style.display = 'none';
    }

    // Start Animation Loop
    animatePSLVViewer();

    // Handle Resize
    window.addEventListener('resize', onPSLVResize);
    
    console.log('✅ PSLV Viewer initialized (BRIGHT MODE)');
}

// Create SUPER BRIGHT Lighting
function createSuperBrightLighting() {
    // Very strong ambient light (ensures everything is visible)
    const ambient = new THREE.AmbientLight(0xffffff, 2.5);
    pslvScene.add(ambient);

    // Main Key Light (very bright)
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.0);
    keyLight.position.set(50, 50, 50);
    keyLight.castShadow = false; // Disable shadows for maximum brightness
    pslvScene.add(keyLight);

    // Fill Light (bright from opposite side)
    const fillLight = new THREE.DirectionalLight(0xffffff, 2.5);
    fillLight.position.set(-50, 30, -50);
    pslvScene.add(fillLight);

    // Top Light (from above)
    const topLight = new THREE.DirectionalLight(0xffffff, 2.0);
    topLight.position.set(0, 100, 0);
    pslvScene.add(topLight);

    // Back Light (rim lighting)
    const backLight = new THREE.DirectionalLight(0xffffff, 2.0);
    backLight.position.set(0, 50, -50);
    pslvScene.add(backLight);

    // Hemisphere Light (sky and ground - very bright)
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x888888, 2.0);
    pslvScene.add(hemiLight);

    // Multiple Point Lights around model (ring of lights)
    for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const pointLight = new THREE.PointLight(0xffffff, 1.5, 150);
        pointLight.position.set(
            Math.cos(angle) * 25,
            15,
            Math.sin(angle) * 25
        );
        pslvScene.add(pointLight);
    }
}

// Load PSLV Model with FORCED BRIGHT MATERIALS
async function loadPSLVModelBright() {
    return new Promise((resolve, reject) => {
        console.log('📦 Loading PSLV C2 model (BRIGHT MODE)...');
        
        const loader = new THREE.GLTFLoader();
        
        loader.load(
            '/static/pslv_c2_model.glb',
            // Success
            (gltf) => {
                console.log('✅ PSLV model loaded!');
                
                pslvModel = gltf.scene;
                
                // Calculate size and center
                const box = new THREE.Box3().setFromObject(pslvModel);
                const size = box.getSize(new THREE.Vector3());
                const center = box.getCenter(new THREE.Vector3());
                
                console.log('📏 Model size:', size);
                console.log('📐 Model center:', center);
                
                // Scale to fit view (target height ~20 units)
                const targetHeight = 22;
                const scaleFactor = targetHeight / size.y;
                pslvModel.scale.set(scaleFactor, scaleFactor, scaleFactor);
                
                // Center the model
                pslvModel.position.sub(center.multiplyScalar(scaleFactor));
                
                console.log('🔧 Scale factor:', scaleFactor.toFixed(3));
                
                // FORCE BRIGHT WHITE MATERIALS
                console.log('🎨 Forcing bright materials...');
                let meshCount = 0;
                
                pslvModel.traverse((child) => {
                    if (child.isMesh) {
                        meshCount++;
                        
                        // Create brand new bright material (ignore original)
                        const brightMaterial = new THREE.MeshStandardMaterial({
                            color: 0xffffff,           // Pure white
                            metalness: 0.4,             // Slightly metallic
                            roughness: 0.3,             // Smooth surface
                            emissive: 0x222222,         // Slight self-illumination
                            emissiveIntensity: 0.2,     // Very subtle glow
                            side: THREE.DoubleSide      // Render both sides
                        });
                        
                        // Replace material completely
                        child.material = brightMaterial;
                        
                        // Enable shadows
                        child.castShadow = true;
                        child.receiveShadow = true;
                    }
                });
                
                console.log(`✨ Applied bright materials to ${meshCount} meshes`);
                
                pslvScene.add(pslvModel);
                
                console.log('🚀 PSLV ready (BRIGHT MODE)!');
                resolve();
            },
            // Progress
            (xhr) => {
                const progress = (xhr.loaded / xhr.total) * 100;
                console.log(`⏳ Loading: ${progress.toFixed(1)}%`);
            },
            // Error
            (error) => {
                console.error('❌ Error loading PSLV:', error);
                createFallbackPSLV();
                resolve();
            }
        );
    });
}

// Fallback Bright PSLV
function createFallbackPSLV() {
    const group = new THREE.Group();

    // Body (Pure White)
    const bodyGeo = new THREE.CylinderGeometry(1, 1, 15, 32);
    const bodyMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.5,
        roughness: 0.3,
        emissive: 0x111111,
        emissiveIntensity: 0.1
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    group.add(body);

    // Nose (Bright Orange)
    const noseGeo = new THREE.ConeGeometry(1, 3, 32);
    const noseMat = new THREE.MeshStandardMaterial({
        color: 0xff6600,
        metalness: 0.3,
        roughness: 0.4,
        emissive: 0xff3300,
        emissiveIntensity: 0.2
    });
    const nose = new THREE.Mesh(noseGeo, noseMat);
    nose.position.y = 9;
    group.add(nose);

    // Engine (Bright Gray)
    const engineGeo = new THREE.CylinderGeometry(0.7, 1.2, 2, 32);
    const engineMat = new THREE.MeshStandardMaterial({
        color: 0x999999,
        metalness: 0.8,
        roughness: 0.2
    });
    const engine = new THREE.Mesh(engineGeo, engineMat);
    engine.position.y = -8.5;
    group.add(engine);

    // Fins (Light Gray)
    for (let i = 0; i < 4; i++) {
        const finGeo = new THREE.BoxGeometry(0.1, 3, 2);
        const finMat = new THREE.MeshStandardMaterial({
            color: 0xeeeeee,
            metalness: 0.6,
            roughness: 0.3
        });
        const fin = new THREE.Mesh(finGeo, finMat);
        const angle = (i / 4) * Math.PI * 2;
        fin.position.x = Math.cos(angle) * 1.2;
        fin.position.z = Math.sin(angle) * 1.2;
        fin.position.y = -6;
        fin.rotation.y = angle;
        group.add(fin);
    }

    // Orange Stripes (ISRO colors)
    for (let i = 0; i < 3; i++) {
        const stripeGeo = new THREE.CylinderGeometry(1.02, 1.02, 0.5, 32);
        const stripeMat = new THREE.MeshStandardMaterial({
            color: 0xff6600,
            metalness: 0.4,
            roughness: 0.4,
            emissive: 0xff3300,
            emissiveIntensity: 0.15
        });
        const stripe = new THREE.Mesh(stripeGeo, stripeMat);
        stripe.position.y = -3 + (i * 3);
        group.add(stripe);
    }

    pslvModel = group;
    pslvScene.add(pslvModel);
    
    console.log('✅ Bright Fallback PSLV created');
}

// Animation Loop
function animatePSLVViewer() {
    pslvAnimationFrame = requestAnimationFrame(animatePSLVViewer);

    // Auto-rotate the model (smooth and slow)
    if (pslvModel) {
        pslvModel.rotation.y += 0.003; // Slower, more elegant rotation
    }

    pslvRenderer.render(pslvScene, pslvCamera);
}

// Handle Resize
function onPSLVResize() {
    const container = document.getElementById('pslv-model-container');
    if (!container || !pslvCamera || !pslvRenderer) return;

    pslvCamera.aspect = container.clientWidth / container.clientHeight;
    pslvCamera.updateProjectionMatrix();
    pslvRenderer.setSize(container.clientWidth, container.clientHeight);
}

// Cleanup
function cleanupPSLVViewer() {
    if (pslvAnimationFrame) {
        cancelAnimationFrame(pslvAnimationFrame);
    }
    if (pslvRenderer && pslvRenderer.domElement) {
        pslvRenderer.domElement.remove();
        pslvRenderer.dispose();
    }
    window.removeEventListener('resize', onPSLVResize);
}

// Auto-initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (typeof THREE !== 'undefined' && typeof THREE.GLTFLoader !== 'undefined') {
            initPSLVViewer();
        }
    });
} else {
    if (typeof THREE !== 'undefined' && typeof THREE.GLTFLoader !== 'undefined') {
        initPSLVViewer();
    }
}
