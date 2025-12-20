/**
 * ISRO PSLV Rocket Launch - Scroll-Controlled Animation
 * 
 * React Three Fiber implementation with photorealistic rendering
 * Scroll controls entire launch sequence from ignition to orbit
 * 
 * Requirements:
 * - @react-three/fiber
 * - @react-three/drei
 * - gsap (with ScrollTrigger plugin)
 * - three
 */

"use client";

import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  useGLTF, 
  OrbitControls, 
  Sky, 
  Environment,
  PerspectiveCamera,
  useTexture
} from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP ScrollTrigger
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ==========================================
// SHARED ANIMATION STATE
// ==========================================
const animationState = {
  scrollProgress: 0,
  rocketHeight: 0,
  fireIntensity: 0,
  smokeIntensity: 0,
  cameraShake: 0,
  atmosphereFade: 0,
  soundVolume: 0,
};

// ==========================================
// PSLV ROCKET MODEL COMPONENT
// ==========================================
function PSLVRocket({ modelPath = '/models/pslv_c2_model.glb' }) {
  const rocketRef = useRef();
  const { scene } = useGLTF(modelPath);
  
  // Clone the scene to avoid reusing the same object
  const clonedScene = scene.clone();
  
  useEffect(() => {
    // Traverse and set up materials for photorealism
    clonedScene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        
        // Enhance material properties for realism
        if (child.material) {
          child.material.metalness = 0.9;
          child.material.roughness = 0.2;
          child.material.envMapIntensity = 1.5;
        }
      }
    });
  }, [clonedScene]);
  
  useFrame(() => {
    if (rocketRef.current) {
      // Update rocket position based on scroll
      rocketRef.current.position.y = animationState.rocketHeight;
      
      // Subtle rotation for realism (very minimal)
      rocketRef.current.rotation.z = Math.sin(animationState.rocketHeight * 0.01) * 0.002;
    }
  });
  
  return (
    <primitive 
      ref={rocketRef} 
      object={clonedScene} 
      position={[0, 0, 0]} 
      scale={1}
    />
  );
}

// ==========================================
// LAUNCH PAD STRUCTURE
// ==========================================
function LaunchPad() {
  return (
    <group position={[0, -2, 0]}>
      {/* Main Platform */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[8, 8, 0.5, 32]} />
        <meshStandardMaterial 
          color="#4a4a4a" 
          metalness={0.8} 
          roughness={0.3} 
        />
      </mesh>
      
      {/* Support Towers (4 corners) */}
      {[0, 90, 180, 270].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = Math.cos(rad) * 6;
        const z = Math.sin(rad) * 6;
        
        return (
          <group key={i}>
            {/* Tower Structure */}
            <mesh position={[x, 12, z]} castShadow>
              <boxGeometry args={[0.8, 24, 0.8]} />
              <meshStandardMaterial 
                color="#ff6600" 
                metalness={0.9} 
                roughness={0.2} 
              />
            </mesh>
            
            {/* Horizontal Beams */}
            {[5, 10, 15, 20].map((height, j) => (
              <mesh 
                key={j} 
                position={[x * 0.5, height, z * 0.5]} 
                rotation={[0, rad, 0]}
                castShadow
              >
                <boxGeometry args={[6, 0.3, 0.3]} />
                <meshStandardMaterial 
                  color="#0d47a1" 
                  metalness={0.8} 
                  roughness={0.3} 
                />
              </mesh>
            ))}
          </group>
        );
      })}
      
      {/* Ground Plane */}
      <mesh 
        position={[0, -0.5, 0]} 
        rotation={[-Math.PI / 2, 0, 0]} 
        receiveShadow
      >
        <circleGeometry args={[50, 64]} />
        <meshStandardMaterial 
          color="#2a4a3a" 
          roughness={0.9} 
          metalness={0.1} 
        />
      </mesh>
    </group>
  );
}

