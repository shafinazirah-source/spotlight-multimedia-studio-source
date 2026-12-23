import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  type AnimationConfig,
  type CharacterConfig,
  type LightingConfig,
  type PlaygroundActivityId,
  type ProductConfig,
  type RoomConfig,
  type SceneItem,
  type ThemeParkConfig,
  type WorldConfig,
} from './playgroundTypes';
import { createPlaygroundTextures, type PlaygroundTextureSet } from './proceduralTextures';
import {
  applyCharacterAnimation,
  buildCharacterRig,
  type ArticulatedCharacterRig,
} from './buildersCharacters';
import { buildProductModel, type BuiltProduct } from './buildersProducts';
import {
  buildLightingDiorama,
  buildParkItem,
  buildRoomItem,
  buildRoomShell,
  buildThemeParkGround,
  buildWorldIsland,
  buildWorldItem,
  type AnimatedItemHandle,
} from './buildersScenes';

export type CameraPreset = 'hero' | 'front' | 'side' | 'back' | 'top';

export interface PlaygroundViewportProps {
  activity: PlaygroundActivityId;
  character: CharacterConfig;
  animation: AnimationConfig;
  room: RoomConfig;
  product: ProductConfig;
  world: WorldConfig;
  lighting: LightingConfig;
  themepark: ThemeParkConfig;
  selectedItemId: string | null;
  onSelectItem: (id: string | null) => void;
  onMoveItem: (id: string, x: number, z: number) => void;
  cameraPresetNonce?: { preset: CameraPreset; seq: number } | null;
}

export interface PlaygroundViewportHandle {
  captureSnapshot: () => string | null;
}

const _dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const _hitPoint = new THREE.Vector3();
const _ndc = new THREE.Vector2();
const _camGoalPos = new THREE.Vector3();
const _camGoalTarget = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function getDefaultCameraFor(activity: PlaygroundActivityId): {
  pos: [number, number, number];
  target: [number, number, number];
} {
  switch (activity) {
    case 'character':
      return { pos: [0.4, 1.85, 4.3], target: [0, 1.15, 0] };
    case 'animation':
      return { pos: [0.9, 2.2, 5.2], target: [0, 1.1, 0] };
    case 'room':
      return { pos: [6.4, 5.4, 6.8], target: [0, 0.7, 0] };
    case 'product':
      return { pos: [2.8, 2.0, 3.6], target: [0, 1.0, 0] };
    case 'world':
      return { pos: [7.2, 5.8, 7.6], target: [0, 0.6, 0] };
    case 'lighting':
      return { pos: [3.2, 2.7, 5.9], target: [0, 1.2, 0] };
    case 'themepark':
      return { pos: [7.4, 5.6, 8.2], target: [0, 1.1, 0] };
  }
}

function disposeGroup(group: THREE.Object3D): void {
  group.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.geometry?.dispose();
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const m of mats) {
        if (m) m.dispose();
      }
    }
  });
}

function getBoundsForActivity(activity: PlaygroundActivityId): number {
  if (activity === 'room') return 2.9;
  if (activity === 'world') return 4.2;
  if (activity === 'themepark') return 4.6;
  return 4.0;
}

