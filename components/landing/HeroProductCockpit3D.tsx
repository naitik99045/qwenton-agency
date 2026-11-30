'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ShieldCheck, Check, RotateCcw, Terminal, ArrowRight, Eye, Layers } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export type CockpitScenarioId = 'refund' | 'proposal' | 'migration';
export type CameraPreset = 'isometric' | 'overview' | 'gate';

export interface ScenarioSpec {
  id: CockpitScenarioId;
  label: string;
  breadcrumb: string;
  stages: {
    id: number;
    code: string;
    name: string;
    shortLabel: string;
    system: string;
    latency: string;
    payload: string;
  }[];
  approvalSummary: string;
  auditRecord: string;
}

export const COCKPIT_SCENARIOS: Record<CockpitScenarioId, ScenarioSpec> = {
  proposal: {
    id: 'proposal',
    label: 'Gate $24k proposal',
    breadcrumb: 'qwenton / production-ops / enterprise-sow',
    approvalSummary: 'Proposal dispatched to Salesforce OPP-90214 under audit digest sha256:7f83b.',
    auditRecord: 'sha256:7f83b',
    stages: [
      {
        id: 0,
        code: '01',
        name: 'Inbound trigger',
        shortLabel: 'Typeform webhook',
        system: 'Typeform webhook',
        latency: '42 ms',
        payload: '{ account: "Acme Corp", contact: "s.chen@acme.com", seats: 45 }',
      },
      {
        id: 1,
        code: '02',
        name: 'Enrichment agent',
        shortLabel: 'CRM + ARR lookup',
        system: 'Knowledge + CRM lookup',
        latency: '890 ms',
        payload: '{ fitScore: 91, arrEstimate: "$18M", owner: "Enterprise East" }',
      },
      {
        id: 2,
        code: '03',
        name: 'Approval firewall',
        shortLabel: 'SOW held ($24k)',
        system: 'Server-enforced gate',
        latency: 'Held',
        payload: '{ mutation: "DISPATCH_PROPOSAL", value: "$24,000/yr", digest: "sha256:7f83b" }',
      },
      {
        id: 3,
        code: '04',
        name: 'External dispatch',
        shortLabel: 'CRM + SendGrid',
        system: 'SendGrid + Salesforce',
        latency: '140 ms',
        payload: '{ opportunityId: "OPP-90214", status: "COMMITTED_WITH_AUDIT" }',
      },
    ],
  },
  refund: {
    id: 'refund',
    label: 'Hold $49 refund',
    breadcrumb: 'qwenton / billing-ops / refund-triage',
    approvalSummary: 'Credit memo ($49.00) committed on Stripe and posted to Zendesk ticket #8921.',
    auditRecord: 'sha256:4c12a',
    stages: [
      {
        id: 0,
        code: '01',
        name: 'Inbound trigger',
        shortLabel: 'Zendesk #8921',
        system: 'Zendesk webhook',
        latency: '38 ms',
        payload: '{ ticketId: "8921", orderId: "ORD-4492", customer: "alex@northstar.io" }',
      },
      {
        id: 1,
        code: '02',
        name: 'Triage agent',
        shortLabel: 'Policy check 96%',
        system: 'Knowledge Hub RAG',
        latency: '610 ms',
        payload: '{ matchedSection: "Refund Policy 4.2", similarity: 0.96, stagedAmount: "$49.00" }',
      },
      {
        id: 2,
        code: '03',
        name: 'Approval firewall',
        shortLabel: 'Credit > $20 gate',
        system: 'Financial gate',
        latency: 'Held',
        payload: '{ mutation: "STRIPE_CREDIT", amountUsd: 49.00, policyRule: "REQUIRE_OVER_20" }',
      },
      {
        id: 3,
        code: '04',
        name: 'External dispatch',
        shortLabel: 'Stripe + Zendesk',
        system: 'Stripe + Zendesk API',
        latency: '185 ms',
        payload: '{ creditMemoId: "CN-99201", ticketStatus: "RESOLVED_WITH_SIGN_OFF" }',
      },
    ],
  },
  migration: {
    id: 'migration',
    label: 'Pause SQL migration',
    breadcrumb: 'qwenton / data-ops / warehouse-sync',
    approvalSummary: 'Batch warehouse upsert committed to Snowflake with DBA audit checksum sha256:9e04d.',
    auditRecord: 'sha256:9e04d',
    stages: [
      {
        id: 0,
        code: '01',
        name: 'Inbound trigger',
        shortLabel: 'Postgres CDC',
        system: 'PostgreSQL stream',
        latency: '19 ms',
        payload: '{ table: "customer_billing", rowsChanged: 1420, source: "rds-prod-01" }',
      },
      {
        id: 1,
        code: '02',
        name: 'Transform node',
        shortLabel: 'Zod + TypeScript',
        system: 'TypeScript sandbox',
        latency: '240 ms',
        payload: '{ normalizedRows: 1420, nullChecks: "PASSED", currencyStandard: "USD" }',
      },
      {
        id: 2,
        code: '03',
        name: 'Approval firewall',
        shortLabel: 'Batch > 1k rows',
        system: 'DBA write barrier',
        latency: 'Held',
        payload: '{ mutation: "SNOWFLAKE_UPSERT", rowCount: 1420, requiresDBA: true }',
      },
      {
        id: 3,
        code: '04',
        name: 'External dispatch',
        shortLabel: 'Snowflake warehouse',
        system: 'Snowflake REST SQL',
        latency: '310 ms',
        payload: '{ jobId: "SF-44108", integrityChecksum: "sha256:9e04d", lostRows: 0 }',
      },
    ],
  },
};

