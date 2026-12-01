'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ShieldCheck,
  Check,
  RotateCcw,
  Terminal,
  XCircle,
  Clock,
  ShieldAlert,
  Lock,
} from 'lucide-react';
import {
  COCKPIT_SCENARIOS,
  type CockpitScenarioId,
  type CameraPreset,
  type StageDetail,
  type ScenarioSpec,
} from './cockpit-data';
import { HeroStageStaticFallback } from './HeroStageStaticFallback';

export {
  COCKPIT_SCENARIOS,
  HeroStageStaticFallback,
  type CockpitScenarioId,
  type CameraPreset,
  type StageDetail,
  type ScenarioSpec,
};

const SCENE_COLORS = {
  stageBg: 0x16382c,
  gridLine: 0x224e3e,
  gridCenter: 0x2e6350,
  pedestalBase: 0x1d4536,
  inkPine: 0x1a4738,
  plumAccent: 0x6a4c75,
  plumGlow: 0x9d7aa8,
  jadeVerified: 0x2a7258,
} as const;

function drawSlabTexture(
  code: string,
  title: string,
  subtitle: string,
  statusText: string,
  accentHex: string,
  isSelected: boolean,
  isApprovedDone: boolean,
  isRejected: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 600;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = isApprovedDone
      ? '#E6F1EC'
      : isRejected
      ? '#F2EDF5'
      : isSelected
      ? '#FCFDFA'
      : '#F4F6F4';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = isRejected ? '#53395C' : accentHex;
    ctx.fillRect(0, 0, canvas.width, 28);

    ctx.strokeStyle = isSelected ? '#6A4C75' : 'rgba(26, 71, 56, 0.2)';
    ctx.lineWidth = isSelected ? 10 : 3;
    ctx.strokeRect(6, 28, canvas.width - 12, canvas.height - 34);

    ctx.fillStyle = '#E9EEEB';
    ctx.beginPath();
    ctx.roundRect(40, 68, 92, 46, 10);
    ctx.fill();

    ctx.fillStyle = '#1A4738';
    ctx.font = '500 26px monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText(code, 66, 91);

    ctx.fillStyle = isApprovedDone
      ? '#E6F1EC'
      : isRejected
      ? '#F2EDF5'
      : accentHex === '#6A4C75'
      ? '#F2EDF5'
      : '#E9EEEB';
    ctx.beginPath();
    ctx.roundRect(236, 68, 236, 46, 10);
    ctx.fill();

    ctx.fillStyle = isApprovedDone
      ? '#1A4738'
      : isRejected
      ? '#53395C'
      : accentHex === '#6A4C75'
      ? '#53395C'
      : '#3E6356';
    ctx.font = '500 20px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(statusText, 452, 91);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#1A4738';
    ctx.font = '600 34px sans-serif';
    ctx.fillText(title, 40, 195);

    ctx.fillStyle = '#3E6356';
    ctx.font = '400 24px monospace';
    ctx.fillText(subtitle, 40, 255);

    ctx.fillStyle = 'rgba(26, 71, 56, 0.14)';
    ctx.fillRect(40, 315, canvas.width - 80, 2);

    ctx.fillStyle = '#3E6356';
    ctx.font = '400 22px monospace';
    ctx.fillText('schema: validated', 40, 375);
    ctx.fillText('audit: signed', 40, 420);
    ctx.fillText('boundary: server-enforced', 40, 465);

    ctx.fillStyle = '#E9EEEB';
    ctx.fillRect(40, 520, canvas.width - 80, 40);
    ctx.fillStyle = '#1A4738';
    ctx.font = '500 20px monospace';
    ctx.fillText('qwenton.runtime v2.4', 55, 546);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

interface HeroProductCockpit3DProps {
  scenarioId?: CockpitScenarioId;
  onScenarioChange?: (id: CockpitScenarioId) => void;
}

const SCENARIO_ORDER: CockpitScenarioId[] = ['proposal', 'refund', 'migration'];

export function HeroProductCockpit3D({
  scenarioId = 'proposal',
  onScenarioChange,
}: HeroProductCockpit3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const scenarioTabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeScenarioId, setActiveScenarioId] = useState<CockpitScenarioId>(scenarioId);
  const [selectedStageId, setSelectedStageId] = useState<number>(3);
  const [approvalStatus, setApprovalStatus] = useState<'pending' | 'approved' | 'rejected'>(
    'pending'
  );
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('isometric');
  const [isWebGlSupported, setIsWebGlSupported] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Refs synced for animation loop and texture updates without recreating WebGL context
  const approvalStatusRef = useRef(approvalStatus);
  const selectedStageIdRef = useRef(selectedStageId);
  const activeScenarioIdRef = useRef(activeScenarioId);

  approvalStatusRef.current = approvalStatus;
  selectedStageIdRef.current = selectedStageId;
  activeScenarioIdRef.current = activeScenarioId;

  useEffect(() => {
    setActiveScenarioId(scenarioId);
    setApprovalStatus('pending');
    setSelectedStageId(3);
  }, [scenarioId]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const scenario = COCKPIT_SCENARIOS[activeScenarioId] || COCKPIT_SCENARIOS.proposal;

  const displayedPayload = {
    action: scenario.interceptPayload.action,
    amount: scenario.interceptPayload.amount,
    status:
      approvalStatus === 'approved'
        ? 'APPROVED_AND_EXECUTED'
        : approvalStatus === 'rejected'
        ? 'REJECTED_BY_HUMAN'
        : scenario.interceptPayload.status,
  };

  const handleSelectScenario = (id: CockpitScenarioId) => {
    setActiveScenarioId(id);
    setApprovalStatus('pending');
    setSelectedStageId(3);
    onScenarioChange?.(id);
  };

  const handleScenarioTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % SCENARIO_ORDER.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + SCENARIO_ORDER.length) % SCENARIO_ORDER.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = SCENARIO_ORDER.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      handleSelectScenario(SCENARIO_ORDER[nextIdx]);
      scenarioTabRefs.current[nextIdx]?.focus();
    }
  };

  const handleApprove = () => {
    setApprovalStatus('approved');
    setSelectedStageId(5);
  };

  const handleReject = () => {
    setApprovalStatus('rejected');
    setSelectedStageId(3);
  };

  const handleReset = () => {
    setApprovalStatus('pending');
    setSelectedStageId(3);
  };

  // Persistent Three.js object refs
  const gateArmMeshRef = useRef<THREE.Mesh | null>(null);
  const packetMeshRef = useRef<THREE.Mesh | null>(null);
  const slabMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const targetCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 3.8, 8.2));
  const targetCamLookRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.35, 0));

  // Mount WebGL scene once (skipped immediately under prefers-reduced-motion)
  useEffect(() => {
    if (
      reducedMotion ||
      (typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return;
    }

    const host = canvasHostRef.current;
    if (!host) return;

    let animId = 0;
    let isPaused = false;
    let isDisposed = false;

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];

    let renderer: THREE.WebGLRenderer | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let grid: THREE.GridHelper | null = null;

    try {
      const activeScene = new THREE.Scene();
      activeScene.background = new THREE.Color(SCENE_COLORS.stageBg);

      const width = host.clientWidth || 640;
      const height = host.clientHeight || 380;

      const activeCamera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
      camera = activeCamera;
      activeCamera.position.copy(targetCamPosRef.current);
      activeCamera.lookAt(targetCamLookRef.current);

      const activeRenderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer = activeRenderer;
      activeRenderer.setSize(width, height);
      activeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      activeRenderer.shadowMap.enabled = true;
      activeRenderer.shadowMap.type = THREE.PCFSoftShadowMap;

      host.innerHTML = '';
      host.appendChild(activeRenderer.domElement);

      const onContextLost = (event: Event) => {
        event.preventDefault();
        if (animId) {
          cancelAnimationFrame(animId);
          animId = 0;
        }
        setIsWebGlSupported(false);
      };
      activeRenderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

      const ambientLight = new THREE.AmbientLight(0xfffdfa, 1.4);
      activeScene.add(ambientLight);

      const dirLight = new THREE.DirectionalLight(0xffffff, 1.75);
      dirLight.position.set(5, 9, 6);
      dirLight.castShadow = true;
      dirLight.shadow.mapSize.width = 1024;
      dirLight.shadow.mapSize.height = 1024;
      dirLight.shadow.bias = -0.0005;
      activeScene.add(dirLight);

      const fillLight = new THREE.DirectionalLight(0x9d7aa8, 0.55);
      fillLight.position.set(-6, 4, -4);
      activeScene.add(fillLight);

      const matGeo = new THREE.PlaneGeometry(12, 7.5);
      disposableGeometries.push(matGeo);
      const matMat = new THREE.MeshStandardMaterial({
        color: SCENE_COLORS.stageBg,
        roughness: 0.88,
        metalness: 0.02,
      });
      disposableMaterials.push(matMat);
      const matMesh = new THREE.Mesh(matGeo, matMat);
      matMesh.rotation.x = -Math.PI / 2;
      matMesh.position.y = -0.25;
      matMesh.receiveShadow = true;
      activeScene.add(matMesh);

      grid = new THREE.GridHelper(10, 20, SCENE_COLORS.gridCenter, SCENE_COLORS.gridLine);
      grid.position.y = -0.24;
      activeScene.add(grid);

      const slabPositions: [number, number, number][] = [
        [-3.6, 0.1, 0.8],
        [-2.2, 0.1, -0.6],
        [-0.7, 0.1, 0.6],
        [0.8, 0.1, -0.4],
        [2.3, 0.1, 0.7],
        [3.7, 0.1, -0.5],
      ];

      const slabGeo = new THREE.BoxGeometry(1.05, 0.22, 1.05);
      disposableGeometries.push(slabGeo);

      const pedestalGeo = new THREE.BoxGeometry(1.2, 0.14, 1.2);
      disposableGeometries.push(pedestalGeo);
      const pedestalMat = new THREE.MeshStandardMaterial({
        color: SCENE_COLORS.pedestalBase,
        roughness: 0.85,
      });
      disposableMaterials.push(pedestalMat);

      const slabMeshes: THREE.Mesh[] = [];
      const slabMaterials: THREE.MeshStandardMaterial[] = [];
      const initialScenario =
        COCKPIT_SCENARIOS[activeScenarioIdRef.current] || COCKPIT_SCENARIOS.proposal;

      initialScenario.stages.forEach((st, idx) => {
        const pos = slabPositions[idx] || [0, 0, 0];

        const ped = new THREE.Mesh(pedestalGeo, pedestalMat);
        ped.position.set(pos[0], -0.16, pos[2]);
        ped.receiveShadow = true;
        activeScene.add(ped);

        const isGateSlab = idx === 3 || idx === 4;
        const accentHex = isGateSlab ? '#6A4C75' : idx === 5 ? '#2A7258' : '#3E6356';
        const tex = drawSlabTexture(
          st.code,
          st.shortLabel,
          st.system,
          st.latency,
          accentHex,
          idx === selectedStageIdRef.current,
          false,
          false
        );

        const slabMat = new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.74,
          metalness: 0.02,
        });
        disposableMaterials.push(slabMat);
        slabMaterials.push(slabMat);

        const slab = new THREE.Mesh(slabGeo, slabMat);
        slab.position.set(pos[0], pos[1], pos[2]);
        slab.castShadow = true;
        slab.receiveShadow = true;
        slab.userData = { stageId: idx };
        activeScene.add(slab);
        slabMeshes.push(slab);
      });
      slabMaterialsRef.current = slabMaterials;

      const curvePoints = slabPositions.map((p) => new THREE.Vector3(p[0], 0.18, p[2]));
      const spline = new THREE.CatmullRomCurve3(curvePoints);

      const tubeGeo = new THREE.TubeGeometry(spline, 64, 0.032, 8, false);
      disposableGeometries.push(tubeGeo);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: SCENE_COLORS.plumGlow,
        roughness: 0.45,
        metalness: 0.1,
      });
      disposableMaterials.push(tubeMat);
      const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
      activeScene.add(tubeMesh);

      const gateGroup = new THREE.Group();
      gateGroup.position.set(slabPositions[3][0], 0.28, slabPositions[3][2]);

      const armGeo = new THREE.BoxGeometry(0.85, 0.08, 0.08);
      disposableGeometries.push(armGeo);
      const armMat = new THREE.MeshStandardMaterial({
        color: SCENE_COLORS.plumAccent,
        roughness: 0.35,
        metalness: 0.25,
      });
      disposableMaterials.push(armMat);
      const armMesh = new THREE.Mesh(armGeo, armMat);
      armMesh.position.set(0.2, 0.05, 0);
      gateGroup.add(armMesh);
      gateArmMeshRef.current = armMesh;

      const pivotGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
      disposableGeometries.push(pivotGeo);
      const pivotMat = new THREE.MeshStandardMaterial({
        color: SCENE_COLORS.plumGlow,
        roughness: 0.3,
      });
      disposableMaterials.push(pivotMat);
      const pivotMesh = new THREE.Mesh(pivotGeo, pivotMat);
      gateGroup.add(pivotMesh);
      activeScene.add(gateGroup);

      const packetGeo = new THREE.BoxGeometry(0.13, 0.13, 0.13);
      disposableGeometries.push(packetGeo);
      const packetMat = new THREE.MeshStandardMaterial({
        color: SCENE_COLORS.plumGlow,
        roughness: 0.3,
      });
      disposableMaterials.push(packetMat);
      const packetMesh = new THREE.Mesh(packetGeo, packetMat);
      packetMeshRef.current = packetMesh;
      activeScene.add(packetMesh);

      const raycaster = new THREE.Raycaster();
      const mouse = new THREE.Vector2();

      const onPointerDown = (e: PointerEvent) => {
        const rect = host.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouse, activeCamera);
        const intersects = raycaster.intersectObjects(slabMeshes);
        if (intersects.length > 0) {
          const hit = intersects[0].object;
          if (hit.userData && typeof hit.userData.stageId === 'number') {
            setSelectedStageId(hit.userData.stageId);
          }
        }
      };
      host.addEventListener('pointerdown', onPointerDown);

      let targetOffsetX = 0;
      let targetOffsetY = 0;
      let currentOffsetX = 0;
      let currentOffsetY = 0;
      const onPointerMove = (e: MouseEvent) => {
        const rect = host.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetOffsetX = nx * 0.45;
        targetOffsetY = -ny * 0.25;
      };
      host.addEventListener('mousemove', onPointerMove);

      let t = 0;
      const clock = new THREE.Clock();
      const currentCamBase = new THREE.Vector3().copy(targetCamPosRef.current);
      const currentCamLook = new THREE.Vector3().copy(targetCamLookRef.current);

      const render = () => {
        if (isPaused || isDisposed) {
          animId = 0;
          return;
        }
        animId = requestAnimationFrame(render);

        const delta = Math.min(clock.getDelta(), 0.1);
        t += delta * 0.45;

        currentCamBase.lerp(targetCamPosRef.current, 0.06);
        currentCamLook.lerp(targetCamLookRef.current, 0.06);
        currentOffsetX += (targetOffsetX - currentOffsetX) * 0.05;
        currentOffsetY += (targetOffsetY - currentOffsetY) * 0.05;

        activeCamera.position.set(
          currentCamBase.x + currentOffsetX,
          currentCamBase.y + currentOffsetY,
          currentCamBase.z
        );
        activeCamera.lookAt(currentCamLook);

        const currentStatus = approvalStatusRef.current;
        if (gateArmMeshRef.current) {
          const targetGateAngle = currentStatus === 'approved' ? Math.PI * 0.42 : 0;
          gateArmMeshRef.current.rotation.z = THREE.MathUtils.lerp(
            gateArmMeshRef.current.rotation.z,
            targetGateAngle,
            0.09
          );
        }

        if (packetMeshRef.current) {
          let u = 0;
          if (currentStatus === 'approved') {
            u = (t * 0.42) % 1.0;
          } else if (currentStatus === 'rejected') {
            u = 0.51;
          } else {
            u = Math.min(0.54, (t * 0.32) % 0.62);
          }
          const pt = spline.getPoint(u);
          packetMeshRef.current.position.copy(pt);
          packetMeshRef.current.position.y += 0.08;
        }

        activeRenderer.render(activeScene, activeCamera);
      };

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const wasPaused = isPaused;
            isPaused = !entry.isIntersecting;
            if (isPaused && animId) {
              cancelAnimationFrame(animId);
              animId = 0;
            } else if (!isPaused && wasPaused && animId === 0 && !isDisposed) {
              clock.getDelta();
              render();
            }
          });
        },
        { threshold: 0.1 }
      );
      observer.observe(host);

      render();

      const handleResize = () => {
        if (!host || !camera || !renderer) return;
        const w = host.clientWidth || 640;
        const h = host.clientHeight || 380;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      return () => {
        isDisposed = true;
        if (animId) {
          cancelAnimationFrame(animId);
          animId = 0;
        }
        window.removeEventListener('resize', handleResize);
        host.removeEventListener('pointerdown', onPointerDown);
        host.removeEventListener('mousemove', onPointerMove);
        observer.disconnect();
        activeRenderer.domElement.removeEventListener('webglcontextlost', onContextLost);

        disposableGeometries.forEach((g) => g.dispose());
        slabMaterials.forEach((mat) => {
          if (mat.map) {
            mat.map.dispose();
            mat.map = null;
          }
        });
        disposableMaterials.forEach((m) => m.dispose());
        if (grid) {
          grid.geometry.dispose();
          if (Array.isArray(grid.material)) {
            grid.material.forEach((m) => m.dispose());
          } else {
            grid.material.dispose();
          }
        }
        slabMaterialsRef.current = [];
        gateArmMeshRef.current = null;
        packetMeshRef.current = null;

        activeRenderer.forceContextLoss();
        activeRenderer.dispose();
        if (host.contains(activeRenderer.domElement)) {
          host.removeChild(activeRenderer.domElement);
        }
      };
    } catch {
      setIsWebGlSupported(false);
    }
  }, [reducedMotion]);

  // Update 3D slab CanvasTextures cleanly without tearing down WebGL context
  useEffect(() => {
    const materials = slabMaterialsRef.current;
    if (!materials || materials.length === 0) return;

    const currentScenario = COCKPIT_SCENARIOS[activeScenarioId] || COCKPIT_SCENARIOS.proposal;
    currentScenario.stages.forEach((st, idx) => {
      const mat = materials[idx];
      if (!mat) return;

      const isGateSlab = idx === 3 || idx === 4;
      const accentHex = isGateSlab ? '#6A4C75' : idx === 5 ? '#2A7258' : '#3E6356';
      const dynamicStatus =
        idx === 3 && approvalStatus === 'approved'
          ? 'Approved'
          : idx === 3 && approvalStatus === 'rejected'
          ? 'Blocked'
          : idx === 4 && approvalStatus === 'approved'
          ? 'Signed'
          : idx === 4 && approvalStatus === 'rejected'
          ? 'Rejected'
          : idx === 5 && approvalStatus === 'approved'
          ? 'Executed'
          : idx === 5 && approvalStatus === 'rejected'
          ? 'Halted'
          : st.latency;

      const nextTex = drawSlabTexture(
        st.code,
        st.shortLabel,
        st.system,
        dynamicStatus,
        accentHex,
        idx === selectedStageId,
        approvalStatus === 'approved' && idx === 5,
        approvalStatus === 'rejected' && (isGateSlab || idx === 5)
      );

      if (mat.map) {
        mat.map.dispose();
      }
      mat.map = nextTex;
      mat.needsUpdate = true;
    });
  }, [activeScenarioId, approvalStatus, selectedStageId]);

  const applyCameraPreset = (preset: CameraPreset) => {
    setCameraPreset(preset);
    if (preset === 'isometric') {
      targetCamPosRef.current.set(0, 3.8, 8.2);
      targetCamLookRef.current.set(0, 0.35, 0);
    } else if (preset === 'overview') {
      targetCamPosRef.current.set(0, 8.4, 1.2);
      targetCamLookRef.current.set(0, 0, 0);
    } else if (preset === 'gate') {
      targetCamPosRef.current.set(0.8, 1.8, 3.4);
      targetCamLookRef.current.set(0.8, 0.3, -0.4);
    }
  };

  const selectedStage = scenario.stages[selectedStageId] || scenario.stages[3];
  const showInteractiveDiagramFallback = !isWebGlSupported || reducedMotion;

  return (
    <div
      ref={containerRef}
      className="w-full min-w-0 rounded-[16px] bg-surface-white border border-border-strong shadow-clay-card overflow-hidden flex flex-col"
    >
      {/* Cockpit Window Chrome Header */}
      <div className="px-4 py-3 bg-surface-white border-b border-border flex flex-wrap items-center justify-between gap-3 select-none">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
            <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
            <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
          </div>
          <span className="text-xs font-mono font-medium text-ink-muted truncate">
            {scenario.breadcrumb}
          </span>
        </div>

        {/* Scenario Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Workflow cockpit scenarios"
          className="flex items-center gap-1 p-1 rounded-[8px] bg-surface-inset border border-border overflow-x-auto no-scrollbar max-w-full"
        >
          {SCENARIO_ORDER.map((id, idx) => {
            const isSelected = activeScenarioId === id;
            return (
              <button
                key={id}
                ref={(el) => {
                  scenarioTabRefs.current[idx] = el;
                }}
                id={`cockpit-tab-${id}`}
                type="button"
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                aria-controls="cockpit-scenario-panel"
                onClick={() => handleSelectScenario(id)}
                onKeyDown={(e) => handleScenarioTabKeyDown(e, idx)}
                className={`px-3 py-1.5 rounded-[6px] text-xs font-mono transition-colors min-h-[44px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 ${
                  isSelected
                    ? 'bg-surface-white text-ink font-medium shadow-clay-button-subtle border border-border'
                    : 'text-ink-muted hover:text-ink border border-transparent'
                }`}
              >
                {COCKPIT_SCENARIOS[id].label}
              </button>
            );
          })}
        </div>

        {/* Camera Perspective Controls */}
        {!showInteractiveDiagramFallback && (
          <div className="hidden sm:flex items-center gap-1 text-xs font-mono">
            <span className="text-ink-muted mr-1">Camera:</span>
            {(['isometric', 'overview', 'gate'] as CameraPreset[]).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => applyCameraPreset(preset)}
                className={`px-2.5 py-1 rounded-[5px] capitalize transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 ${
                  cameraPreset === preset
                    ? 'bg-[#F2EDF5] text-[#53395C] font-medium border border-[#DFD4E3]'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Tabpanel wrapping the 6-stage interactive view */}
      <div
        id="cockpit-scenario-panel"
        role="tabpanel"
        aria-labelledby={`cockpit-tab-${activeScenarioId}`}
        className="flex flex-col min-w-0"
      >
        {/* Non-overlapping Responsive Stage Status Bar inside Dark Pine Frame */}
        <div className="px-4 py-2.5 bg-[#16382C] border-b border-[#224E3E] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[6px] bg-[#1D4536] border border-[#DFD4E3]/40 text-[#F2EDF5] font-medium min-w-0">
            <ShieldAlert className="w-3.5 h-3.5 shrink-0 text-[#DFD4E3]" strokeWidth={1.5} />
            <span className="truncate">{scenario.interceptLabel}</span>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] font-medium border shrink-0 ${
              approvalStatus === 'approved'
                ? 'bg-[#1D4536] text-[#E6F1EC] border-[#2A7258]'
                : approvalStatus === 'rejected'
                ? 'bg-[#53395C] text-[#FCFDFA] border-[#DFD4E3]/60'
                : 'bg-[#6A4C75] text-[#FCFDFA] border-[#DFD4E3]/60'
            }`}
          >
            {approvalStatus === 'approved' ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#E6F1EC]" strokeWidth={2} />
                <span>Executed after approval</span>
              </>
            ) : approvalStatus === 'rejected' ? (
              <>
                <XCircle className="w-3.5 h-3.5 text-[#FCFDFA]" strokeWidth={1.5} />
                <span>Blocked by human</span>
              </>
            ) : (
              <>
                <Clock className="w-3.5 h-3.5 text-[#FCFDFA]" strokeWidth={1.5} />
                <span>Awaiting approval</span>
              </>
            )}
          </span>
        </div>

        {/* 3D WebGL Drafting Canvas OR Fluid Architectural Diagram Fallback */}
        <div className="relative w-full bg-[#16382C]">
          {!showInteractiveDiagramFallback ? (
            <div className="relative w-full h-[330px] sm:h-[370px] overflow-hidden">
              <div
                ref={canvasHostRef}
                role="region"
                aria-label="Interactive 6-stage 3D workflow pipeline"
                className="w-full h-full cursor-pointer touch-pan-y"
              />
              <div className="pointer-events-none absolute bottom-3 left-4 text-[11px] font-mono text-[#D4E2DC] select-none">
                Click any slab to inspect stage / Hover to tilt view
              </div>
            </div>
          ) : (
            <div className="w-full min-h-[360px] sm:min-h-[400px] p-4 sm:p-6 flex flex-col justify-between gap-4 bg-[#16382C] text-[#FCFDFA]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#D4E2DC]">
                <span>
                  {reducedMotion
                    ? 'Reduced-motion architectural stage'
                    : 'Static safe pipeline stage'}
                </span>
                <span>
                  Barrier gate:{' '}
                  {approvalStatus === 'approved'
                    ? 'OPEN'
                    : approvalStatus === 'rejected'
                    ? 'LOCKED'
                    : 'INTERCEPTING'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 my-auto">
                {scenario.stages.map((st, idx) => {
                  const isSelected = idx === selectedStageId;
                  const isBlocked = approvalStatus === 'rejected' && idx === 5;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setSelectedStageId(idx)}
                      className={`p-3 rounded-[10px] border text-left transition-colors min-h-[64px] min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2EDF5]/60 ${
                        isSelected
                          ? 'bg-[#224E3E] border-[#F2EDF5]'
                          : st.isGate
                          ? 'bg-[#53395C]/50 border-[#DFD4E3]/40'
                          : 'bg-[#1D4536] border-[#2E5D4C]'
                      } ${isBlocked ? 'opacity-50' : ''}`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#D4E2DC]">
                        <span>{st.code}</span>
                        <span className="truncate">{st.shortLabel}</span>
                      </div>
                      <div className="text-xs font-medium text-[#FCFDFA] truncate mt-1">
                        {st.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* 6 Sequential Stage Selector Cards */}
        <div className="p-3 sm:p-4 bg-surface-white border-t border-border">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {scenario.stages.map((stage) => {
              const isSelected = stage.id === selectedStageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStageId(stage.id)}
                  className={`p-2.5 rounded-[8px] border text-left transition-colors min-h-[54px] min-w-0 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 ${
                    isSelected
                      ? 'bg-[#F2EDF5] border-[#6A4C75] text-ink'
                      : 'bg-surface-white border-border hover:border-border-strong text-ink-muted'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className={isSelected ? 'text-[#53395C] font-medium' : 'text-ink-muted'}>
                      {stage.code}
                    </span>
                    <span className="text-[11px] text-ink-muted">{stage.latency}</span>
                  </div>
                  <div className="text-xs font-medium text-ink truncate mt-1">
                    {stage.name}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Intercepted Payload Preview + Human Approval / Rejection Controls */}
        <div className="p-4 sm:p-5 bg-surface-inset border-t border-border space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            {/* Formatted Readable JSON Payload Preview */}
            <div className="md:col-span-5 min-w-0 rounded-[10px] bg-[#16382C] border border-[#224E3E] p-3.5 text-[#FCFDFA] space-y-2">
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#D4E2DC]">
                <span className="flex items-center gap-1.5 min-w-0">
                  <Lock className="w-3 h-3 text-[#DFD4E3] shrink-0" strokeWidth={1.5} />
                  <span className="truncate">Intercepted payload</span>
                </span>
                <span className="shrink-0">{scenario.auditRecord}</span>
              </div>
              <pre className="text-xs font-mono text-[#E9EEEB] leading-relaxed overflow-x-auto">
{JSON.stringify(displayedPayload, null, 2)}
              </pre>
            </div>

            {/* Selected Stage Detail & Decision Outcome */}
            <div className="md:col-span-7 min-w-0 flex flex-col justify-between gap-3">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-ink-muted">
                  <Terminal className="w-3.5 h-3.5 text-[#6A4C75] shrink-0" strokeWidth={1.5} />
                  <span className="font-medium text-ink">
                    Stage {selectedStage.code}: {selectedStage.name}
                  </span>
                  <span className="w-px h-3 bg-border-strong" aria-hidden="true" />
                  <span>{selectedStage.system}</span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed font-mono break-words">
                  {selectedStage.payload}
                </p>

                {approvalStatus === 'approved' && (
                  <div className="p-2.5 rounded-[8px] bg-sage-light border border-sage-border text-xs font-mono text-ink flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#2A7258] shrink-0 mt-0.5" strokeWidth={2} />
                    <span>{scenario.approvalSummary}</span>
                  </div>
                )}
                {approvalStatus === 'rejected' && (
                  <div className="p-2.5 rounded-[8px] bg-[#F2EDF5] border border-[#DFD4E3] text-xs font-mono text-[#53395C] flex items-start gap-2">
                    <XCircle className="w-3.5 h-3.5 text-[#6A4C75] shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span>{scenario.rejectionSummary}</span>
                  </div>
                )}
              </div>

              {/* Human Decision Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {approvalStatus === 'pending' ? (
                  <>
                    <button
                      type="button"
                      onClick={handleReject}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] border border-border-strong bg-surface-white text-ink hover:bg-surface-panel text-xs sm:text-sm font-medium transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
                    >
                      <XCircle className="w-4 h-4 text-[#6A4C75]" strokeWidth={1.5} />
                      <span>Reject action</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleApprove}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-[#6A4C75] hover:bg-[#53395C] text-[#FCFDFA] text-xs sm:text-sm font-medium transition-colors shadow-clay-button min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
                    >
                      <ShieldCheck className="w-4 h-4" strokeWidth={1.5} />
                      <span>Approve execution</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] border border-border-strong bg-surface-white text-ink hover:bg-surface-panel text-xs sm:text-sm font-medium transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
                  >
                    <RotateCcw className="w-4 h-4 text-ink-muted" strokeWidth={1.5} />
                    <span>Reset cycle</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
