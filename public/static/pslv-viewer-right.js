/* ==================================================
   PSLV C2 MODEL VIEWER - RIGHT COLUMN
   Interactive 3D PSLV Model with Proper Lighting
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

    console.log('🚀 Initializing PSLV Model Viewer...');

    // Scene Setup
    pslvScene = new THREE.Scene();
    pslvScene.background = new THREE.Color(0x0a1929); // Dark blue background

    // Camera Setup
    pslvCamera = new THREE.PerspectiveCamera(
        45,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    pslvCamera.position.set(25, 15, 25);
    pslvCamera.lookAt(0, 0, 0);

    // Renderer Setup
    pslvRenderer = new THREE.WebGLRenderer({ 
        antialias: true,
        alpha: false
    });
    pslvRenderer.setSize(container.clientWidth, container.clientHeight);
    pslvRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    pslvRenderer.shadowMap.enabled = true;
    pslvRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
    pslvRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    pslvRenderer.toneMappingExposure = 1.5; // Brighter exposure
    container.appendChild(pslvRenderer.domElement);

    // Create Lighting (Proper bright lighting for colors)
    createPSLVLighting();

    // Load PSLV model
    await loadPSLVModelViewer();

    // Hide loading indicator
    if (loading) {
        loading.style.display = 'none';
    }

    // Start Animation Loop
    animatePSLVViewer();

    // Handle Resize
    window.addEventListener('resize', onPSLVResize);
    
    console.log('✅ PSLV Viewer initialized');
}

// Create Proper Lighting for PSLV
function createPSLVLighting() {
    // Strong Ambient Light (shows colors)
    const ambient = new THREE.AmbientLight(0xffffff, 1.0);
    pslvScene.add(ambient);

    // Key Light (main directional light)
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(50, 50, 50);
    keyLight.castShadow = true;
    pslvScene.add(keyLight);

    // Fill Light (from opposite side)
    const fillLight = new THREE.DirectionalLight(0xffffff, 1.2);
    fillLight.position.set(-50, 30, -50);
    pslvScene.add(fillLight);

    // Back Light (rim lighting)
    const backLight = new THREE.DirectionalLight(0xffffff, 1.5);
    backLight.position.set(0, 50, -50);
    pslvScene.add(backLight);

    // Hemisphere Light (sky and ground)
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 1.0);
    pslvScene.add(hemiLight);

    // Point Lights around model (for color visibility)
    const pointLight1 = new THREE.PointLight(0xffffff, 1.0, 100);
    pointLight1.position.set(20, 20, 20);
    pslvScene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xffffff, 1.0, 100);
    pointLight2.position.set(-20, 20, -20);
    pslvScene.add(pointLight2);
}

// Load PSLV Model
async function loadPSLVModelViewer() {
    return new Promise((resolve, reject) => {
        console.log('📦 Loading PSLV C2 model...');
        
        const loader = new THREE.GLTFLoader();
        
        loader.load(
            '/static/pslv_c2_model.glb',
            // Success
            (gltf) => {
                console.log('✅ PSLV model loaded!');
                
                pslvModel = gltf.scene;
                
                // Calculate size
                const box = new THREE.Box3().setFromObject(pslvModel);
                const size = box.getSize(new THREE.Vector3());
                const center = box.getCenter(new THREE.Vector3());
                
                console.log('📏 Model size:', size);
                console.log('📐 Model center:', center);
                
                // Scale to fit view (target height ~20 units)
                const targetHeight = 20;
                const scaleFactor = targetHeight / size.y;
                pslvModel.scale.set(scaleFactor, scaleFactor, scaleFactor);
                
                // Center the model
                pslvModel.position.sub(center.multiplyScalar(scaleFactor));
                
                console.log('🔧 Scale factor:', scaleFactor.toFixed(3));
                
                // Process materials - IMPORTANT FOR COLOR!
                pslvModel.traverse((child) => {
                    if (child.isMesh) {
                        child.castShadow = true;
                        child.receiveShadow = true;
                        
                        // Ensure materials show colors properly
                        if (child.material) {
                            // If using MeshStandardMaterial
                            if (child.material.isMeshStandardMaterial) {
                                // Don't override metalness/roughness too much
                                // Just ensure color is visible
                                child.material.needsUpdate = true;
                            }
                            
                            // If material has no color, set to white to show textures
                            if (!child.material.color || child.material.color.getHex() === 0x000000) {
                                child.material.color = new THREE.Color(0xffffff);
                            }
                            
                            // Increase emissive slightly to ensure visibility
                            if (child.material.emissive) {
                                child.material.emissive.multiplyScalar(0.1);
                            }
                        }
                    }
                });
                
                pslvScene.add(pslvModel);
                
                console.log('🚀 PSLV ready!');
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

// Fallback PSLV
function createFallbackPSLV() {
    const group = new THREE.Group();

    // Body
    const bodyGeo = new THREE.CylinderGeometry(1, 1, 15, 32);
    const bodyMat = new THREE.MeshStandardMaterial({
        color: 0xf5f5f5,
        metalness: 0.5,
        roughness: 0.3
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    group.add(body);

    // Nose (Orange)
    const noseGeo = new THREE.ConeGeometry(1, 3, 32);
    const noseMat = new THREE.MeshStandardMaterial({
        color: 0xff6600,
        metalness: 0.3,
        roughness: 0.4
    });
    const nose = new THREE.Mesh(noseGeo, noseMat);
    nose.position.y = 9;
    group.add(nose);

    // Engine
    const engineGeo = new THREE.CylinderGeometry(0.7, 1.2, 2, 32);
    const engineMat = new THREE.MeshStandardMaterial({
        color: 0x333333,
        metalness: 0.8,
        roughness: 0.2
    });
    const engine = new THREE.Mesh(engineGeo, engineMat);
    engine.position.y = -8.5;
    group.add(engine);

    // Fins
    for (let i = 0; i < 4; i++) {
        const finGeo = new THREE.BoxGeometry(0.1, 3, 2);
        const finMat = new THREE.MeshStandardMaterial({
            color: 0xcccccc,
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

    pslvModel = group;
    pslvScene.add(pslvModel);
    
    console.log('✅ Fallback PSLV created');
}

// Animation Loop
function animatePSLVViewer() {
    pslvAnimationFrame = requestAnimationFrame(animatePSLVViewer);

    // Auto-rotate the model
    if (pslvModel) {
        pslvModel.rotation.y += 0.005; // Smooth rotation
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