// ==========================================
// FIRE PARTICLES (Engine Exhaust)
// ==========================================
function FireParticles() {
  const particlesRef = useRef();
  const particleCount = 500;
  
  const positions = new Float32Array(particleCount * 3);
  const velocities = [];
  
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 2;
    positions[i * 3 + 1] = 0;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
    
    velocities.push({
      x: (Math.random() - 0.5) * 0.5,
      y: -Math.random() * 2 - 2,
      z: (Math.random() - 0.5) * 0.5,
      life: Math.random(),
    });
  }
  
  useFrame(() => {
    if (!particlesRef.current || animationState.fireIntensity === 0) return;
    
    const positions = particlesRef.current.geometry.attributes.position.array;
    
    for (let i = 0; i < particleCount; i++) {
      const vel = velocities[i];
      vel.life -= 0.02;
      
      if (vel.life <= 0) {
        // Reset particle
        positions[i * 3] = (Math.random() - 0.5) * 2;
        positions[i * 3 + 1] = animationState.rocketHeight;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
        vel.life = 1;
      } else {
        // Update position
        positions[i * 3] += vel.x;
        positions[i * 3 + 1] += vel.y * animationState.fireIntensity;
        positions[i * 3 + 2] += vel.z;
      }
    }
    
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
    
    // Update material opacity based on intensity
    particlesRef.current.material.opacity = animationState.fireIntensity * 0.8;
  });
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={1.5}
        color="#ff6600"
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// ==========================================
// SMOKE PARTICLES
// ==========================================
function SmokeParticles() {
  const particlesRef = useRef();
  const particleCount = 300;
  
  const positions = new Float32Array(particleCount * 3);
  const velocities = [];
  
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 3;
    positions[i * 3 + 1] = 0;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
    
    velocities.push({
      x: (Math.random() - 0.5) * 1,
      y: -Math.random() * 1.5 - 1,
      z: (Math.random() - 0.5) * 1,
      life: Math.random(),
    });
  }
  
  useFrame(() => {
    if (!particlesRef.current || animationState.smokeIntensity === 0) return;
    
    const positions = particlesRef.current.geometry.attributes.position.array;
    
    for (let i = 0; i < particleCount; i++) {
      const vel = velocities[i];
      vel.life -= 0.015;
      
      if (vel.life <= 0) {
        // Reset particle
        positions[i * 3] = (Math.random() - 0.5) * 3;
        positions[i * 3 + 1] = animationState.rocketHeight;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
        vel.life = 1;
      } else {
        // Update position with expansion
        positions[i * 3] += vel.x * 0.5;
        positions[i * 3 + 1] += vel.y * animationState.smokeIntensity * 0.5;
        positions[i * 3 + 2] += vel.z * 0.5;
      }
    }
    
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
    
    // Update material opacity
    particlesRef.current.material.opacity = animationState.smokeIntensity * 0.5;
  });
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={3}
        color="#aaaaaa"
        transparent
        opacity={0.5}
        depthWrite={false}
      />
    </points>
  );
}

