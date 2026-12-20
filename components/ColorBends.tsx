'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ColorBendsProps {
  colors?: string[];
  rotation?: number;
  speed?: number;
  scale?: number;
  frequency?: number;
  warpStrength?: number;
  mouseInfluence?: number;
  noise?: number;
  parallax?: number;
  iterations?: number;
  intensity?: number;
  bandWidth?: number;
  transparent?: boolean;
  autoRotate?: number;
  color?: string;
}

export default function ColorBends({
  colors = ['#ff5c7a', '#8a5cff', '#00ffd1'],
  rotation = 90,
  speed = 0.2,
  scale = 1,
  frequency = 1,
  warpStrength = 1,
  mouseInfluence = 1,
  noise = 0.15,
  parallax = 0.5,
  iterations = 1,
  intensity = 1.5,
  bandWidth = 6,
  transparent = true,
  autoRotate = 0,
}: ColorBendsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.Camera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);
  const animationIdRef = useRef<number | null>(null);
  const timeRef = useRef(0);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 2;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: transparent });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setClearColor(0x000000, transparent ? 0 : 1);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create animated geometry
    const geometry = new THREE.IcosahedronGeometry(2, 64);
    
    // Create shader material with animated colors
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        colors: {
          value: colors.map(hex => new THREE.Color(hex))
        },
        intensity: { value: intensity },
        frequency: { value: frequency },
        speed: { value: speed },
        warpStrength: { value: warpStrength },
      },
      vertexShader: `
        varying vec3 vPosition;
        varying vec3 vNormal;
        
        uniform float time;
        uniform float frequency;
        uniform float speed;
        uniform float warpStrength;
        
        void main() {
          vPosition = position;
          vNormal = normalize(normalMatrix * normal);
          
          vec3 pos = position;
          pos += sin(position.x * frequency + time * speed) * warpStrength * 0.5;
          pos += cos(position.y * frequency + time * speed) * warpStrength * 0.5;
          
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vPosition;
        varying vec3 vNormal;
        
        uniform float time;
        uniform vec3 colors[3];
        uniform float intensity;
        
        void main() {
          vec3 baseColor = mix(colors[0], colors[1], sin(vPosition.x + time * 0.5) * 0.5 + 0.5);
          baseColor = mix(baseColor, colors[2], cos(vPosition.y + time * 0.5) * 0.5 + 0.5);
          
          float alpha = ${transparent ? '0.8' : '1.0'};
          gl_FragColor = vec4(baseColor * intensity, alpha);
        }
      `,
      transparent: transparent,
      wireframe: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = (rotation * Math.PI) / 180;
    scene.add(mesh);
    meshRef.current = mesh;

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      
      if (cameraRef.current instanceof THREE.PerspectiveCamera) {
        cameraRef.current.aspect = width / height;
        cameraRef.current.updateProjectionMatrix();
      }
      
      rendererRef.current?.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Animation loop
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);
      timeRef.current += speed * 0.01;

      if (meshRef.current) {
        meshRef.current.rotation.x += autoRotate * 0.0001;
        meshRef.current.rotation.y += speed * 0.001;
        
        if (material.uniforms) {
          material.uniforms.time.value = timeRef.current;
        }
      }

      rendererRef.current?.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      
      geometry.dispose();
      material.dispose();
      rendererRef.current?.dispose();
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, [colors, rotation, speed, frequency, warpStrength, intensity, transparent, autoRotate]);

  return <div ref={containerRef} className="w-full h-full" />;
}
