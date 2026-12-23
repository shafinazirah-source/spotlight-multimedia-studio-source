import * as THREE from 'three';
import type { ProductConfig, ProductFinishId, ProductTextureId } from './playgroundTypes';
import type { PlaygroundTextureSet } from './proceduralTextures';

export interface BuiltProduct {
  group: THREE.Group;
  update?: (time: number) => void;
}

function makeFinishMaterial(
  color: string,
  finish: ProductFinishId,
  textureId: ProductTextureId,
  textures: PlaygroundTextureSet,
  isSoftwareGl: boolean,
): THREE.MeshPhysicalMaterial {
  let map: THREE.Texture | null = null;
  if (textureId === 'fabric') map = textures.fabric;
  else if (textureId === 'carbon') map = textures.carbon;
  else if (textureId === 'speckled') map = textures.speckled;

  if (finish === 'metallic') {
    return new THREE.MeshPhysicalMaterial({
      color,
      map,
      roughness: 0.18,
      metalness: 0.9,
      clearcoat: 0.35,
      clearcoatRoughness: 0.15,
    });
  }
  if (finish === 'glossy') {
    return new THREE.MeshPhysicalMaterial({
      color,
      map,
      roughness: 0.14,
      metalness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
  }
  if (finish === 'frosted') {
    return new THREE.MeshPhysicalMaterial({
      color,
      map,
      roughness: 0.38,
      metalness: 0.05,
      transparent: true,
      opacity: isSoftwareGl ? 0.72 : 0.9,
      transmission: isSoftwareGl ? 0 : 0.28,
      thickness: 0.4,
      ior: 1.48,
    });
  }
  // Matte
  return new THREE.MeshPhysicalMaterial({
    color,
    map,
    roughness: 0.78,
    metalness: 0.04,
  });
}

function addShadows(obj: THREE.Object3D): void {
  obj.traverse((c) => {
    if ((c as THREE.Mesh).isMesh) {
      c.castShadow = true;
      c.receiveShadow = true;
    }
  });
}

function buildSneaker(
  primaryMat: THREE.Material,
  accentMat: THREE.Material,
): THREE.Group {
  const g = new THREE.Group();
  const soleMat = new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.55, metalness: 0.04 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.85, metalness: 0.04 });
  const laceMat = new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.78, metalness: 0.02 });

  // Outsole shape extruded cleanly
  const soleShape = new THREE.Shape();
  soleShape.moveTo(-1.15, -0.36);
  soleShape.quadraticCurveTo(-1.32, 0, -1.15, 0.36);
  soleShape.lineTo(0.75, 0.42);
  soleShape.quadraticCurveTo(1.38, 0.35, 1.4, 0);
  soleShape.quadraticCurveTo(1.38, -0.35, 0.75, -0.42);
  soleShape.closePath();

  const rubberGeo = new THREE.ExtrudeGeometry(soleShape, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02, bevelSegments: 3 });
  rubberGeo.rotateX(-Math.PI / 2);
  const rubber = new THREE.Mesh(rubberGeo, rubberMat);
  rubber.position.y = 0.03;
  g.add(rubber);

  const midGeo = new THREE.ExtrudeGeometry(soleShape, { depth: 0.24, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.03, bevelSegments: 3 });
  midGeo.rotateX(-Math.PI / 2);
  const midsole = new THREE.Mesh(midGeo, soleMat);
  midsole.position.y = 0.16;
  g.add(midsole);

  // Air cushion bubble accent
  const airBubble = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.11, 0.55, 8, 14),
    accentMat,
  );
  airBubble.rotation.z = Math.PI / 2;
  airBubble.position.set(-0.62, 0.24, 0.4);
  const airBubble2 = airBubble.clone();
  airBubble2.position.z = -0.4;
  g.add(airBubble, airBubble2);

  // Upper body
  const upperShape = new THREE.Shape();
  upperShape.moveTo(-1.08, 0.35);
  upperShape.lineTo(-1.02, 1.15);
  upperShape.quadraticCurveTo(-0.55, 0.92, -0.15, 1.1);
  upperShape.lineTo(0.45, 0.74);
  upperShape.quadraticCurveTo(1.22, 0.72, 1.32, 0.36);
  upperShape.closePath();

  const upperGeo = new THREE.ExtrudeGeometry(upperShape, {
    depth: 0.72,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 4,
  });
  upperGeo.translate(0, 0, -0.36);
  const upper = new THREE.Mesh(upperGeo, primaryMat);
  g.add(upper);

  // Toe cap accent
  const toe = new THREE.Mesh(
    new THREE.SphereGeometry(0.44, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.5),
    accentMat,
  );
  toe.scale.set(1.15, 0.85, 0.96);
  toe.position.set(0.86, 0.38, 0);
  g.add(toe);

  // Heel tab & ankle collar
  const heelTab = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.52, 0.62), accentMat);
  heelTab.position.set(-1.06, 0.84, 0);
  heelTab.rotation.z = -0.12;
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.095, 12, 24), soleMat);
  collar.rotation.x = Math.PI / 2 - 0.16;
  collar.position.set(-0.52, 1.1, 0);
  collar.scale.set(1.25, 0.95, 1);
  g.add(heelTab, collar);

  // Tongue
  const tongue = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.58, 0.46), accentMat);
  tongue.position.set(-0.08, 1.08, 0);
  tongue.rotation.z = -0.58;
  g.add(tongue);

  // Side dynamic stripes (both sides)
  for (const side of [-1, 1]) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.72, 0.68, side * 0.45),
      new THREE.Vector3(-0.1, 0.54, side * 0.46),
      new THREE.Vector3(0.62, 0.62, side * 0.43),
    ]);
    const stripe = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.068, 10, false), accentMat);
    g.add(stripe);
  }

  // Laces
  for (let i = 0; i < 4; i++) {
    const lace = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.46, 6, 10), laceMat);
    lace.rotation.x = Math.PI / 2;
    lace.position.set(0.08 + i * 0.16, 1.06 - i * 0.1, 0);
    g.add(lace);
  }

  g.scale.setScalar(1.05);
  return g;
}

