"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export default function ThreeDLogo() {
  const mountRef = useRef<HTMLDivElement>(null);
  // Using the local logo.png
  const imageUrl = '/logo.png';

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    // Transparent background to blend with the page
    scene.background = null; 

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const camera = new THREE.PerspectiveCamera(
      75,
      width / height,
      0.1,
      1000
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Add shiny point light
    const pointLight = new THREE.PointLight(0xffffff, 50, 100);
    pointLight.position.set(-5, 5, 5);
    scene.add(pointLight);

    // Interaction group for momentum
    const pivot = new THREE.Group();
    pivot.position.y = 0.5; // Move up
    scene.add(pivot);

    // Create Cube with Logo (Rounded like a dice)
    // args: width, height, warmth, radius, radiusSegments
    const geometry = new RoundedBoxGeometry(2.5, 2.5, 2.5, 4, 0.4);
    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load(imageUrl);
    
    const material = new THREE.MeshStandardMaterial({ 
      map: texture,
      roughness: 0.1, // Shiny
      metalness: 0.1,
    });
    
    const cube = new THREE.Mesh(geometry, material);
    pivot.add(cube);

    // Background Glow (Sprite)
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const context = canvas.getContext('2d');
    if (context) {
      const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0.4)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      context.fillStyle = gradient;
      context.fillRect(0, 0, 128, 128);
    }
    const glowTexture = new THREE.CanvasTexture(canvas);
    const glowMaterial = new THREE.SpriteMaterial({ 
      map: glowTexture, 
      transparent: true,
      blending: THREE.AdditiveBlending
    });
    const glowSprite = new THREE.Sprite(glowMaterial);
    glowSprite.scale.set(6, 6, 1);
    pivot.add(glowSprite); 
    // glowSprite is strictly behind the cube relative to camera? 
    // Since pivot rotates, if I add it to pivot, it will rotate with cube.
    // Better to add it to scene or a non-rotating group if it's a "background" glow.
    // OR add it to pivot but positioned behind? 
    // "background of the cube" usually implies a static halo behind it, or a halo that follows position but maybe not rotation if it's a sphere.
    // Sprite always faces camera.
    // If I add to pivot, it moves with "momentum".
    glowSprite.position.set(0, 0, -1.5); // Push it slightly behind the cube

    // Mouse tracking
    let mouseX = 0;
    let mouseY = 0;
    
    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - window.innerWidth / 2) / 500;
      mouseY = (event.clientY - window.innerHeight / 2) / 500;
    };
    
    document.addEventListener('mousemove', handleMouseMove);

    // Animation
    let animationFrameId: number;
    function animate() {
      animationFrameId = requestAnimationFrame(animate);
      
      // Rotate the cube continuously
      cube.rotation.x += 0.005;
      cube.rotation.y += 0.005;
      
      // Apply momentum/tilt to pivot based on mouse
      pivot.rotation.x += (-mouseY - pivot.rotation.x) * 0.05;
      pivot.rotation.y += (mouseX - pivot.rotation.y) * 0.05;
      
      renderer.render(scene, camera);
    }
    animate();

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current) return;
      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;
      
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousemove', handleMouseMove);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      cancelAnimationFrame(animationFrameId);
      
      // Dispose resources
      geometry.dispose();
      material.dispose();
      glowTexture.dispose();
      glowMaterial.dispose();
      renderer.dispose();
    };
  }, [imageUrl]);

  return (
    <div ref={mountRef} className="w-full h-[500px] md:h-[600px] flex items-center justify-center relative cursor-grab active:cursor-grabbing" />
  );
}
