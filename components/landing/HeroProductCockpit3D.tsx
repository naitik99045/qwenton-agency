'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ShieldCheck, Check, RotateCcw, Terminal, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export type CockpitScenarioId = 'refund' | 'proposal' | 'migration';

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

// Deep Slate Drafting Stage contrasted against clean White 3D Slabs & Cobalt traces (zero #000000)
const SCENE_COLORS = {
  stageBg: 0x1d2333,
  gridLine: 0x2a334a,
  gridCenter: 0x35405c,
  slabBody: 0xe6eaf4,
  slabGateBody: 0xd9e3ff,
  slabDoneBody: 0xdcf0e7,
  inkSlate: 0x22283a,
  cobalt: 0x3b6bff,
  sage: 0x24825c,
  wireframeEdge: 0x8d97b2,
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
    // Card background surface
    ctx.fillStyle = isApprovedDone ? '#F0F9F4' : isSelected ? '#FFFFFF' : '#F8FAFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Top structural accent stripe
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, canvas.width, 32);

    // Inner hairline frame
    ctx.strokeStyle = isSelected ? '#3B6BFF' : '#D5DCEB';
    ctx.lineWidth = isSelected ? 10 : 4;
    ctx.strokeRect(5, 32, canvas.width - 10, canvas.height - 37);

    // Step code badge box
    ctx.fillStyle = '#EEF1F7';
    ctx.beginPath();
    ctx.roundRect(40, 72, 92, 48, 12);
    ctx.fill();

    ctx.fillStyle = '#22283A';
    ctx.font = '600 28px monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText(code, 64, 96);

    // Active status dot + pill top right
    ctx.fillStyle = isApprovedDone ? '#EAF4EF' : accentHex === '#3B6BFF' ? '#EEF2FF' : '#EEF1F7';
    ctx.beginPath();
    ctx.roundRect(240, 72, 232, 48, 12);
    ctx.fill();

    ctx.fillStyle = isApprovedDone ? '#1B523A' : accentHex === '#3B6BFF' ? '#1E44D6' : '#4E566E';
    ctx.font = '600 22px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(statusText, 452, 97);
    ctx.textAlign = 'left';

    // Card Title
    ctx.fillStyle = '#22283A';
    ctx.font = '600 38px sans-serif';
    ctx.fillText(title, 40, 210);

    // Subtitle
    ctx.fillStyle = '#4E566E';
    ctx.font = '500 28px monospace';
    ctx.fillText(subtitle, 40, 275);

    // Divider line
    ctx.fillStyle = '#E2E7F2';
    ctx.fillRect(40, 345, canvas.width - 80, 3);

    // Simulated data schema lines on card face
    ctx.fillStyle = '#6B738C';
    ctx.font = '500 22px monospace';
    ctx.fillText('schema: verified', 40, 408);

    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.roundRect(40, 460, 180, 18, 9);
    ctx.fill();

    ctx.fillStyle = '#DDE3F0';
    ctx.beginPath();
    ctx.roundRect(40, 496, 360, 14, 7);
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
  const [webglReady, setWebglReady] = useState<boolean>(true);

  const scenario = COCKPIT_SCENARIOS[scenarioId] || COCKPIT_SCENARIOS.proposal;

  const selectedStageRef = useRef<number>(selectedStage);
  const approvedRef = useRef<boolean>(firewallApproved);
  const scenarioRef = useRef<ScenarioSpec>(scenario);
  selectedStageRef.current = selectedStage;
  approvedRef.current = firewallApproved;
  scenarioRef.current = scenario;

  // Texture update callback ref triggered cleanly when scenario/selection/approval changes
  const refreshTexturesRef = useRef<(() => void) | null>(null);
  const restartCycleRef = useRef<(() => void) | null>(null);

  // Reset approval & rerun 3D packet cleanly when scenario switches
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

    const frustumSize = 5.3;
    const aspect = width / height;
    const camera = new THREE.OrthographicCamera(
      (-frustumSize * aspect) / 2,
      (frustumSize * aspect) / 2,
      frustumSize / 2,
      -frustumSize / 2,
      0.1,
      50
    );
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

    // High-contrast studio lighting rig for Deep Slate stage
    const ambient = new THREE.AmbientLight(0xf7f8fc, 1.15);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.65);
    keyLight.position.set(4.5, 9, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 25;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7c9eff, 0.75);
    rimLight.position.set(-5, 4, -4);
    scene.add(rimLight);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const floorGeom = new THREE.PlaneGeometry(18, 12);
    const floorMat = new THREE.MeshStandardMaterial({
      color: SCENE_COLORS.stageBg,
      roughness: 0.92,
      metalness: 0.05,
    });
    const floor = new THREE.Mesh(floorGeom, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.42;
    floor.receiveShadow = true;
    stageGroup.add(floor);

    const gridHelper = new THREE.GridHelper(14, 18, SCENE_COLORS.gridCenter, SCENE_COLORS.gridLine);
    gridHelper.position.y = -0.41;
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
    const edgeGeom = new THREE.EdgesGeometry(slabGeom);
    const edgeMat = new THREE.LineBasicMaterial({
      color: SCENE_COLORS.wireframeEdge,
      transparent: true,
      opacity: 0.45,
    });

    geometriesToDispose.push(slabGeom, topPlateGeom, edgeGeom);
    materialsToDispose.push(edgeMat);

    slabPositions.forEach((pos, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: idx === 2 ? SCENE_COLORS.slabGateBody : SCENE_COLORS.slabBody,
        roughness: 0.65,
        metalness: 0.06,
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

      // Top readable CanvasTexture face mounted cleanly above slab
      const topMat = new THREE.MeshStandardMaterial({
        roughness: 0.55,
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

    // Rebuild slab CanvasTextures cleanly on state change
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
              : 'Held'
            : idx === 3
            ? app
              ? 'Dispatched'
              : 'Waiting'
            : 'Ready';

        const accent =
          isDone
            ? '#1B523A'
            : idx === 2
            ? '#3B6BFF'
            : isSel
            ? '#3B6BFF'
            : '#22283A';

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

    // Firewall Physical Barrier Arm on Slab 03
    const gatePostGeom = new THREE.BoxGeometry(0.08, 0.56, 0.08);
    const gateArmGeom = new THREE.BoxGeometry(0.11, 0.09, 1.24);
    const gateMat = new THREE.MeshStandardMaterial({
      color: SCENE_COLORS.cobalt,
      roughness: 0.35,
      metalness: 0.15,
      emissive: new THREE.Color(SCENE_COLORS.cobalt),
      emissiveIntensity: 0.18,
    });
    geometriesToDispose.push(gatePostGeom, gateArmGeom);
    materialsToDispose.push(gateMat);

    const gatePivot = new THREE.Group();
    gatePivot.position.set(slabPositions[2].x - 0.56, slabPositions[2].y + 0.14, slabPositions[2].z - 0.62);
    stageGroup.add(gatePivot);

    const gatePost = new THREE.Mesh(gatePostGeom, gateMat);
    gatePost.position.set(0, 0.24, 0);
    gatePost.castShadow = true;
    gatePivot.add(gatePost);

    const gateArmGroup = new THREE.Group();
    gateArmGroup.position.set(0, 0.45, 0);
    gatePivot.add(gateArmGroup);

    const gateArm = new THREE.Mesh(gateArmGeom, gateMat);
    gateArm.position.set(0, 0, 0.62);
    gateArm.castShadow = true;
    gateArmGroup.add(gateArm);

    // Connector pipeline spline & glowing Cobalt execution block
    const trackPoints = slabPositions.map((p) => new THREE.Vector3(p.x, p.y + 0.15, p.z));
    const curve = new THREE.CatmullRomCurve3(trackPoints, false, 'centripetal', 0.25);
    const tubeGeom = new THREE.TubeGeometry(curve, 64, 0.036, 8, false);
    const tubeMat = new THREE.MeshStandardMaterial({
      color: SCENE_COLORS.cobalt,
      roughness: 0.38,
      metalness: 0.15,
      emissive: new THREE.Color(SCENE_COLORS.cobalt),
      emissiveIntensity: 0.22,
    });
    geometriesToDispose.push(tubeGeom);
    materialsToDispose.push(tubeMat);

    const connectorTube = new THREE.Mesh(tubeGeom, tubeMat);
    stageGroup.add(connectorTube);

    const packetGeom = new THREE.BoxGeometry(0.22, 0.22, 0.22);
    const packetMat = new THREE.MeshStandardMaterial({
      color: SCENE_COLORS.cobalt,
      roughness: 0.25,
      metalness: 0.2,
      emissive: new THREE.Color(SCENE_COLORS.cobalt),
      emissiveIntensity: 0.35,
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
    let targetLookX = 0;
    let currentLookX = 0;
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

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const delta = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const currentSelected = selectedStageRef.current;
      const isApproved = approvedRef.current;

      // Focus shift cleanly toward selected slab
      targetLookX = slabPositions[currentSelected].x * 0.14;
      currentLookX += (targetLookX - currentLookX) * (reducedMotion ? 1 : 0.1);
      camera.lookAt(currentLookX, -0.05, 0);

      // Smooth 3D entrance drop & active lift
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

      // Lift Cobalt Checkpoint Gate smoothly when approved
      const targetGateRot = isApproved ? -Math.PI / 2.1 : 0;
      gateArmGroup.rotation.x += (targetGateRot - gateArmGroup.rotation.x) * (reducedMotion ? 1 : 0.15);
      gateMat.color.setHex(isApproved ? SCENE_COLORS.sage : SCENE_COLORS.cobalt);
      gateMat.emissive.setHex(isApproved ? SCENE_COLORS.sage : SCENE_COLORS.cobalt);

      // Continuous data flow patrol -> pauses at Gate 03 until approved -> commits to 04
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
      packetMat.color.setHex(doneState ? SCENE_COLORS.sage : SCENE_COLORS.cobalt);
      packetMat.emissive.setHex(doneState ? SCENE_COLORS.sage : SCENE_COLORS.cobalt);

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
      {/* Inner Studio Chrome Frame (concentric radius 16 - 6 = 10px) */}
      <div className="rounded-[10px] overflow-hidden border border-border bg-[#1D2333]">
        {/* Dark Slate Stage Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-white/10 text-xs font-mono">
          <div className="flex items-center gap-2 text-[#C8D0E4]">
            <span className={`inline-block w-2 h-2 rounded-full ${firewallApproved ? 'bg-sage' : 'bg-cobalt'}`} />
            <span className="text-white font-medium truncate">{scenario.breadcrumb}</span>
          </div>

          <div className="flex items-center gap-3 tabular-nums text-[#9EA9C4]">
            <span>1.8s avg</span>
            <span aria-hidden="true">|</span>
            <span className={firewallApproved ? 'text-[#6FE3B1] font-medium' : 'text-[#89A8FF] font-medium'}>
              {firewallApproved ? 'Gate approved' : 'Firewall holding'}
            </span>
          </div>
        </div>

        {/* Interactive Isometric 3D Canvas Viewport */}
        <div className="relative h-[300px] sm:h-[340px] w-full touch-pan-y">
          {webglReady ? (
            <div
              ref={mountRef}
              className="w-full h-full"
              role="img"
              aria-label="Interactive 3D architectural workflow pipeline on drafting slate showing Inbound trigger, Agent, Approval Firewall Gate, and External dispatch"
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
                        ? 'bg-white border-cobalt text-ink'
                        : 'bg-[#252C40] border-white/10 text-white'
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

          {/* Subtle bottom-left hint */}
          <div className="pointer-events-none absolute bottom-3 left-4 text-[11px] font-mono text-[#9EA9C4]">
            Click any 3D module to inspect · Drag pointer to tilt
          </div>

          {/* Quick Scenario Pill Switcher Top-Right inside Stage */}
          {onScenarioChange && (
            <div className="hidden sm:flex items-center gap-1 absolute top-3 right-3 p-1 rounded-[8px] bg-[#252C40]/90 border border-white/10">
              {(Object.values(COCKPIT_SCENARIOS) as ScenarioSpec[]).map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => onScenarioChange(sc.id)}
                  className={`px-2.5 py-1 rounded-[5px] text-[11px] font-mono transition-colors ${
                    scenarioId === sc.id
                      ? 'bg-primary text-white font-medium'
                      : 'text-[#C8D0E4] hover:text-white'
                  }`}
                >
                  {sc.id}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Crisp DOM Inspector Strip below 3D stage */}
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
              <span aria-hidden="true" className="text-border-strong">|</span>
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