// ==========================================
// CLOUD LAYER
// ==========================================
function CloudLayer() {
  const cloudsRef = useRef();
  
  useFrame(() => {
    if (cloudsRef.current) {
      // Fade clouds as rocket ascends
      cloudsRef.current.material.opacity = Math.max(0, 0.6 - animationState.scrollProgress);
      
      // Drift downward relative to rocket
      cloudsRef.current.position.y = 15 - animationState.rocketHeight * 0.3;
    }
  });
  
  return (
    <mesh ref={cloudsRef} position={[0, 15, -30]}>
      <planeGeometry args={[100, 30]} />
      <meshBasicMaterial
        color="#ffffff"
        transparent
        opacity={0.6}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// ==========================================
// CAMERA CONTROLLER
// ==========================================
function CameraController() {
  const { camera } = useThree();
  const cameraTargetRef = useRef({ y: 15 });
  
  useFrame(() => {
    // Smooth camera follow
    const targetY = 15 + animationState.rocketHeight * 0.3;
    cameraTargetRef.current.y += (targetY - cameraTargetRef.current.y) * 0.05;
    
    camera.position.y = cameraTargetRef.current.y;
    
    // Camera shake during ignition
    if (animationState.cameraShake > 0) {
      camera.position.x += (Math.random() - 0.5) * 0.3 * animationState.cameraShake;
      camera.position.y += (Math.random() - 0.5) * 0.3 * animationState.cameraShake;
    } else {
      // Reset to base position
      camera.position.x += (0 - camera.position.x) * 0.1;
    }
    
    // Look at rocket
    camera.lookAt(0, animationState.rocketHeight, 0);
  });
  
  return null;
}

// ==========================================
// DYNAMIC LIGHTING
// ==========================================
function DynamicLighting() {
  const sunLightRef = useRef();
  const fireLightRef = useRef();
  
  useFrame(() => {
    // Sun intensity changes with altitude
    if (sunLightRef.current) {
      sunLightRef.current.intensity = 1.2 + animationState.atmosphereFade * 0.3;
    }
    
    // Fire light intensity
    if (fireLightRef.current) {
      fireLightRef.current.intensity = animationState.fireIntensity * 5;
      fireLightRef.current.position.y = animationState.rocketHeight - 2;
    }
  });
  
  return (
    <>
      {/* Sun Light */}
      <directionalLight
        ref={sunLightRef}
        position={[30, 50, 30]}
        intensity={1.2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
      />
      
      {/* Ambient Light */}
      <ambientLight intensity={0.4} />
      
      {/* Hemisphere Light (Sky/Ground) */}
      <hemisphereLight
        color="#87ceeb"
        groundColor="#545454"
        intensity={0.6}
      />
      
      {/* Fire Light (dynamic) */}
      <pointLight
        ref={fireLightRef}
        position={[0, 0, 0]}
        color="#ff6600"
        intensity={0}
        distance={20}
      />
    </>
  );
}

// ==========================================
// DYNAMIC SKY & ATMOSPHERE
// ==========================================
function DynamicAtmosphere() {
  const { scene } = useThree();
  
  useFrame(() => {
    // Fog density changes with altitude
    const fogDensity = Math.max(0, 0.01 - animationState.atmosphereFade * 0.01);
    scene.fog = new THREE.FogExp2(0x001d3d, fogDensity);
    
    // Background color transition (day to space)
    const dayColor = new THREE.Color(0x87ceeb);
    const spaceColor = new THREE.Color(0x000814);
    scene.background = dayColor.lerp(spaceColor, animationState.atmosphereFade);
  });
  
  return (
    <Sky
      distance={450000}
      sunPosition={[100, 20, 100]}
      inclination={0.6}
      azimuth={0.25}
    />
  );
}

// ==========================================
// AUDIO CONTROLLER
// ==========================================
function AudioController({ soundPath = '/sounds/rocket-launch.mp3' }) {
  const audioRef = useRef();
  const listenerRef = useRef();
  const { camera } = useThree();
  
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Create audio listener
    listenerRef.current = new THREE.AudioListener();
    camera.add(listenerRef.current);
    
    // Create audio source
    const sound = new THREE.Audio(listenerRef.current);
    audioRef.current = sound;
    
    // Load sound
    const audioLoader = new THREE.AudioLoader();
    audioLoader.load(
      soundPath,
      (buffer) => {
        sound.setBuffer(buffer);
        sound.setLoop(true);
        sound.setVolume(0);
      },
      undefined,
      (error) => {
        console.warn('Audio loading failed:', error);
      }
    );
    
    return () => {
      if (audioRef.current) {
        audioRef.current.stop();
      }
    };
  }, [camera, soundPath]);
  
  useFrame(() => {
    if (audioRef.current && audioRef.current.buffer) {
      // Sync volume with scroll
      audioRef.current.setVolume(animationState.soundVolume);
      
      // Play/pause based on intensity
      if (animationState.fireIntensity > 0.1 && !audioRef.current.isPlaying) {
        // Handle user interaction requirement
        audioRef.current.play().catch(() => {
          // Browser blocked autoplay
        });
      } else if (animationState.fireIntensity <= 0.1 && audioRef.current.isPlaying) {
        audioRef.current.pause();
      }
    }
  });
  
  return null;
}

// ==========================================
// MAIN SCENE COMPONENT
// ==========================================
function RocketLaunchScene() {
  return (
    <>
      {/* Camera Controller */}
      <CameraController />
      
      {/* Lighting */}
      <DynamicLighting />
      
      {/* Environment */}
      <DynamicAtmosphere />
      <Environment preset="sunset" />
      
      {/* 3D Objects */}
      <Suspense fallback={null}>
        <PSLVRocket modelPath="/models/pslv_c2_model.glb" />
      </Suspense>
      
      <LaunchPad />
      
      {/* Particles */}
      <FireParticles />
      <SmokeParticles />
      <CloudLayer />
      
      {/* Audio */}
      <AudioController soundPath="/sounds/rocket-launch.mp3" />
    </>
  );
}

// ==========================================
// SCROLL SETUP HOOK
// ==========================================
function useScrollAnimation(containerRef) {
  useEffect(() => {
    if (!containerRef.current || typeof window === 'undefined') return;
    
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        pin: '.canvas-container',
        onUpdate: (self) => {
          const progress = self.progress;
          
          // Update animation state
          animationState.scrollProgress = progress;
          
          // Rocket height (0 to 200 units)
          animationState.rocketHeight = progress * 200;
          
          // Fire intensity
          if (progress < 0.1) {
            animationState.fireIntensity = 0;
          } else if (progress < 0.3) {
            animationState.fireIntensity = (progress - 0.1) / 0.2;
          } else {
            animationState.fireIntensity = 1;
          }
          
          // Smoke intensity
          if (progress < 0.1) {
            animationState.smokeIntensity = 0;
          } else if (progress < 0.25) {
            animationState.smokeIntensity = (progress - 0.1) / 0.15;
          } else {
            animationState.smokeIntensity = Math.max(0, 1 - (progress - 0.25) / 0.5);
          }
          
          // Camera shake (only during ignition)
          if (progress < 0.15) {
            animationState.cameraShake = Math.sin(progress * 20) * 0.5;
          } else {
            animationState.cameraShake = 0;
          }
          
          // Atmosphere fade
          animationState.atmosphereFade = Math.min(1, progress * 1.5);
          
          // Sound volume
          animationState.soundVolume = Math.min(0.7, progress * 2);
        },
      },
    });
    
    return () => {
      timeline.kill();
    };
  }, [containerRef]);
}