function buildDesignerBag(
  primaryMat: THREE.Material,
  accentMat: THREE.Material,
): THREE.Group {
  const g = new THREE.Group();
  const metalMat = new THREE.MeshStandardMaterial({ color: '#FACC15', roughness: 0.2, metalness: 0.88 });
  const strapMat = new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.72, metalness: 0.08 });

  // Rounded bag shell
  const bodyGeo = new THREE.BoxGeometry(1.55, 1.78, 0.82);
  const body = new THREE.Mesh(bodyGeo, primaryMat);
  body.position.y = 0.92;
  g.add(body);

  const topRound = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.41, 1.55, 24), primaryMat);
  topRound.rotation.z = Math.PI / 2;
  topRound.position.y = 1.81;
  g.add(topRound);

  // Protective bottom base
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.16, 0.88), strapMat);
  base.position.y = 0.08;
  g.add(base);

  // Front flap / pocket
  const pocket = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.8, 0.24), accentMat);
  pocket.position.set(0, 0.62, 0.47);
  const flap = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.28, 0.28), accentMat);
  flap.position.set(0, 1.02, 0.49);
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.08), metalMat);
  buckle.position.set(0, 0.95, 0.64);
  g.add(pocket, flap, buckle);

  // Zipper trim arc
  const zipArc = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.032, 10, 24, Math.PI), metalMat);
  zipArc.rotation.y = Math.PI / 2;
  zipArc.position.set(0, 1.82, 0);
  const pull = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.2, 0.04), metalMat);
  pull.position.set(0.35, 1.82, 0.45);
  g.add(zipArc, pull);

  // Side pockets
  for (const side of [-1, 1]) {
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.72, 0.56), accentMat);
    sp.position.set(side * 0.82, 0.6, 0);
    g.add(sp);
  }

  // Top carry handle
  const handleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.34, 2.15, 0),
    new THREE.Vector3(-0.22, 2.52, 0),
    new THREE.Vector3(0.22, 2.52, 0),
    new THREE.Vector3(0.34, 2.15, 0),
  ]);
  const handle = new THREE.Mesh(new THREE.TubeGeometry(handleCurve, 20, 0.075, 10, false), accentMat);
  g.add(handle);

  // Back shoulder straps
  for (const side of [-1, 1]) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.44, 1.72, -0.44),
      new THREE.Vector3(side * 0.48, 1.25, -0.82),
      new THREE.Vector3(side * 0.48, 0.48, -0.78),
      new THREE.Vector3(side * 0.52, 0.18, -0.44),
    ]);
    const strap = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.085, 8, false), strapMat);
    g.add(strap);
  }

  g.scale.setScalar(0.95);
  return g;
}