// Strict 3-Color Architectural Palette: Alabaster Vellum + Deep Botanical Pine + Muted Mulberry Plum
const SCENE_COLORS = {
  stageBg: 0x16382c,        // Deep Botanical Pine stage mat (Zero black!)
  gridLine: 0x224e3e,       // Precision drafting grid hairline
  gridCenter: 0x2e6350,     // Primary axis division
  pedestalBase: 0x1d4536,   // Tiered pedestal foundation
  slabBody: 0xfcfdfa,       // Alabaster Vellum modular slab body
  slabGateBody: 0xf2edf5,   // Soft Mulberry Plum tint for Firewall Gate slab
  slabDoneBody: 0xe6f1ec,   // Verified Jade Pine soft tint
  inkPine: 0x1a4738,        // Deep Pine ink
  plumAccent: 0x6a4c75,     // Muted Mulberry Plum primary
  plumGlow: 0x9d7aa8,       // Luminous Mulberry Plum trace & pulse ring
  jadeVerified: 0x2a7258,   // Verified Jade Pine
  wireframeEdge: 0x3e6356,  // Subtle structural edge
} as const;

function drawSlabTexture(
  code: string,
  title: string,
  subtitle: string,
  statusText: string,
  accentHex: string,
  isSelected: boolean,
  isApprovedDone: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 600;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Vellum surface background
    ctx.fillStyle = isApprovedDone ? '#E6F1EC' : isSelected ? '#FCFDFA' : '#F4F6F4';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Top structural accent band (Mulberry Plum or Jade Pine)
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, canvas.width, 28);

    // Inner architectural hairline frame
    ctx.strokeStyle = isSelected ? '#6A4C75' : 'rgba(26, 71, 56, 0.18)';
    ctx.lineWidth = isSelected ? 8 : 3;
    ctx.strokeRect(6, 28, canvas.width - 12, canvas.height - 34);

    // Step code badge box
    ctx.fillStyle = '#E9EEEB';
    ctx.beginPath();
    ctx.roundRect(40, 68, 92, 46, 10);
    ctx.fill();

    ctx.fillStyle = '#1A4738';
    ctx.font = '500 26px monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText(code, 66, 91);

    // Active status pill top right
    ctx.fillStyle = isApprovedDone ? '#E6F1EC' : accentHex === '#6A4C75' ? '#F2EDF5' : '#E9EEEB';
    ctx.beginPath();
    ctx.roundRect(240, 68, 232, 46, 10);
    ctx.fill();

    ctx.fillStyle = isApprovedDone ? '#1A4738' : accentHex === '#6A4C75' ? '#53395C' : '#3E6356';
    ctx.font = '500 20px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(statusText, 452, 91);
    ctx.textAlign = 'left';

    // Card Title
    ctx.fillStyle = '#1A4738';
    ctx.font = '600 36px sans-serif';
    ctx.fillText(title, 40, 205);

    // Subtitle
    ctx.fillStyle = '#3E6356';
    ctx.font = '400 26px monospace';
    ctx.fillText(subtitle, 40, 268);

    // Divider line
    ctx.fillStyle = 'rgba(26, 71, 56, 0.12)';
    ctx.fillRect(40, 335, canvas.width - 80, 2);

    // Simulated data contract lines on slab face
    ctx.fillStyle = '#597B6E';
    ctx.font = '400 22px monospace';
    ctx.fillText('schema: validated', 40, 396);

    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.roundRect(40, 448, 180, 16, 8);
    ctx.fill();

    ctx.fillStyle = 'rgba(26, 71, 56, 0.15)';
    ctx.beginPath();
    ctx.roundRect(40, 484, 340, 12, 6);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