// ==========================================
// MAIN COMPONENT (EXPORT)
// ==========================================
export default function ISRORocketLaunch() {
  const containerRef = useRef();
  
  // Setup scroll animation
  useScrollAnimation(containerRef);
  
  return (
    <div ref={containerRef} style={{ height: '400vh', position: 'relative' }}>
      {/* Canvas Container (pinned during scroll) */}
      <div 
        className="canvas-container" 
        style={{
          position: 'sticky',
          top: 0,
          width: '100%',
          height: '100vh',
          background: 'linear-gradient(to bottom, #87ceeb, #001d3d)',
        }}
      >
        <Canvas
          shadows
          camera={{ position: [0, 15, 35], fov: 50 }}
          gl={{ 
            antialias: true, 
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.2,
          }}
        >
          <RocketLaunchScene />
        </Canvas>
        
        {/* Status Overlay */}
        <div 
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(0, 0, 0, 0.8)',
            color: '#ff6600',
            padding: '15px 25px',
            borderRadius: '8px',
            border: '2px solid #ff6600',
            fontSize: '16px',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '1px',
          }}
        >
          {animationState.scrollProgress < 0.1 && 'PRE-LAUNCH'}
          {animationState.scrollProgress >= 0.1 && animationState.scrollProgress < 0.3 && 'IGNITION'}
          {animationState.scrollProgress >= 0.3 && animationState.scrollProgress < 0.6 && 'LIFTOFF'}
          {animationState.scrollProgress >= 0.6 && animationState.scrollProgress < 0.9 && 'ASCENDING'}
          {animationState.scrollProgress >= 0.9 && 'ORBIT'}
        </div>
        
        {/* Scroll Hint */}
        <div 
          style={{
            position: 'absolute',
            bottom: '40px',
            left: '50%',
            transform: 'translateX(-50%)',
            textAlign: 'center',
            color: '#ff6600',
            fontSize: '16px',
            fontWeight: '600',
            animation: 'fadeInOut 2s ease-in-out infinite',
          }}
        >
          <p>Scroll Down to Launch</p>
          <div style={{ fontSize: '30px', animation: 'bounce 1.5s ease-in-out infinite' }}>↓</div>
        </div>
      </div>
      
      {/* Global Styles */}
      <style jsx global>{`
        @keyframes fadeInOut {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(10px); }
        }
      `}</style>
    </div>
  );
}

// Preload the GLB model
useGLTF.preload('/models/pslv_c2_model.glb');
