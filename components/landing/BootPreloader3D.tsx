'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface BootPreloader3DProps {
  onComplete?: () => void;
}

export function BootPreloader3D({ onComplete }: BootPreloader3DProps) {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState<number>(0);
  const [exiting, setExiting] = useState<boolean>(false);
  const [dismissed, setDismissed] = useState<boolean>(false);

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setProgress(100);
      setDismissed(true);
      onComplete?.();
      return;
    }

    const host = canvasHostRef.current;
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let animId = 0;
    const geoms: THREE.BufferGeometry[] = [];
    const mats: THREE.Material[] = [];

    if (host) {
      try {
        const size = 180;
        scene = new THREE.Scene();
        // Alabaster Vellum canvas background
        scene.background = new THREE.Color(0xF4F6F4);

        const frustum = 3.2;
        const camera = new THREE.OrthographicCamera(-frustum / 2, frustum / 2, frustum / 2, -frustum / 2, 0.1, 20);
        camera.position.set(3.2, 3.0, 3.8);
        camera.lookAt(0, 0, 0);

        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
        renderer.setSize(size, size);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
        host.innerHTML = '';
        host.appendChild(renderer.domElement);

        const ambient = new THREE.AmbientLight(0xffffff, 1.4);
        scene.add(ambient);

        const dirLight = new THREE.DirectionalLight(0xfffdf8, 1.5);
        dirLight.position.set(3, 5, 4);
        scene.add(dirLight);

        const assemblyGroup = new THREE.Group();
        scene.add(assemblyGroup);

        // 3 architectural interlocking Qwenton structural blocks in strict 3-color palette
        // 1. Deep Botanical Pine base (0x1A4738)
        // 2. Alabaster Vellum mid-tier (0xFCFDFA)
        // 3. Muted Mulberry Plum accent (0x6A4C75)
        const baseGeom = new THREE.BoxGeometry(1.15, 0.32, 1.15);
        const midGeom = new THREE.BoxGeometry(0.68, 0.34, 0.68);
        const accentGeom = new THREE.BoxGeometry(0.38, 0.38, 0.38);
        geoms.push(baseGeom, midGeom, accentGeom);

        const pineMat = new THREE.MeshStandardMaterial({ color: 0x1A4738, roughness: 0.72, metalness: 0.06 });
        const vellumMat = new THREE.MeshStandardMaterial({ color: 0xFCFDFA, roughness: 0.78, metalness: 0.04 });
        const plumMat = new THREE.MeshStandardMaterial({ color: 0x6A4C75, roughness: 0.45, metalness: 0.12 });
        mats.push(pineMat, vellumMat, plumMat);

        const baseBlock = new THREE.Mesh(baseGeom, pineMat);
        baseBlock.position.set(0, -0.35, 0);

        const midBlock = new THREE.Mesh(midGeom, vellumMat);
        midBlock.position.set(-0.12, 0.02, -0.12);

        const accentBlock = new THREE.Mesh(accentGeom, plumMat);
        accentBlock.position.set(0.28, 0.36, 0.28);

        assemblyGroup.add(baseBlock, midBlock, accentBlock);

        const start = performance.now();
        const renderFrame = (now: number) => {
          animId = requestAnimationFrame(renderFrame);
          const t = Math.min(1, (now - start) / 950);
          // Cubic ease-out lock-in
          const ease = 1 - Math.pow(1 - t, 3);

          assemblyGroup.rotation.y = (1 - ease) * Math.PI * 0.65;
          baseBlock.position.y = -0.35 - (1 - ease) * 0.45;
          midBlock.position.y = 0.02 + (1 - ease) * 0.55;
          accentBlock.position.y = 0.36 + (1 - ease) * 1.05;

          renderer?.render(scene!, camera);
        };
        animId = requestAnimationFrame(renderFrame);
      } catch {
        // Silent graceful degradation to typography progress bar if WebGL blocked
      }
    }

    // Smooth numeric progress cadence over ~950ms
    const startTime = performance.now();
    let rafProgress = 0;
    const tickProgress = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / 950) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafProgress = requestAnimationFrame(tickProgress);
      }
    };
    rafProgress = requestAnimationFrame(tickProgress);

    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, 1020);

    const doneTimer = setTimeout(() => {
      setDismissed(true);
      onComplete?.();
    }, 1520);

    return () => {
      cancelAnimationFrame(animId);
      cancelAnimationFrame(rafProgress);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      geoms.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      if (renderer) {
        renderer.dispose();
        if (host && host.contains(renderer.domElement)) {
          host.removeChild(renderer.domElement);
        }
      }
    };
  }, [onComplete]);

  if (dismissed) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] bg-canvas flex flex-col items-center justify-center pointer-events-none transition-[clip-path,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        clipPath: exiting ? 'inset(0 0 100% 0)' : 'inset(0 0 0% 0)',
        opacity: exiting ? 0.96 : 1,
      }}
    >
      <div className="flex flex-col items-center gap-5">
        {/* 3D Isometric Three.js Glyph Assembly */}
        <div
          ref={canvasHostRef}
          className="w-[180px] h-[180px] flex items-center justify-center"
        />

        {/* Crisp Technical Progress Indicator */}
        <div className="flex flex-col items-center gap-2 w-56">
          <div className="w-full flex items-center justify-between text-xs font-mono text-ink-muted tabular-nums">
            <span className="text-ink font-medium">Qwenton runtime</span>
            <span>{String(progress).padStart(2, '0')}%</span>
          </div>
          <div className="w-full h-[2px] bg-surface-inset overflow-hidden">
            <div
              className="h-full bg-primary transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
