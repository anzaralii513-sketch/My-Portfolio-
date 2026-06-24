"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

/* ─── Brand colors — mirrors --violet and --indigo tokens ─── */
const BRAND_VIOLET = new THREE.Color("#8B5CF6");
const ACCENT_INDIGO = new THREE.Color("#6366f1");

/* ─── Deterministic Fibonacci-sphere spread ─── */
function buildParticleData(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const phi = Math.acos(-1 + (2 * i) / count);
    const theta = Math.sqrt(count * Math.PI) * phi;
    const r = 3.2 + (i % 9) * 0.35;
    return {
      x: r * Math.sin(phi) * Math.cos(theta),
      y: r * Math.sin(phi) * Math.sin(theta) * 0.8,
      z: r * Math.cos(phi) * 0.55,
      speed: 0.08 + (i % 6) * 0.025,
      offset: i * 0.18,
      scale: 0.035 + (i % 10) * 0.01,
    };
  });
}

/* ─── Instanced particle field ─── */
function ParticleField({
  count = 100,
  color = BRAND_VIOLET,
}: {
  count?: number;
  color?: THREE.Color;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const data = useMemo(() => buildParticleData(count), [count]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    for (let i = 0; i < data.length; i++) {
      const p = data[i];
      dummy.position.set(
        p.x + Math.sin(t * p.speed + p.offset) * 0.35,
        p.y + Math.cos(t * p.speed * 0.7 + p.offset) * 0.35,
        p.z + Math.sin(t * p.speed * 0.5 + p.offset + 1) * 0.2
      );
      dummy.scale.setScalar(p.scale);
      dummy.rotation.x = t * p.speed * 0.8;
      dummy.rotation.y = t * p.speed * 0.5;
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.55}
        roughness={0.25}
        metalness={0.6}
        transparent
        opacity={0.72}
      />
    </instancedMesh>
  );
}

/* ─── Subtle mouse-parallax camera ─── */
function CameraRig() {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX / window.innerWidth - 0.5;
      mouse.current.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame(({ camera }) => {
    camera.position.x += (mouse.current.x * 1.2 - camera.position.x) * 0.04;
    camera.position.y += (-mouse.current.y * 0.8 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

/* ─── Public export — lazy-loaded via next/dynamic ─── */
export function Scene3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [degraded, setDegraded] = useState(false);

  /* Pause the render loop when scrolled out of view — preserves battery / GPU */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={isVisible ? "always" : "never"}
        dpr={degraded ? 1 : [1, 1.5]}
        camera={{ position: [0, 0, 5.5], fov: 70 }}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
        }}
      >
        {/* Automatically drop DPR if FPS falls below threshold */}
        <PerformanceMonitor onDecline={() => setDegraded(true)} />
        {/* Automatically pixel-scales on lower-end devices */}
        <AdaptiveDpr pixelated />

        <ambientLight intensity={0.25} />
        {/* Primary violet key light */}
        <pointLight position={[4, 4, 4]} intensity={10} color="#8B5CF6" />
        {/* Indigo fill light */}
        <pointLight position={[-4, -3, -4]} intensity={5} color="#6366f1" />

        {/* Primary violet field */}
        <ParticleField count={100} color={BRAND_VIOLET} />
        {/* Sparse indigo accent particles */}
        <ParticleField count={35} color={ACCENT_INDIGO} />

        <CameraRig />
      </Canvas>
    </div>
  );
}