function buildWatch(
  primaryMat: THREE.Material,
  accentMat: THREE.Material,
  textures: PlaygroundTextureSet,
  isSoftwareGl: boolean,
): BuiltProduct {
  const g = new THREE.Group();
  const displayTilt = new THREE.Group();
  displayTilt.position.y = 1.45;
  displayTilt.rotation.x = -0.35;
  g.add(displayTilt);

  // Elegant watch display stand
  const standMat = new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.45, metalness: 0.5 });
  const standBase = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.0, 0.14, 32), standMat);
  standBase.position.y = 0.07;
  const standStem = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 1.15, 20), standMat);
  standStem.position.set(0, 0.65, -0.2);
  g.add(standBase, standStem);

  // Strap ring
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.16, 14, 36), primaryMat);
  strap.rotation.y = Math.PI / 2;
  strap.scale.set(1.0, 1.0, 2.2);
  strap.position.set(0, 0, -0.88);
  displayTilt.add(strap);

  // Watch case & bezel
  const caseBody = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.82, 0.28, 40), accentMat);
  caseBody.rotation.x = Math.PI / 2;
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.095, 16, 40), accentMat);
  bezel.position.z = 0.13;
  displayTilt.add(caseBody, bezel);

  // Dial face
  const dialMat = new THREE.MeshStandardMaterial({
    map: textures.watchDial,
    roughness: 0.35,
    metalness: 0.1,
  });
  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.75, 40), dialMat);
  dial.position.z = 0.145;
  displayTilt.add(dial);

  // Ticking hands
  const darkHand = new THREE.MeshStandardMaterial({ color: '#0F172A', roughness: 0.25, metalness: 0.6 });
  const secHandMat = new THREE.MeshStandardMaterial({ color: '#EC4899', roughness: 0.25, metalness: 0.4 });

  const hourPivot = new THREE.Group();
  hourPivot.position.z = 0.165;
  const hourMesh = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.42, 0.02), darkHand);
  hourMesh.position.y = 0.16;
  hourPivot.add(hourMesh);

  const minPivot = new THREE.Group();
  minPivot.position.z = 0.18;
  const minMesh = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.56, 0.02), darkHand);
  minMesh.position.y = 0.23;
  minPivot.add(minMesh);

  const secPivot = new THREE.Group();
  secPivot.position.z = 0.195;
  const secMesh = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.66, 0.015), secHandMat);
  secMesh.position.y = 0.24;
  secPivot.add(secMesh);

  const centerPin = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.07, 16), accentMat);
  centerPin.rotation.x = Math.PI / 2;
  centerPin.position.z = 0.19;

  displayTilt.add(hourPivot, minPivot, secPivot, centerPin);

  // Crown knob
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.18, 16), accentMat);
  crown.rotation.z = Math.PI / 2;
  crown.position.set(0.92, 0, 0);
  displayTilt.add(crown);

  // Protective crystal glass
  const crystal = new THREE.Mesh(
    new THREE.CircleGeometry(0.79, 36),
    new THREE.MeshPhysicalMaterial({
      color: '#FFFFFF',
      transparent: true,
      opacity: isSoftwareGl ? 0.18 : 0.24,
      roughness: 0.06,
      metalness: 0.1,
      clearcoat: 1,
      depthWrite: false,
    }),
  );
  crystal.position.z = 0.22;
  displayTilt.add(crystal);

  return {
    group: g,
    update: (time: number) => {
      secPivot.rotation.z = -((time * 1.0) % 60) * ((Math.PI * 2) / 60);
      minPivot.rotation.z = -1.7 - time * 0.018;
      hourPivot.rotation.z = -0.55 - time * 0.002;
    },
  };
}

function buildBottle(
  primaryMat: THREE.Material,
  accentMat: THREE.Material,
  textures: PlaygroundTextureSet,
): THREE.Group {
  const g = new THREE.Group();

  // Lathe silhouette for ergonomic insulated flask
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.56, 0.0),
    new THREE.Vector2(0.62, 0.08),
    new THREE.Vector2(0.62, 1.85),
    new THREE.Vector2(0.58, 2.08),
    new THREE.Vector2(0.36, 2.34),
    new THREE.Vector2(0.34, 2.55),
    new THREE.Vector2(0.0, 2.55),
  ];
  const bodyGeo = new THREE.LatheGeometry(pts, 40);
  const body = new THREE.Mesh(bodyGeo, primaryMat);
  g.add(body);

  // Graphic wrap label band
  const labelMat = new THREE.MeshStandardMaterial({
    map: textures.bottleLabel,
    roughness: 0.42,
    metalness: 0.06,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  const label = new THREE.Mesh(
    new THREE.CylinderGeometry(0.626, 0.626, 0.72, 40, 1, true),
    labelMat,
  );
  label.position.y = 1.02;
  g.add(label);

  // Rubber grip base boot
  const boot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.645, 0.64, 0.34, 36),
    new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.85, metalness: 0.05 }),
  );
  boot.position.y = 0.17;
  g.add(boot);

  // Neck collar ring & insulated cap
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.048, 12, 32), accentMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 2.48;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.39, 0.38, 32), accentMat);
  cap.position.y = 2.66;
  const loop = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.052, 12, 24, Math.PI), accentMat);
  loop.position.y = 2.84;
  g.add(collar, cap, loop);

  g.scale.setScalar(1.0);
  return g;
}

export function buildProductModel(
  config: ProductConfig,
  textures: PlaygroundTextureSet,
  isSoftwareGl: boolean,
): BuiltProduct {
  const primaryMat = makeFinishMaterial(
    config.primaryColor,
    config.finish,
    config.texture,
    textures,
    isSoftwareGl,
  );
  const accentMat = makeFinishMaterial(
    config.accentColor,
    config.finish === 'frosted' ? 'metallic' : 'glossy',
    'smooth',
    textures,
    isSoftwareGl,
  );

  let built: BuiltProduct;
  if (config.type === 'sneaker') {
    built = { group: buildSneaker(primaryMat, accentMat) };
  } else if (config.type === 'bag') {
    built = { group: buildDesignerBag(primaryMat, accentMat) };
  } else if (config.type === 'watch') {
    built = buildWatch(primaryMat, accentMat, textures, isSoftwareGl);
  } else {
    built = { group: buildBottle(primaryMat, accentMat, textures) };
  }

  addShadows(built.group);
  return built;
}