export const PlaygroundViewport = forwardRef<PlaygroundViewportHandle, PlaygroundViewportProps>(
  function PlaygroundViewport(props, ref) {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const propsRef = useRef(props);
    propsRef.current = props;

    const [webglLost, setWebglLost] = useState(false);

    // Imperative renderer refs
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const sceneRef = useRef<THREE.Scene | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const controlsRef = useRef<OrbitControls | null>(null);
    const contentRootRef = useRef<THREE.Group | null>(null);
    const texturesRef = useRef<PlaygroundTextureSet | null>(null);
    const isSoftwareGlRef = useRef(false);

    // Active lights refs
    const hemiRef = useRef<THREE.HemisphereLight | null>(null);
    const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
    const rimLightRef = useRef<THREE.DirectionalLight | null>(null);

    // Live animation handles
    const characterRigRef = useRef<ArticulatedCharacterRig | null>(null);
    const productRef = useRef<BuiltProduct | null>(null);
    const itemHandlesRef = useRef<Map<string, AnimatedItemHandle>>(new Map());
    const selectionRingRef = useRef<THREE.Mesh | null>(null);
    const lastActivityRef = useRef<PlaygroundActivityId | null>(null);
    const camTransitionActiveRef = useRef(false);
    const lastPresetSeqRef = useRef(0);
    const animClockRef = useRef(0);

    // Capture PNG snapshot safely (renders synchronously immediately before toDataURL)
    useImperativeHandle(ref, () => ({
      captureSnapshot: () => {
        const renderer = rendererRef.current;
        const scene = sceneRef.current;
        const camera = cameraRef.current;
        if (!renderer || !scene || !camera) return null;
        try {
          renderer.render(scene, camera);
          return renderer.domElement.toDataURL('image/png');
        } catch {
          return null;
        }
      },
    }));

    // Main WebGL initialization (runs ONCE on mount)
    useEffect(() => {
      const mount = mountRef.current;
      if (!mount) return;

      const isSoftwareGl = detectSoftwareGl();
      isSoftwareGlRef.current = isSoftwareGl;

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: false,
        });
      } catch {
        setWebglLost(true);
        return;
      }

      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.touchAction = 'none';
      mount.innerHTML = '';
      mount.appendChild(renderer.domElement);
      rendererRef.current = renderer;

      const onContextLost = (e: Event) => {
        e.preventDefault();
        setWebglLost(true);
      };
      const onContextRestored = () => {
        setWebglLost(false);
      };
      renderer.domElement.addEventListener('webglcontextlost', onContextLost);
      renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#F3EEFF');
      scene.fog = new THREE.FogExp2('#F3EEFF', 0.018);
      sceneRef.current = scene;

      // Procedural studio environment map (RoomEnvironment)
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      pmrem.dispose();

      // Textures
      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      const textures = createPlaygroundTextures(maxAniso);
      texturesRef.current = textures;

      // Camera & OrbitControls
      const w = mount.clientWidth || 800;
      const h = mount.clientHeight || 500;
      const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 120);
      camera.position.set(0.4, 1.85, 4.3);
      cameraRef.current = camera;

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = !isSoftwareGl;
      controls.dampingFactor = 0.07;
      controls.minDistance = 2.0;
      controls.maxDistance = 18;
      controls.maxPolarAngle = Math.PI / 2 - 0.04;
      controls.target.set(0, 1.15, 0);
      controls.update();
      controlsRef.current = controls;

      const cancelCamTransition = () => {
        camTransitionActiveRef.current = false;
      };
      controls.addEventListener('start', cancelCamTransition);

      // 3-Point Balanced Studio Lighting Rig
      const hemi = new THREE.HemisphereLight('#E0F2FE', '#E9D5FF', 1.1);
      scene.add(hemi);
      hemiRef.current = hemi;

      const keyLight = new THREE.DirectionalLight('#FFF7ED', 2.2);
      keyLight.position.set(5, 9, 6);
      keyLight.castShadow = !isSoftwareGl;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 28;
      keyLight.shadow.camera.left = -7;
      keyLight.shadow.camera.right = 7;
      keyLight.shadow.camera.top = 7;
      keyLight.shadow.camera.bottom = -7;
      keyLight.shadow.bias = -0.0006;
      keyLight.shadow.normalBias = 0.025;
      scene.add(keyLight);
      keyLightRef.current = keyLight;

      const rimLight = new THREE.DirectionalLight('#DDD6FE', 1.0);
      rimLight.position.set(-6, 5, -6);
      scene.add(rimLight);
      rimLightRef.current = rimLight;

      // Scene content group
      const contentRoot = new THREE.Group();
      scene.add(contentRoot);
      contentRootRef.current = contentRoot;

      // Selection ring for interactive drag activities (room, world, themepark)
      const ringGeo = new THREE.RingGeometry(0.68, 0.84, 36);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: '#7C3AED',
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      });
      const selectionRing = new THREE.Mesh(ringGeo, ringMat);
      selectionRing.position.y = 0.06;
      selectionRing.visible = false;
      scene.add(selectionRing);
      selectionRingRef.current = selectionRing;

      // Raycaster Mouse + Touch Drag Support
      const raycaster = new THREE.Raycaster();
      let draggingId: string | null = null;
      let dragOffsetX = 0;
      let dragOffsetZ = 0;
      let pointerDownX = 0;
      let pointerDownY = 0;
      let activePointerId: number | null = null;

      const getPointerNdc = (ev: PointerEvent) => {
        const rect = renderer.domElement.getBoundingClientRect();
        _ndc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        _ndc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      };

      const findDraggableItemId = (ev: PointerEvent): { id: string; obj: THREE.Object3D } | null => {
        const p = propsRef.current;
        if (p.activity !== 'room' && p.activity !== 'world' && p.activity !== 'themepark') {
          return null;
        }
        getPointerNdc(ev);
        raycaster.setFromCamera(_ndc, camera);
        const candidates = Array.from(itemHandlesRef.current.values()).map((h) => h.group);
        const hits = raycaster.intersectObjects(candidates, true);
        if (hits.length === 0) return null;
        let curr: THREE.Object3D | null = hits[0].object;
        while (curr) {
          if (typeof curr.userData?.itemId === 'string') {
            return { id: curr.userData.itemId, obj: curr };
          }
          curr = curr.parent;
        }
        return null;
      };

      const onPointerDown = (ev: PointerEvent) => {
        const p = propsRef.current;
        if (p.activity !== 'room' && p.activity !== 'world' && p.activity !== 'themepark') return;
        pointerDownX = ev.clientX;
        pointerDownY = ev.clientY;
        const hit = findDraggableItemId(ev);
        if (hit) {
          draggingId = hit.id;
          activePointerId = ev.pointerId;
          p.onSelectItem(hit.id);
          getPointerNdc(ev);
          raycaster.setFromCamera(_ndc, camera);
          if (raycaster.ray.intersectPlane(_dragPlane, _hitPoint)) {
            dragOffsetX = hit.obj.position.x - _hitPoint.x;
            dragOffsetZ = hit.obj.position.z - _hitPoint.z;
          } else {
            dragOffsetX = 0;
            dragOffsetZ = 0;
          }
          controls.enabled = false;
          renderer.domElement.style.cursor = 'grabbing';
          try {
            renderer.domElement.setPointerCapture(ev.pointerId);
          } catch {
            // ignore capture failure on older browsers
          }
        }
      };

      const onPointerMove = (ev: PointerEvent) => {
        if (!draggingId || ev.pointerId !== activePointerId) return;
        const p = propsRef.current;
        const handle = itemHandlesRef.current.get(draggingId);
        if (!handle) return;
        getPointerNdc(ev);
        raycaster.setFromCamera(_ndc, camera);
        if (raycaster.ray.intersectPlane(_dragPlane, _hitPoint)) {
          const bound = getBoundsForActivity(p.activity);
          const nx = THREE.MathUtils.clamp(_hitPoint.x + dragOffsetX, -bound, bound);
          const nz = THREE.MathUtils.clamp(_hitPoint.z + dragOffsetZ, -bound, bound);
          handle.group.position.x = nx;
          handle.group.position.z = nz;
          if (selectionRingRef.current) {
            selectionRingRef.current.position.set(nx, 0.06, nz);
          }
        }
      };

      const onPointerUp = (ev: PointerEvent) => {
        const p = propsRef.current;
        if (draggingId && ev.pointerId === activePointerId) {
          const handle = itemHandlesRef.current.get(draggingId);
          if (handle) {
            const nx = Math.round(handle.group.position.x * 20) / 20;
            const nz = Math.round(handle.group.position.z * 20) / 20;
            p.onMoveItem(draggingId, nx, nz);
          }
          draggingId = null;
          activePointerId = null;
          controls.enabled = true;
          renderer.domElement.style.cursor = 'grab';
          try {
            renderer.domElement.releasePointerCapture(ev.pointerId);
          } catch {
            // ignore
          }
          return;
        }
        // Deselect only on clean tap in empty space
        if (p.activity === 'room' || p.activity === 'world' || p.activity === 'themepark') {
          const moved = Math.hypot(ev.clientX - pointerDownX, ev.clientY - pointerDownY);
          if (moved < 6) {
            const hit = findDraggableItemId(ev);
            if (!hit) p.onSelectItem(null);
          }
        }
      };

      renderer.domElement.style.cursor = 'grab';
      renderer.domElement.addEventListener('pointerdown', onPointerDown);
      renderer.domElement.addEventListener('pointermove', onPointerMove);
      renderer.domElement.addEventListener('pointerup', onPointerUp);
      renderer.domElement.addEventListener('pointercancel', onPointerUp);

      // ResizeObserver for crisp container fit
      const ro = new ResizeObserver(() => {
        const cw = mount.clientWidth || 800;
        const ch = mount.clientHeight || 500;
        camera.aspect = cw / ch;
        camera.updateProjectionMatrix();
        renderer.setSize(cw, ch, false);
      });
      ro.observe(mount);
      renderer.setSize(w, h, false);

      // Animation Loop (paced via afterDraw on software WebGL to avoid starving main thread)
      let disposed = false;
      let frameId = 0;
      let prevTime = performance.now();

      const afterDraw = (cb: () => void) => {
        try {
          const gl = renderer.getContext() as WebGL2RenderingContext;
          const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl.flush();
          const poll = () => {
            if (disposed) {
              if (sync) gl.deleteSync(sync);
              return;
            }
            const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
            if (state === gl.UNSIGNALED) {
              frameId = window.setTimeout(poll, 6);
            } else {
              if (sync) gl.deleteSync(sync);
              frameId = window.setTimeout(cb, 80);
            }
          };
          frameId = window.setTimeout(poll, 6);
        } catch {
          frameId = window.setTimeout(cb, 90);
        }
      };

      const tick = () => {
        if (disposed) return;
        const now = performance.now();
        const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
        prevTime = now;

        const p = propsRef.current;

        // Advance animation timer cleanly
        if (p.activity === 'animation') {
          if (p.animation.playing) animClockRef.current += dt;
        } else {
          animClockRef.current += dt;
        }
        const t = animClockRef.current;

        // Character & Animation Stage motion
        if (characterRigRef.current) {
          if (p.activity === 'character') {
            applyCharacterAnimation(characterRigRef.current, 'idle', t, 1.0);
            if (p.animation.turntable) {
              characterRigRef.current.group.rotation.y += dt * 0.65;
            }
          } else if (p.activity === 'animation') {
            applyCharacterAnimation(
              characterRigRef.current,
              p.animation.action,
              t,
              p.animation.speed,
            );
            if (p.animation.turntable && p.animation.playing) {
              characterRigRef.current.group.rotation.y += dt * 0.7;
            }
          } else if (p.activity === 'lighting') {
            applyCharacterAnimation(characterRigRef.current, 'wave', t, 0.45);
          }
        }

        // Product turntable + live watch hands
        if (p.activity === 'product' && productRef.current) {
          if (p.product.autoRotate) {
            productRef.current.group.rotation.y += dt * 0.6;
          }
          productRef.current.update?.(t);
        }

        // World & Theme Park animated items
        if (p.activity === 'world') {
          for (const h of itemHandlesRef.current.values()) {
            h.update(t, 1.0, p.world.mood === 'night');
          }
        } else if (p.activity === 'themepark') {
          const isNight = p.themepark.mood === 'night';
          for (const h of itemHandlesRef.current.values()) {
            h.update(t, p.themepark.rideSpeed, isNight);
          }
          if (p.themepark.tourCamera) {
            const ang = t * 0.25;
            camera.position.x = Math.sin(ang) * 9.8;
            camera.position.z = Math.cos(ang) * 9.8;
            camera.position.y = 5.0 + Math.sin(ang * 2) * 0.6;
            controls.target.set(0, 1.1, 0);
          }
        }

        // Smooth camera preset damping
        if (camTransitionActiveRef.current) {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, _camGoalPos.x, 6, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, _camGoalPos.y, 6, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, _camGoalPos.z, 6, dt);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, _camGoalTarget.x, 6, dt);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, _camGoalTarget.y, 6, dt);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, _camGoalTarget.z, 6, dt);
          if (camera.position.distanceTo(_camGoalPos) < 0.04) {
            camTransitionActiveRef.current = false;
          }
        }

        controls.update();
        renderer.render(scene, camera);

        if (isSoftwareGl) afterDraw(tick);
        else frameId = requestAnimationFrame(tick);
      };

      frameId = requestAnimationFrame(tick);

      return () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
        ro.disconnect();
        controls.removeEventListener('start', cancelCamTransition);
        controls.dispose();
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer.domElement.removeEventListener('pointermove', onPointerMove);
        renderer.domElement.removeEventListener('pointerup', onPointerUp);
        renderer.domElement.removeEventListener('pointercancel', onPointerUp);
        renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
        if (contentRootRef.current) disposeGroup(contentRootRef.current);
        ringGeo.dispose();
        ringMat.dispose();
        envTex.dispose();
        textures.dispose();
        renderer.dispose();
        rendererRef.current = null;
        sceneRef.current = null;
        cameraRef.current = null;
        controlsRef.current = null;
      };
    }, []);

    // Rebuild scene cleanly whenever active activity or customization state changes
    useEffect(() => {
      const scene = sceneRef.current;
      const root = contentRootRef.current;
      const textures = texturesRef.current;
      const hemi = hemiRef.current;
      const keyLight = keyLightRef.current;
      const rimLight = rimLightRef.current;
      const renderer = rendererRef.current;
      const camera = cameraRef.current;
      const controls = controlsRef.current;

      if (!scene || !root || !textures || !hemi || !keyLight || !rimLight || !renderer || !camera || !controls) {
        return;
      }

      const isSoftwareGl = isSoftwareGlRef.current;

      // Clear previous content cleanly
      disposeGroup(root);
      root.clear();
      characterRigRef.current = null;
      productRef.current = null;
      itemHandlesRef.current.clear();

      // Default light reset
      renderer.shadowMap.enabled = !isSoftwareGl;
      keyLight.castShadow = !isSoftwareGl;
      keyLight.position.set(5, 9, 6);
      keyLight.color.set('#FFF7ED');
      keyLight.intensity = 2.2;
      hemi.color.set('#E0F2FE');
      hemi.groundColor.set('#E9D5FF');
      hemi.intensity = 1.15;
      rimLight.color.set('#DDD6FE');
      rimLight.intensity = 1.0;

      const setBg = (hex: string, fogDensity = 0.018) => {
        scene.background = new THREE.Color(hex);
        scene.fog = new THREE.FogExp2(hex, fogDensity);
      };

      const addContactFloorDisc = (color: string, radius = 3.2) => {
        const disc = new THREE.Mesh(
          new THREE.CylinderGeometry(radius, radius * 1.04, 0.14, 48),
          new THREE.MeshStandardMaterial({ color, roughness: 0.68, metalness: 0.06 }),
        );
        disc.position.y = -0.07;
        disc.receiveShadow = true;
        root.add(disc);
        const shadow = new THREE.Mesh(
          new THREE.PlaneGeometry(2.8, 2.8),
          new THREE.MeshBasicMaterial({
            map: textures.contactShadow,
            transparent: true,
            depthWrite: false,
            opacity: 0.52,
          }),
        );
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = 0.01;
        root.add(shadow);
      };

      if (props.activity === 'character') {
        setBg('#F3EEFF', 0.02);
        addContactFloorDisc('#E9D5FF', 2.4);
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(1.55, 0.04, 10, 48),
          new THREE.MeshStandardMaterial({
            color: props.character.accentColor,
            emissive: props.character.accentColor,
            emissiveIntensity: 0.45,
          }),
        );
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 0.02;
        root.add(ring);

        const rig = buildCharacterRig(props.character);
        rig.group.position.set(0, 0, 0);
        root.add(rig.group);
        characterRigRef.current = rig;
      } else if (props.activity === 'animation') {
        setBg('#FDF2F8', 0.018);
        addContactFloorDisc(props.animation.stageColor, 3.0);
        // Festive stage border ring
        const stageRing = new THREE.Mesh(
          new THREE.TorusGeometry(2.82, 0.08, 12, 60),
          new THREE.MeshStandardMaterial({
            color: '#DB2777',
            emissive: '#BE185D',
            emissiveIntensity: 0.3,
            roughness: 0.25,
          }),
        );
        stageRing.rotation.x = Math.PI / 2;
        stageRing.position.y = 0.04;
        root.add(stageRing);

        // Backdrop spotlight arcs
        const backArc = new THREE.Mesh(
          new THREE.TorusGeometry(2.9, 0.12, 12, 40, Math.PI),
          new THREE.MeshStandardMaterial({ color: '#FBCFE8', roughness: 0.5 }),
        );
        backArc.position.set(0, 0, -1.6);
        root.add(backArc);

        const rig = buildCharacterRig(props.character);
        root.add(rig.group);
        characterRigRef.current = rig;
      } else if (props.activity === 'room') {
        const mood = props.room.mood;
        if (mood === 'night') {
          setBg('#1E2440', 0.025);
          keyLight.color.set('#BFDBFE');
          keyLight.intensity = 0.65;
          hemi.color.set('#334155');
          hemi.groundColor.set('#1E1B4B');
          hemi.intensity = 0.5;
        } else if (mood === 'sunset') {
          setBg('#FCE7F3', 0.018);
          keyLight.color.set('#FDBA74');
          keyLight.intensity = 2.0;
          hemi.color.set('#FBCFE8');
          hemi.intensity = 0.85;
        } else {
          setBg('#EEF6FF', 0.014);
          keyLight.color.set('#FFF7ED');
          keyLight.intensity = 2.3;
          hemi.color.set('#E0F2FE');
          hemi.intensity = 1.2;
        }

        const shell = buildRoomShell(props.room.wallColor, props.room.floorFinish, mood, textures);
        root.add(shell);

        const mountItem = (item: SceneItem) => {
          const h = buildRoomItem(item.kind, item.color, mood);
          h.group.position.set(item.x, 0, item.z);
          h.group.rotation.y = item.rotY;
          h.group.scale.setScalar(item.scale);
          h.group.userData.itemId = item.id;
          root.add(h.group);
          itemHandlesRef.current.set(item.id, h);
        };
        props.room.items.forEach(mountItem);
      } else if (props.activity === 'product') {
        setBg('#F1F5F9', 0.015);
        keyLight.intensity = 2.5;
        rimLight.intensity = 1.45;
        addContactFloorDisc('#E2E8F0', 2.8);
        const plinth = new THREE.Mesh(
          new THREE.CylinderGeometry(1.75, 1.88, 0.14, 48),
          new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.25, metalness: 0.12 }),
        );
        plinth.position.y = 0.07;
        plinth.receiveShadow = true;
        root.add(plinth);

        const prod = buildProductModel(props.product, textures, isSoftwareGl);
        prod.group.position.y = 0.14;
        root.add(prod.group);
        productRef.current = prod;
      } else if (props.activity === 'world') {
        const mood = props.world.mood;
        if (mood === 'night') {
          setBg('#0F172A', 0.022);
          keyLight.color.set('#93C5FD');
          keyLight.intensity = 1.1;
          hemi.color.set('#1E3A8A');
          hemi.intensity = 0.55;
        } else if (mood === 'golden') {
          setBg('#FFEDD5', 0.02);
          keyLight.color.set('#FDBA74');
          keyLight.intensity = 2.6;
          hemi.color.set('#FDE68A');
          hemi.intensity = 0.95;
        } else if (mood === 'pastel') {
          setBg('#FCE7F3', 0.018);
          keyLight.color.set('#FFF1F2');
          keyLight.intensity = 2.1;
          hemi.color.set('#E9D5FF');
          hemi.intensity = 1.15;
        } else {
          setBg('#DCFCE7', 0.015);
          keyLight.color.set('#FFFBEB');
          keyLight.intensity = 2.4;
          hemi.color.set('#BAE6FD');
          hemi.intensity = 1.25;
        }

        root.add(buildWorldIsland(textures));
        props.world.items.forEach((item) => {
          const h = buildWorldItem(item.kind, item.color);
          h.group.position.set(item.x, 0, item.z);
          h.group.rotation.y = item.rotY;
          h.group.scale.setScalar(item.scale);
          h.group.userData.itemId = item.id;
          root.add(h.group);
          itemHandlesRef.current.set(item.id, h);
        });
      } else if (props.activity === 'lighting') {
        const L = props.lighting;
        const isDark = L.preset === 'neon' || L.preset === 'moonlight' || L.preset === 'dramatic';
        setBg(isDark ? '#111827' : L.skyColor, L.fogDensity);
        const az = THREE.MathUtils.degToRad(L.sunAzimuth);
        const el = THREE.MathUtils.degToRad(L.sunElevation);
        const dist = 11;
        keyLight.position.set(
          Math.sin(az) * Math.cos(el) * dist,
          Math.sin(el) * dist,
          Math.cos(az) * Math.cos(el) * dist,
        );
        keyLight.color.set(L.keyColor);
        keyLight.intensity = L.keyIntensity;
        keyLight.castShadow = !isSoftwareGl && L.shadowsEnabled;
        renderer.shadowMap.enabled = !isSoftwareGl && L.shadowsEnabled;
        hemi.color.set(L.skyColor);
        hemi.groundColor.set(isDark ? '#0F172A' : '#E2E8F0');
        hemi.intensity = isDark ? 0.52 : 1.05;
        rimLight.color.set(L.preset === 'neon' ? '#38BDF8' : '#FFFFFF');
        rimLight.intensity = L.rimIntensity;

        const diorama = buildLightingDiorama();
        root.add(diorama.group);
        characterRigRef.current = diorama.character;
      } else if (props.activity === 'themepark') {
        const isNight = props.themepark.mood === 'night';
        if (isNight) {
          setBg('#171230', 0.022);
          keyLight.color.set('#C4B5FD');
          keyLight.intensity = 0.72;
          hemi.color.set('#312E81');
          hemi.groundColor.set('#0F172A');
          hemi.intensity = 0.55;
          rimLight.color.set('#F472B6');
          rimLight.intensity = 1.1;
        } else if (props.themepark.mood === 'sunset') {
          setBg('#FFE4E6', 0.017);
          keyLight.color.set('#FDBA74');
          keyLight.intensity = 2.35;
          hemi.color.set('#FBCFE8');
          hemi.intensity = 0.95;
        } else {
          setBg('#E0F2FE', 0.014);
          keyLight.color.set('#FFFBEB');
          keyLight.intensity = 2.45;
          hemi.color.set('#BAE6FD');
          hemi.intensity = 1.25;
        }

        root.add(buildThemeParkGround(textures, isNight));
        props.themepark.items.forEach((item) => {
          const h = buildParkItem(item.kind, item.color, isNight);
          h.group.position.set(item.x, 0, item.z);
          h.group.rotation.y = item.rotY;
          h.group.scale.setScalar(item.scale);
          h.group.userData.itemId = item.id;
          root.add(h.group);
          itemHandlesRef.current.set(item.id, h);
        });
      }

      // Snap/transition camera when switching activities
      if (lastActivityRef.current !== props.activity) {
        const camDef = getDefaultCameraFor(props.activity);
        _camGoalPos.set(...camDef.pos);
        _camGoalTarget.set(...camDef.target);
        if (lastActivityRef.current === null || isSoftwareGl) {
          camera.position.copy(_camGoalPos);
          controls.target.copy(_camGoalTarget);
          controls.update();
          camTransitionActiveRef.current = false;
        } else {
          camTransitionActiveRef.current = true;
        }
        lastActivityRef.current = props.activity;
      }
    }, [
      props.activity,
      props.character,
      props.animation.stageColor,
      props.room,
      props.product.type,
      props.product.primaryColor,
      props.product.accentColor,
      props.product.finish,
      props.product.texture,
      props.world,
      props.lighting,
      props.themepark.mood,
      props.themepark.items,
    ]);

    // Update selection ring position/visibility cleanly
    useEffect(() => {
      const ring = selectionRingRef.current;
      if (!ring) return;
      const isSelectable =
        props.activity === 'room' || props.activity === 'world' || props.activity === 'themepark';
      if (!isSelectable || !props.selectedItemId) {
        ring.visible = false;
        return;
      }
      const handle = itemHandlesRef.current.get(props.selectedItemId);
      if (!handle) {
        ring.visible = false;
        return;
      }
      ring.visible = true;
      ring.position.set(handle.group.position.x, 0.06, handle.group.position.z);
      const scaleRing = Math.max(0.85, handle.group.scale.x * 1.15);
      ring.scale.setScalar(scaleRing);
    }, [props.activity, props.selectedItemId, props.room.items, props.world.items, props.themepark.items]);

    // Handle quick camera preset buttons
    useEffect(() => {
      const req = props.cameraPresetNonce;
      if (!req || req.seq === lastPresetSeqRef.current) return;
      lastPresetSeqRef.current = req.seq;
      const base = getDefaultCameraFor(props.activity);
      const radius = Math.hypot(base.pos[0], base.pos[2]) || 4.8;
      _camGoalTarget.set(...base.target);

      if (req.preset === 'front') _camGoalPos.set(0, base.pos[1], radius);
      else if (req.preset === 'back') _camGoalPos.set(0, base.pos[1], -radius);
      else if (req.preset === 'side') _camGoalPos.set(radius, base.pos[1], 0);
      else if (req.preset === 'top') _camGoalPos.set(0.01, radius * 1.45, 2.2);
      else _camGoalPos.set(...base.pos);

      camTransitionActiveRef.current = true;
    }, [props.cameraPresetNonce, props.activity]);

    if (webglLost) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-violet-100 via-pink-50 to-sky-100 text-slate-800 p-6 text-center">
          <div className="text-lg font-heading font-extrabold">3D Preview Paused</div>
          <p className="text-sm text-slate-600 mt-1 max-w-md">
            Your browser temporarily reset WebGL graphics. Please refresh the page or switch tabs to restore the interactive 3D studio.
          </p>
        </div>
      );
    }

    return <div ref={mountRef} className="w-full h-full select-none" />;
  },
);