interface HeroProductCockpit3DProps {
  scenarioId?: CockpitScenarioId;
  onScenarioChange?: (id: CockpitScenarioId) => void;
}

export function HeroProductCockpit3D({
  scenarioId = 'proposal',
  onScenarioChange,
}: HeroProductCockpit3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedStage, setSelectedStage] = useState<number>(2);
  const [firewallApproved, setFirewallApproved] = useState<boolean>(false);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('isometric');
  const [webglReady, setWebglReady] = useState<boolean>(true);

  const scenario = COCKPIT_SCENARIOS[scenarioId] || COCKPIT_SCENARIOS.proposal;

  const selectedStageRef = useRef<number>(selectedStage);
  const approvedRef = useRef<boolean>(firewallApproved);
  const scenarioRef = useRef<ScenarioSpec>(scenario);
  const cameraPresetRef = useRef<CameraPreset>(cameraPreset);
  selectedStageRef.current = selectedStage;
  approvedRef.current = firewallApproved;
  scenarioRef.current = scenario;
  cameraPresetRef.current = cameraPreset;

  const refreshTexturesRef = useRef<(() => void) | null>(null);
  const restartCycleRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    setFirewallApproved(false);
    setSelectedStage(2);
    restartCycleRef.current?.();
    refreshTexturesRef.current?.();
  }, [scenarioId]);

  useEffect(() => {
    refreshTexturesRef.current?.();
  }, [selectedStage, firewallApproved]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let glTest: WebGLRenderingContext | WebGL2RenderingContext | null = null;
    try {
      const testCanvas = document.createElement('canvas');
      glTest =
        (testCanvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
        (testCanvas.getContext('webgl') as WebGLRenderingContext | null) ||
        (testCanvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
    } catch {
      glTest = null;
    }

    if (!glTest) {
      setWebglReady(false);
      return;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 380;

    const frustumSize = 5.4;
    const aspect = width / height;
    const camera = new THREE.OrthographicCamera(
      (-frustumSize * aspect) / 2,
      (frustumSize * aspect) / 2,
      frustumSize / 2,
      -frustumSize / 2,
      0.1,
      60
    );

    // Initial Isometric perspective
    camera.position.set(5.4, 5.1, 7.0);
    camera.lookAt(0, -0.05, 0);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(SCENE_COLORS.stageBg);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // High-contrast drafting stage illumination
    const ambient = new THREE.AmbientLight(0xfffefb, 1.25);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.8);
    keyLight.position.set(5, 9, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 30;
    keyLight.shadow.bias = -0.0004;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(SCENE_COLORS.plumGlow, 0.65);
    rimLight.position.set(-5, 4, -4);
    scene.add(rimLight);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Botanical Pine cutting mat floor
    const floorGeom = new THREE.PlaneGeometry(20, 14);
    const floorMat = new THREE.MeshStandardMaterial({
      color: SCENE_COLORS.stageBg,
      roughness: 0.94,
      metalness: 0.04,
    });
    const floor = new THREE.Mesh(floorGeom, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.44;
    floor.receiveShadow = true;
    stageGroup.add(floor);

    const gridHelper = new THREE.GridHelper(16, 20, SCENE_COLORS.gridCenter, SCENE_COLORS.gridLine);
    gridHelper.position.y = -0.43;
    stageGroup.add(gridHelper);

    const geometriesToDispose: THREE.BufferGeometry[] = [floorGeom];
    const materialsToDispose: THREE.Material[] = [floorMat];
    const activeTextures: THREE.CanvasTexture[] = [];

    const slabPositions = [
      new THREE.Vector3(-2.55, 0, -0.32),
      new THREE.Vector3(-0.85, 0.14, 0.14),
      new THREE.Vector3(0.85, 0.28, -0.14),
      new THREE.Vector3(2.55, 0.18, 0.32),
    ];

    const slabMeshes: THREE.Mesh[] = [];
    const topPlates: THREE.Mesh[] = [];
    const baseMaterials: THREE.MeshStandardMaterial[] = [];

    const slabGeom = new THREE.BoxGeometry(1.24, 0.22, 1.44);
    const topPlateGeom = new THREE.PlaneGeometry(1.2, 1.4);
    const pedestalGeom = new THREE.BoxGeometry(1.36, 0.08, 1.56);
    const edgeGeom = new THREE.EdgesGeometry(slabGeom);
    const edgeMat = new THREE.LineBasicMaterial({
      color: SCENE_COLORS.wireframeEdge,
      transparent: true,
      opacity: 0.35,
    });

    geometriesToDispose.push(slabGeom, topPlateGeom, pedestalGeom, edgeGeom);
    materialsToDispose.push(edgeMat);

    slabPositions.forEach((pos, idx) => {
      // Tiered architectural pedestal base
      const pedMat = new THREE.MeshStandardMaterial({
        color: SCENE_COLORS.pedestalBase,
        roughness: 0.85,
        metalness: 0.05,
      });
      materialsToDispose.push(pedMat);
      const pedestal = new THREE.Mesh(pedestalGeom, pedMat);
      pedestal.position.set(pos.x, pos.y - 0.15, pos.z);
      pedestal.receiveShadow = true;
      stageGroup.add(pedestal);

      const mat = new THREE.MeshStandardMaterial({
        color: idx === 2 ? SCENE_COLORS.slabGateBody : SCENE_COLORS.slabBody,
        roughness: 0.70,
        metalness: 0.04,
      });
      baseMaterials.push(mat);
      materialsToDispose.push(mat);

      const slab = new THREE.Mesh(slabGeom, mat);
      slab.position.copy(pos);
      slab.castShadow = true;
      slab.receiveShadow = true;
      slab.userData = { stageIndex: idx, baseY: pos.y };
      stageGroup.add(slab);
      slabMeshes.push(slab);

      const wireframe = new THREE.LineSegments(edgeGeom, edgeMat);
      slab.add(wireframe);

      const topMat = new THREE.MeshStandardMaterial({
        roughness: 0.52,
        metalness: 0.02,
      });
      materialsToDispose.push(topMat);

      const topPlate = new THREE.Mesh(topPlateGeom, topMat);
      topPlate.rotation.x = -Math.PI / 2;
      topPlate.position.y = 0.112;
      topPlate.userData = { stageIndex: idx };
      slab.add(topPlate);
      topPlates.push(topPlate);
    });

    const rebuildSlabTextures = () => {
      const sc = scenarioRef.current;
      const sel = selectedStageRef.current;
      const app = approvedRef.current;

      while (activeTextures.length > 0) {
        activeTextures.pop()?.dispose();
      }

      sc.stages.forEach((st, idx) => {
        const isSel = idx === sel;
        const isDone = idx === 3 && app;
        const statusLabel =
          idx === 2
            ? app
              ? 'Approved'
              : 'Gated'
            : idx === 3
            ? app
              ? 'Dispatched'
              : 'Waiting'
            : 'Validated';

        const accent =
          isDone
            ? '#2A7258'
            : idx === 2
            ? '#6A4C75'
            : isSel
            ? '#6A4C75'
            : '#1A4738';

        const tex = drawSlabTexture(
          st.code,
          st.name.split(' ')[0],
          st.shortLabel,
          statusLabel,
          accent,
          isSel,
          isDone
        );
        activeTextures.push(tex);

        const topMat = topPlates[idx].material as THREE.MeshStandardMaterial;
        topMat.map = tex;
        topMat.needsUpdate = true;
      });
    };

    refreshTexturesRef.current = rebuildSlabTextures;
    rebuildSlabTextures();

    // Physical Firewall Barrier Gate on Slab 03 (Muted Mulberry Plum)
    const gatePostGeom = new THREE.BoxGeometry(0.09, 0.58, 0.09);
    const gateArmGeom = new THREE.BoxGeometry(0.12, 0.10, 1.28);
    const gatePulseRingGeom = new THREE.RingGeometry(0.25, 0.32, 24);
    const gateMat = new THREE.MeshStandardMaterial({
      color: SCENE_COLORS.plumAccent,
      roughness: 0.38,
      metalness: 0.12,
      emissive: new THREE.Color(SCENE_COLORS.plumAccent),
      emissiveIntensity: 0.20,
    });
    const pulseRingMat = new THREE.MeshBasicMaterial({
      color: SCENE_COLORS.plumGlow,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
    });
    geometriesToDispose.push(gatePostGeom, gateArmGeom, gatePulseRingGeom);
    materialsToDispose.push(gateMat, pulseRingMat);

    const gatePivot = new THREE.Group();
    gatePivot.position.set(slabPositions[2].x - 0.56, slabPositions[2].y + 0.14, slabPositions[2].z - 0.64);
    stageGroup.add(gatePivot);

    const gatePost = new THREE.Mesh(gatePostGeom, gateMat);
    gatePost.position.set(0, 0.25, 0);
    gatePost.castShadow = true;
    gatePivot.add(gatePost);

    const gateArmGroup = new THREE.Group();
    gateArmGroup.position.set(0, 0.46, 0);
    gatePivot.add(gateArmGroup);

    const gateArm = new THREE.Mesh(gateArmGeom, gateMat);
    gateArm.position.set(0, 0, 0.64);
    gateArm.castShadow = true;
    gateArmGroup.add(gateArm);

    // Luminous Approval Pulse Ring mounted flush on Slab 03 surface
    const pulseRingMesh = new THREE.Mesh(gatePulseRingGeom, pulseRingMat);
    pulseRingMesh.rotation.x = -Math.PI / 2;
    pulseRingMesh.position.set(slabPositions[2].x, slabPositions[2].y + 0.115, slabPositions[2].z);
    stageGroup.add(pulseRingMesh);

    // Pipeline data spline & Mulberry Plum execution block
    const trackPoints = slabPositions.map((p) => new THREE.Vector3(p.x, p.y + 0.15, p.z));
    const curve = new THREE.CatmullRomCurve3(trackPoints, false, 'centripetal', 0.25);
    const tubeGeom = new THREE.TubeGeometry(curve, 64, 0.038, 8, false);
    const tubeMat = new THREE.MeshStandardMaterial({
      color: SCENE_COLORS.plumGlow,
      roughness: 0.42,
      metalness: 0.12,
      emissive: new THREE.Color(SCENE_COLORS.plumAccent),
      emissiveIntensity: 0.24,
    });
    geometriesToDispose.push(tubeGeom);
    materialsToDispose.push(tubeMat);

    const connectorTube = new THREE.Mesh(tubeGeom, tubeMat);
    stageGroup.add(connectorTube);

    const packetGeom = new THREE.BoxGeometry(0.22, 0.22, 0.22);
    const packetMat = new THREE.MeshStandardMaterial({
      color: SCENE_COLORS.plumAccent,
      roughness: 0.30,
      metalness: 0.15,
      emissive: new THREE.Color(SCENE_COLORS.plumAccent),
      emissiveIntensity: 0.32,
    });
    geometriesToDispose.push(packetGeom);
    materialsToDispose.push(packetMat);

    const packetMesh = new THREE.Mesh(packetGeom, packetMat);
    packetMesh.castShadow = true;
    stageGroup.add(packetMesh);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let targetRotX = 0;
    let targetRotY = 0;
    let packetProgress = 0.0;
    let cycleClock = 0;
    let animId = 0;
    let isVisible = true;
    let needsRender = true;
    let mountStart = performance.now();

    restartCycleRef.current = () => {
      cycleClock = 0;
      packetProgress = 0;
      mountStart = performance.now();
      needsRender = true;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.set(nx, ny);

      if (!reducedMotion) {
        targetRotY = THREE.MathUtils.clamp(nx * 0.045, -0.05, 0.05);
        targetRotX = THREE.MathUtils.clamp(-ny * 0.03, -0.035, 0.035);
      }

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects([...slabMeshes, ...topPlates], false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'default';
    };

    const handleClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects([...slabMeshes, ...topPlates], false);
      if (hits.length > 0) {
        const hitStage = hits[0].object.userData.stageIndex;
        if (typeof hitStage === 'number') {
          setSelectedStage(hitStage);
          needsRender = true;
        }
      }
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 380;
      const newAspect = w / h;
      camera.left = (-frustumSize * newAspect) / 2;
      camera.right = (frustumSize * newAspect) / 2;
      camera.top = frustumSize / 2;
      camera.bottom = -frustumSize / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      needsRender = true;
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('click', handleClick);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    window.addEventListener('resize', handleResize);

    let lastTime = performance.now();
    let currentLookAtX = 0;
    let currentLookAtY = -0.05;
    let currentLookAtZ = 0;

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const delta = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const currentSelected = selectedStageRef.current;
      const isApproved = approvedRef.current;
      const activePreset = cameraPresetRef.current;

      // Camera preset coordinates lerp
      let targetCamX = 5.4;
      let targetCamY = 5.1;
      let targetCamZ = 7.0;
      let targetLookAtX = slabPositions[currentSelected].x * 0.14;
      let targetLookAtY = -0.05;
      let targetLookAtZ = 0;

      if (activePreset === 'overview') {
        targetCamX = 0.1;
        targetCamY = 8.5;
        targetCamZ = 4.2;
        targetLookAtX = 0;
        targetLookAtY = 0;
        targetLookAtZ = 0;
      } else if (activePreset === 'gate') {
        targetCamX = 2.4;
        targetCamY = 3.6;
        targetCamZ = 5.0;
        targetLookAtX = slabPositions[2].x;
        targetLookAtY = slabPositions[2].y;
        targetLookAtZ = slabPositions[2].z;
      }

      const camLerp = reducedMotion ? 1 : 0.09;
      camera.position.x += (targetCamX - camera.position.x) * camLerp;
      camera.position.y += (targetCamY - camera.position.y) * camLerp;
      camera.position.z += (targetCamZ - camera.position.z) * camLerp;

      currentLookAtX += (targetLookAtX - currentLookAtX) * camLerp;
      currentLookAtY += (targetLookAtY - currentLookAtY) * camLerp;
      currentLookAtZ += (targetLookAtZ - currentLookAtZ) * camLerp;
      camera.lookAt(currentLookAtX, currentLookAtY, currentLookAtZ);

      // Smooth 3D entrance drop & active node lift
      const loadElapsed = Math.min(1, (now - mountStart) / 720);
      const loadEase = 1 - Math.pow(1 - loadElapsed, 3);

      slabMeshes.forEach((slab, idx) => {
        const isSel = idx === currentSelected;
        const dropOffset = reducedMotion ? 0 : (1 - loadEase) * (0.42 + idx * 0.1);
        const targetY = slab.userData.baseY + (isSel ? 0.12 : 0) + dropOffset;
        slab.position.y += (targetY - slab.position.y) * (reducedMotion ? 1 : 0.16);

        const slabMat = baseMaterials[idx];
        if (idx === 3 && isApproved) {
          slabMat.color.setHex(SCENE_COLORS.slabDoneBody);
        } else if (idx === 2) {
          slabMat.color.setHex(SCENE_COLORS.slabGateBody);
        } else {
          slabMat.color.setHex(SCENE_COLORS.slabBody);
        }
      });

      // Lift Mulberry Checkpoint Barrier Arm smoothly when authorized
      const targetGateRot = isApproved ? -Math.PI / 2.1 : 0;
      gateArmGroup.rotation.x += (targetGateRot - gateArmGroup.rotation.x) * (reducedMotion ? 1 : 0.15);
      gateMat.color.setHex(isApproved ? SCENE_COLORS.jadeVerified : SCENE_COLORS.plumAccent);
      gateMat.emissive.setHex(isApproved ? SCENE_COLORS.jadeVerified : SCENE_COLORS.plumAccent);

      // Luminous pulse ring breathing modulation
      const pulseScale = isApproved ? 1.0 : 1.0 + Math.sin(now * 0.003) * 0.08;
      pulseRingMesh.scale.set(pulseScale, pulseScale, 1);
      pulseRingMat.color.setHex(isApproved ? SCENE_COLORS.jadeVerified : SCENE_COLORS.plumGlow);
      pulseRingMat.opacity = isApproved ? 0.35 : 0.55 + Math.sin(now * 0.003) * 0.15;

      // Data pipeline execution block patrol -> holds at Gate 03 until approved -> commits to 04
      if (reducedMotion) {
        packetProgress = isApproved ? 1.0 : 0.61;
      } else if (isApproved) {
        packetProgress = Math.min(1.0, packetProgress + delta * 0.55);
      } else {
        cycleClock += delta;
        const travelDur = 2.0;
        const holdDur = 1.25;
        const cyclePhase = cycleClock % (travelDur + holdDur);
        packetProgress = cyclePhase <= travelDur ? (cyclePhase / travelDur) * 0.61 : 0.61;
      }

      const pt = curve.getPointAt(THREE.MathUtils.clamp(packetProgress, 0, 1));
      packetMesh.position.set(pt.x, pt.y + 0.13, pt.z);
      const doneState = isApproved && packetProgress >= 0.95;
      packetMat.color.setHex(doneState ? SCENE_COLORS.jadeVerified : SCENE_COLORS.plumAccent);
      packetMat.emissive.setHex(doneState ? SCENE_COLORS.jadeVerified : SCENE_COLORS.plumAccent);

      stageGroup.rotation.x += (targetRotX - stageGroup.rotation.x) * 0.1;
      stageGroup.rotation.y += (targetRotY - stageGroup.rotation.y) * 0.1;

      if (needsRender || !reducedMotion) {
        renderer.render(scene, camera);
        needsRender = false;
      }
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('click', handleClick);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      while (activeTextures.length > 0) {
        activeTextures.pop()?.dispose();
      }
      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const currentStage = scenario.stages[selectedStage] || scenario.stages[0];

  const handleToggleFirewall = () => {
    setFirewallApproved((prev) => {
      const next = !prev;
      setSelectedStage(next ? 3 : 2);
      return next;
    });
  };

  return (
    <div className="paper-surface p-3 space-y-3 overflow-hidden">
      {/* Architectural Studio Stage Container */}
      <div className="rounded-[10px] overflow-hidden border border-border bg-[#16382C]">
        {/* Stage Header Bar with breadcrumb and status */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-white/10 text-xs font-mono">
          <div className="flex items-center gap-2 text-[#E6F1EC]">
            <span
              className={`inline-block w-2 h-2 rounded-full ${
                firewallApproved ? 'bg-[#2A7258]' : 'bg-[#6A4C75]'
              }`}
            />
            <span className="text-[#FCFDFA] font-medium truncate">{scenario.breadcrumb}</span>
          </div>

          <div className="flex items-center gap-3 tabular-nums text-[#A3C4B6]">
            <span>1.8s avg</span>
            <span aria-hidden="true" className="opacity-40">|</span>
            <span className={firewallApproved ? 'text-[#2A7258] font-medium' : 'text-[#9D7AA8] font-medium'}>
              {firewallApproved ? 'Gate approved' : 'Firewall holding'}
            </span>
          </div>
        </div>

        {/* Interactive 3D Canvas Viewport */}
        <div className="relative h-[300px] sm:h-[340px] w-full touch-pan-y">
          {webglReady ? (
            <div
              ref={mountRef}
              className="w-full h-full"
              role="img"
              aria-label="Interactive 3D architectural workflow pipeline on deep pine drafting mat showing Inbound trigger, Agent, Approval Firewall Gate, and External dispatch"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl">
                {scenario.stages.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedStage(st.id)}
                    className={`p-3 rounded-[8px] border text-left transition-colors ${
                      selectedStage === st.id
                        ? 'bg-[#FCFDFA] border-primary text-ink'
                        : 'bg-[#1D4536] border-white/10 text-[#FCFDFA]'
                    }`}
                  >
                    <div className="text-[11px] font-mono opacity-75 mb-1">{st.code}</div>
                    <div className="text-xs font-medium">{st.name}</div>
                    <div className="text-[11px] opacity-75 mt-1">
                      {idx === 2 && !firewallApproved ? 'Held' : st.latency}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Interactive Camera Perspective Controls (Top-Left inside 3D stage) */}
          <div className="absolute top-3 left-3 flex items-center gap-1 p-1 rounded-[8px] bg-[#1D4536]/90 border border-white/10 backdrop-blur-xs select-none">
            <span className="text-[10px] font-mono text-[#A3C4B6] px-1.5 hidden sm:inline flex items-center gap-1">
              <Eye className="w-3 h-3 text-[#A3C4B6]" strokeWidth={1.5} />
              view:
            </span>
            {(['isometric', 'overview', 'gate'] as CameraPreset[]).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setCameraPreset(preset)}
                className={`px-2 py-0.5 rounded-[5px] text-[11px] font-mono capitalize transition-colors min-h-[26px] ${
                  cameraPreset === preset
                    ? 'bg-[#6A4C75] text-[#FCFDFA] font-medium shadow-xs'
                    : 'text-[#A3C4B6] hover:text-[#FCFDFA]'
                }`}
                aria-label={`Switch camera view to ${preset}`}
              >
                {preset === 'gate' ? 'Gate focus' : preset}
              </button>
            ))}
          </div>

          {/* Scenario Selector (Top-Right inside 3D stage) */}
          {onScenarioChange && (
            <div className="hidden sm:flex items-center gap-1 absolute top-3 right-3 p-1 rounded-[8px] bg-[#1D4536]/90 border border-white/10 backdrop-blur-xs select-none">
              {(Object.values(COCKPIT_SCENARIOS) as ScenarioSpec[]).map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => onScenarioChange(sc.id)}
                  className={`px-2.5 py-1 rounded-[5px] text-[11px] font-mono transition-colors min-h-[28px] ${
                    scenarioId === sc.id
                      ? 'bg-primary text-[#FCFDFA] font-medium'
                      : 'text-[#A3C4B6] hover:text-[#FCFDFA]'
                  }`}
                >
                  {sc.id}
                </button>
              ))}
            </div>
          )}

          {/* Quiet bottom hint */}
          <div className="pointer-events-none absolute bottom-3 left-4 text-[11px] font-mono text-[#A3C4B6] select-none">
            Click slab to inspect / Drag to tilt perspective
          </div>
        </div>
      </div>

      {/* DOM Inspector Strip below 3D stage */}
      <div className="space-y-2.5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {scenario.stages.map((stage) => {
            const isSelected = selectedStage === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedStage(stage.id)}
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-[8px] border text-left transition-colors min-h-[44px] ${
                  isSelected
                    ? 'bg-surface-panel border-primary/60 text-ink'
                    : 'bg-surface-white border-border text-ink-muted hover:border-border-strong hover:text-ink'
                }`}
              >
                <span className="text-xs font-medium truncate">{stage.name}</span>
                <span className="text-[11px] font-mono tabular-nums text-ink-light shrink-0">
                  {stage.code}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-[10px] bg-surface-panel border border-border">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2 text-xs text-ink-muted">
              <Terminal className="w-3.5 h-3.5 text-ink-light shrink-0" strokeWidth={1.5} />
              <span className="font-medium text-ink">{currentStage.system}</span>
              <span aria-hidden="true" className="text-border-strong opacity-40">|</span>
              <span className="font-mono text-[11px] tabular-nums">{currentStage.latency}</span>
            </div>
            <pre className="font-mono text-[11px] sm:text-xs text-ink-muted overflow-x-auto no-scrollbar">
              {currentStage.payload}
            </pre>
          </div>

          <div className="shrink-0">
            <Button
              type="button"
              onClick={handleToggleFirewall}
              variant={firewallApproved ? 'outline' : 'primary'}
              size="md"
              className="w-full sm:w-auto min-h-[44px]"
            >
              {firewallApproved ? (
                <>
                  <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
                  <span>Reset gate</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" strokeWidth={1.5} />
                  <span>Approve dispatch</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </>
              )}
            </Button>
          </div>
        </div>

        {firewallApproved && (
          <div className="flex items-center gap-2 text-xs text-sage-dark font-medium px-1">
            <Check className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            <span>{scenario.approvalSummary}</span>
          </div>
        )}
      </div>
    </div>
  );
}
