import * as THREE from 'three';
import type { AnimationActionId, CharacterConfig, ExpressionId } from './playgroundTypes';

export interface ArticulatedCharacterRig {
  group: THREE.Group;
  bodyPivot: THREE.Group;
  head: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftEye: THREE.Mesh;
  rightEye: THREE.Mesh;
  mouth: THREE.Mesh;
  antennaGlow?: THREE.Mesh;
}

function makeMat(
  color: string,
  roughness = 0.52,
  metalness = 0.06,
  extra?: Partial<THREE.MeshStandardMaterialParameters>,
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    ...extra,
  });
}

function addShadow(mesh: THREE.Object3D): void {
  mesh.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
}

function buildExpressionFeatures(
  head: THREE.Group,
  expression: ExpressionId,
  eyeColor: string,
  mouthColor: string,
  headZ: number,
  eyeY: number,
): { leftEye: THREE.Mesh; rightEye: THREE.Mesh; mouth: THREE.Mesh } {
  const eyeMat = makeMat(eyeColor, 0.16, 0.1);
  const eyeGeo = new THREE.SphereGeometry(0.055, 16, 16);

  const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
  leftEye.position.set(-0.14, eyeY, headZ);
  const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
  rightEye.position.set(0.14, eyeY, headZ);

  // Specular sparkle catchlights
  const glintGeo = new THREE.SphereGeometry(0.019, 10, 10);
  const glintMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF' });
  const lGlint = new THREE.Mesh(glintGeo, glintMat);
  lGlint.position.set(0.018, 0.02, 0.042);
  leftEye.add(lGlint);
  const rGlint = new THREE.Mesh(glintGeo, glintMat);
  rGlint.position.set(0.018, 0.02, 0.042);
  rightEye.add(rGlint);

  if (expression === 'wink') {
    rightEye.scale.set(1.2, 0.22, 0.7);
    rGlint.visible = false;
  } else if (expression === 'surprised' || expression === 'excited') {
    leftEye.scale.setScalar(1.18);
    rightEye.scale.setScalar(1.18);
  }

  head.add(leftEye, rightEye);

  // Rosy cheeks
  const cheekMat = makeMat('#F472B6', 0.75, 0, { transparent: true, opacity: 0.45 });
  const cheekGeo = new THREE.SphereGeometry(0.045, 12, 12);
  const lCheek = new THREE.Mesh(cheekGeo, cheekMat);
  lCheek.scale.set(1.2, 0.65, 0.3);
  lCheek.position.set(-0.22, eyeY - 0.09, headZ - 0.03);
  const rCheek = lCheek.clone();
  rCheek.position.x = 0.22;
  head.add(lCheek, rCheek);

  // Mouth shape
  const mouthMat = makeMat(mouthColor, 0.35, 0.05);
  let mouth: THREE.Mesh;
  if (expression === 'surprised') {
    mouth = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.016, 10, 20), mouthMat);
    mouth.position.set(0, eyeY - 0.14, headZ - 0.005);
  } else if (expression === 'cool') {
    mouth = new THREE.Mesh(new THREE.CapsuleGeometry(0.016, 0.11, 6, 10), mouthMat);
    mouth.rotation.z = Math.PI / 2 + 0.14;
    mouth.position.set(0.02, eyeY - 0.14, headZ - 0.005);
  } else if (expression === 'excited') {
    mouth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.04, 0.035, 16),
      mouthMat,
    );
    mouth.rotation.x = Math.PI / 2;
    mouth.position.set(0, eyeY - 0.135, headZ - 0.008);
  } else {
    // happy / wink smile
    mouth = new THREE.Mesh(
      new THREE.TorusGeometry(0.08, 0.018, 10, 20, Math.PI),
      mouthMat,
    );
    mouth.rotation.z = Math.PI;
    mouth.position.set(0, eyeY - 0.1, headZ - 0.01);
  }
  head.add(mouth);

  // Eyebrows for personality
  const browMat = makeMat(eyeColor, 0.5, 0.05);
  const browGeo = new THREE.CapsuleGeometry(0.014, 0.07, 4, 8);
  const lBrow = new THREE.Mesh(browGeo, browMat);
  lBrow.rotation.z = Math.PI / 2 + (expression === 'cool' ? -0.18 : 0.1);
  lBrow.position.set(-0.14, eyeY + (expression === 'surprised' ? 0.13 : 0.105), headZ - 0.01);
  const rBrow = new THREE.Mesh(browGeo, browMat);
  rBrow.rotation.z = Math.PI / 2 + (expression === 'cool' ? 0.18 : -0.1);
  rBrow.position.set(0.14, eyeY + (expression === 'surprised' ? 0.13 : 0.105), headZ - 0.01);
  head.add(lBrow, rBrow);

  return { leftEye, rightEye, mouth };
}

function addAccessory(head: THREE.Group, config: CharacterConfig): void {
  const isRobot = config.kind === 'robot';
  const yBase = isRobot ? 0.22 : 0.16;
  const frontZ = isRobot ? 0.36 : 0.37;

  if (config.accessory === 'glasses') {
    const frameMat = makeMat('#0F172A', 0.2, 0.7);
    const lensMat = new THREE.MeshPhysicalMaterial({
      color: config.accentColor,
      transparent: true,
      opacity: 0.42,
      roughness: 0.08,
      metalness: 0.25,
    });
    const rimGeo = new THREE.TorusGeometry(0.095, 0.014, 10, 24);
    const lensGeo = new THREE.CircleGeometry(0.088, 24);

    const lRim = new THREE.Mesh(rimGeo, frameMat);
    lRim.position.set(-0.145, yBase - 0.03, frontZ);
    const rRim = new THREE.Mesh(rimGeo, frameMat);
    rRim.position.set(0.145, yBase - 0.03, frontZ);

    const lLens = new THREE.Mesh(lensGeo, lensMat);
    lLens.position.set(0, 0, -0.002);
    lRim.add(lLens);
    const rLens = lLens.clone();
    rRim.add(rLens);

    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.018, 0.02), frameMat);
    bridge.position.set(0, yBase - 0.02, frontZ);
    const lTemple = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, 0.36), frameMat);
    lTemple.position.set(-0.24, yBase - 0.02, frontZ - 0.18);
    const rTemple = lTemple.clone();
    rTemple.position.x = 0.24;

    head.add(lRim, rRim, bridge, lTemple, rTemple);
  } else if (config.accessory === 'cap') {
    const capMat = makeMat(config.accentColor, 0.55, 0.05);
    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(0.37, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.52),
      capMat,
    );
    crown.position.y = isRobot ? 0.42 : 0.32;
    crown.scale.set(1.06, 0.9, 1.05);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.34, 0.04, 24, 1, false, -0.9, 1.8), capMat);
    brim.position.set(0, isRobot ? 0.43 : 0.32, 0.26);
    brim.rotation.x = 0.1;
    const button = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), makeMat('#FFFFFF', 0.4, 0.1));
    button.position.set(0, isRobot ? 0.74 : 0.64, 0);
    head.add(crown, brim, button);
  } else if (config.accessory === 'headphones') {
    const bandMat = makeMat('#1E293B', 0.35, 0.55);
    const cupMat = makeMat(config.accentColor, 0.24, 0.45);
    const padMat = makeMat('#F8FAFC', 0.7, 0.05);

    const band = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.032, 12, 32, Math.PI), bandMat);
    band.position.y = isRobot ? 0.26 : 0.18;
    const lCup = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 20), cupMat);
    lCup.rotation.z = Math.PI / 2;
    lCup.position.set(-0.39, isRobot ? 0.22 : 0.14, 0);
    const rCup = lCup.clone();
    rCup.position.x = 0.39;

    const lPad = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.03, 10, 20), padMat);
    lPad.rotation.y = Math.PI / 2;
    lPad.position.set(-0.345, isRobot ? 0.22 : 0.14, 0);
    const rPad = lPad.clone();
    rPad.position.x = 0.345;

    head.add(band, lCup, rCup, lPad, rPad);
  } else if (config.accessory === 'crown') {
    const goldMat = makeMat('#FACC15', 0.22, 0.85);
    const gemMat = makeMat('#EC4899', 0.12, 0.2, { emissive: '#BE185D', emissiveIntensity: 0.35 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.21, 0.12, 24), goldMat);
    base.position.y = isRobot ? 0.61 : 0.52;
    head.add(base);
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.14, 8), goldMat);
      spike.position.set(Math.sin(angle) * 0.19, (isRobot ? 0.72 : 0.63), Math.cos(angle) * 0.19);
      const gem = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 10), gemMat);
      gem.position.set(Math.sin(angle) * 0.225, (isRobot ? 0.61 : 0.52), Math.cos(angle) * 0.225);
      head.add(spike, gem);
    }
  }
}

function addHair(head: THREE.Group, config: CharacterConfig): void {
  if (config.kind === 'robot' || config.hairStyle === 'none') return;
  const hairMat = makeMat(config.hairColor, 0.62, 0.06);

  // Base cap
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.37, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.6),
    hairMat,
  );
  dome.position.set(0, 0.21, -0.02);
  dome.scale.set(1.03, 1.0, 1.04);
  head.add(dome);

  if (config.hairStyle === 'short') {
    const bang = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.11, 0.16), hairMat);
    bang.position.set(0, 0.36, 0.26);
    bang.rotation.x = 0.2;
    head.add(bang);
  } else if (config.hairStyle === 'bob') {
    const leftSide = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.24, 8, 14), hairMat);
    leftSide.position.set(-0.29, 0.06, -0.05);
    const rightSide = leftSide.clone();
    rightSide.position.x = 0.29;
    const back = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.36, 0.32, 20, 1, false, Math.PI * 0.65, Math.PI * 1.7), hairMat);
    back.position.set(0, 0.08, -0.08);
    const bang = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.09, 0.12), hairMat);
    bang.position.set(0, 0.35, 0.28);
    head.add(leftSide, rightSide, back, bang);
  } else if (config.hairStyle === 'ponytail') {
    const tie = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.025, 10, 18), makeMat(config.accentColor, 0.4, 0.1));
    tie.position.set(0, 0.25, -0.35);
    const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.32, 8, 14), hairMat);
    tail.position.set(0, 0.1, -0.47);
    tail.rotation.x = 0.35;
    const bang = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.1, 0.13), hairMat);
    bang.position.set(0, 0.36, 0.27);
    head.add(tie, tail, bang);
  } else if (config.hairStyle === 'spiky') {
    const spikeCoords: Array<[number, number, number, number]> = [
      [0, 0.56, 0.1, 0.35],
      [-0.18, 0.52, 0.04, 0.5],
      [0.18, 0.52, 0.04, -0.5],
      [-0.11, 0.54, -0.14, 0.2],
      [0.11, 0.54, -0.14, -0.2],
      [0, 0.52, -0.22, -0.45],
    ];
    for (const [x, y, z, rz] of spikeCoords) {
      const sp = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.26, 8), hairMat);
      sp.position.set(x, y, z);
      sp.rotation.z = rz;
      sp.rotation.x = z > 0 ? 0.3 : -0.35;
      head.add(sp);
    }
  }
}

export function buildCharacterRig(config: CharacterConfig): ArticulatedCharacterRig {
  const group = new THREE.Group();
  const bodyPivot = new THREE.Group();
  group.add(bodyPivot);

  const isRobot = config.kind === 'robot';
  const skinMat = isRobot
    ? makeMat(config.skinColor, 0.28, 0.55)
    : makeMat(config.skinColor, 0.62, 0.04);
  const outfitMat = makeMat(
    config.outfitColor,
    config.outfitStyle === 'armour' || isRobot ? 0.26 : 0.72,
    config.outfitStyle === 'armour' || isRobot ? 0.58 : 0.06,
  );
  const accentMat = makeMat(config.accentColor, 0.3, 0.35);
  const pantsMat = makeMat(config.pantsColor, 0.68, isRobot ? 0.45 : 0.05);
  const shoeMat = makeMat('#FFFFFF', 0.38, 0.08);
  const soleMat = makeMat('#1E293B', 0.72, 0.05);

  // Legs (pivot at hip y = 0.78)
  const makeLeg = (x: number): THREE.Group => {
    const leg = new THREE.Group();
    leg.position.set(x, 0.78, 0);

    const thigh = new THREE.Mesh(
      isRobot ? new THREE.BoxGeometry(0.2, 0.52, 0.2) : new THREE.CapsuleGeometry(0.105, 0.36, 8, 14),
      pantsMat,
    );
    thigh.position.y = -0.3;
    leg.add(thigh);

    if (isRobot) {
      const knee = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.22, 16), accentMat);
      knee.rotation.z = Math.PI / 2;
      knee.position.set(0, -0.3, 0);
      leg.add(knee);
    }

    // Shoe
    const shoeUpper = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.32), shoeMat);
    shoeUpper.position.set(0, -0.66, 0.05);
    const shoeSole = new THREE.Mesh(new THREE.BoxGeometry(0.235, 0.06, 0.34), soleMat);
    shoeSole.position.set(0, -0.75, 0.05);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.04, 0.12), accentMat);
    stripe.position.set(0, -0.65, 0.06);
    leg.add(shoeUpper, shoeSole, stripe);
    return leg;
  };

  const leftLeg = makeLeg(-0.18);
  const rightLeg = makeLeg(0.18);
  bodyPivot.add(leftLeg, rightLeg);

  // Pelvis / Shorts / Skirt
  if (!isRobot && config.outfitStyle === 'dress') {
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.52, 0.44, 24), outfitMat);
    skirt.position.set(0, 0.8, 0);
    const trim = new THREE.Mesh(new THREE.TorusGeometry(0.51, 0.032, 10, 28), accentMat);
    trim.rotation.x = Math.PI / 2;
    trim.position.set(0, 0.59, 0);
    bodyPivot.add(skirt, trim);
  } else {
    const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, 0.34), pantsMat);
    pelvis.position.set(0, 0.84, 0);
    bodyPivot.add(pelvis);
  }

  // Torso
  const torso = new THREE.Mesh(
    isRobot
      ? new THREE.BoxGeometry(0.68, 0.66, 0.42)
      : new THREE.CylinderGeometry(0.29, 0.31, 0.64, 20),
    outfitMat,
  );
  torso.position.set(0, 1.24, 0);
  bodyPivot.add(torso);

  if (config.outfitStyle === 'hoodie' && !isRobot) {
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.08), accentMat);
    pocket.position.set(0, 1.08, 0.29);
    const hood = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.07, 10, 24), outfitMat);
    hood.rotation.x = Math.PI / 2 - 0.15;
    hood.position.set(0, 1.56, -0.06);
    const stringL = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 8), shoeMat);
    stringL.position.set(-0.08, 1.4, 0.3);
    const stringR = stringL.clone();
    stringR.position.x = 0.08;
    bodyPivot.add(pocket, hood, stringL, stringR);
  } else if (config.outfitStyle === 'jacket' && !isRobot) {
    const shirt = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.56, 0.08), shoeMat);
    shirt.position.set(0, 1.24, 0.28);
    const lapelL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.58, 0.09), accentMat);
    lapelL.position.set(-0.12, 1.24, 0.28);
    const lapelR = lapelL.clone();
    lapelR.position.x = 0.12;
    bodyPivot.add(shirt, lapelL, lapelR);
  } else if (config.outfitStyle === 'armour' || isRobot) {
    const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.32, 0.12), accentMat);
    chestPlate.position.set(0, 1.32, 0.22);
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      emissive: config.accentColor,
      emissiveIntensity: 1.1,
      roughness: 0.1,
    });
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 20), coreMat);
    core.rotation.x = Math.PI / 2;
    core.position.set(0, 1.32, 0.27);
    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 0.44), soleMat);
    belt.position.set(0, 0.96, 0);
    bodyPivot.add(chestPlate, core, belt);
  }

  // Arms (pivot at shoulders)
  const makeArm = (x: number): THREE.Group => {
    const arm = new THREE.Group();
    arm.position.set(x, 1.48, 0);
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 16), accentMat);
    const sleeve = new THREE.Mesh(
      isRobot ? new THREE.BoxGeometry(0.16, 0.42, 0.16) : new THREE.CapsuleGeometry(0.085, 0.32, 8, 12),
      outfitMat,
    );
    sleeve.position.y = -0.24;
    const hand = new THREE.Mesh(
      isRobot ? new THREE.BoxGeometry(0.14, 0.14, 0.14) : new THREE.SphereGeometry(0.085, 14, 14),
      skinMat,
    );
    hand.position.y = -0.5;
    arm.add(shoulder, sleeve, hand);
    return arm;
  };

  const leftArm = makeArm(isRobot ? -0.44 : -0.4);
  const rightArm = makeArm(isRobot ? 0.44 : 0.4);
  bodyPivot.add(leftArm, rightArm);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.16, 16), skinMat);
  neck.position.set(0, 1.62, 0);
  bodyPivot.add(neck);

  // Head Group
  const head = new THREE.Group();
  head.position.set(0, 1.72, 0);
  bodyPivot.add(head);

  let antennaGlow: THREE.Mesh | undefined;
  let eyeColor = '#0F172A';
  let mouthColor = '#BE185D';
  let features: { leftEye: THREE.Mesh; rightEye: THREE.Mesh; mouth: THREE.Mesh };

  if (isRobot) {
    const headShell = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.56, 0.58), skinMat);
    headShell.position.y = 0.28;
    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.36, 0.08),
      makeMat('#0F172A', 0.12, 0.6),
    );
    visor.position.set(0, 0.29, 0.285);
    const earL = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.09, 16), accentMat);
    earL.rotation.z = Math.PI / 2;
    earL.position.set(-0.37, 0.28, 0);
    const earR = earL.clone();
    earR.position.x = 0.37;

    // Robot antenna
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.028, 0.24, 10), soleMat);
    stem.position.set(0, 0.68, 0);
    antennaGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 16, 16),
      new THREE.MeshStandardMaterial({
        color: '#FFFFFF',
        emissive: config.accentColor,
        emissiveIntensity: 1.4,
        roughness: 0.1,
      }),
    );
    antennaGlow.position.set(0, 0.82, 0);
    head.add(headShell, visor, earL, earR, stem, antennaGlow);

    eyeColor = '#38BDF8';
    mouthColor = '#F472B6';
    features = buildExpressionFeatures(head, config.expression, eyeColor, mouthColor, 0.33, 0.31);
  } else {
    const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.35, 28, 24), skinMat);
    headMesh.position.y = 0.19;
    headMesh.scale.set(1.02, 1.0, 0.98);
    const earL = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), skinMat);
    earL.position.set(-0.34, 0.16, 0);
    const earR = earL.clone();
    earR.position.x = 0.34;
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 12), skinMat);
    nose.position.set(0, 0.16, 0.35);
    head.add(headMesh, earL, earR, nose);

    features = buildExpressionFeatures(head, config.expression, eyeColor, mouthColor, 0.33, 0.21);
    addHair(head, config);
  }

  addAccessory(head, config);
  addShadow(group);

  return {
    group,
    bodyPivot,
    head,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    leftEye: features.leftEye,
    rightEye: features.rightEye,
    mouth: features.mouth,
    antennaGlow,
  };
}

export function applyCharacterAnimation(
  rig: ArticulatedCharacterRig,
  action: AnimationActionId,
  t: number,
  speed: number,
): void {
  const s = t * speed;

  // Reset neutral pose
  rig.bodyPivot.position.set(0, 0, 0);
  rig.bodyPivot.rotation.set(0, 0, 0);
  rig.head.rotation.set(0, 0, 0);
  rig.leftArm.rotation.set(0, 0, 0);
  rig.rightArm.rotation.set(0, 0, 0);
  rig.leftLeg.rotation.set(0, 0, 0);
  rig.rightLeg.rotation.set(0, 0, 0);

  if (action === 'idle') {
    const breath = Math.sin(s * 2.2);
    rig.bodyPivot.position.y = breath * 0.03;
    rig.head.rotation.x = Math.sin(s * 1.4) * 0.04;
    rig.head.rotation.y = Math.sin(s * 0.8) * 0.14;
    rig.leftArm.rotation.z = 0.1 + breath * 0.04;
    rig.rightArm.rotation.z = -0.1 - breath * 0.04;
  } else if (action === 'walk') {
    const w = s * 4.5;
    rig.bodyPivot.position.y = Math.abs(Math.sin(w)) * 0.07;
    rig.bodyPivot.rotation.y = Math.sin(w) * 0.08;
    rig.leftLeg.rotation.x = Math.sin(w) * 0.58;
    rig.rightLeg.rotation.x = -Math.sin(w) * 0.58;
    rig.leftArm.rotation.x = -Math.sin(w) * 0.52;
    rig.rightArm.rotation.x = Math.sin(w) * 0.52;
    rig.leftArm.rotation.z = 0.08;
    rig.rightArm.rotation.z = -0.08;
    rig.head.rotation.x = Math.abs(Math.sin(w)) * 0.05;
  } else if (action === 'run') {
    const r = s * 8.2;
    rig.bodyPivot.position.y = Math.abs(Math.sin(r)) * 0.22;
    rig.bodyPivot.rotation.x = 0.22;
    rig.bodyPivot.rotation.y = Math.sin(r) * 0.12;
    rig.leftLeg.rotation.x = Math.sin(r) * 0.98;
    rig.rightLeg.rotation.x = -Math.sin(r) * 0.98;
    rig.leftArm.rotation.x = -Math.sin(r) * 1.05;
    rig.rightArm.rotation.x = Math.sin(r) * 1.05;
    rig.head.rotation.x = -0.16;
  } else if (action === 'jump') {
    const cycle = (s * 1.35) % 1;
    const arc = Math.sin(cycle * Math.PI);
    const squat = cycle < 0.15 ? -0.12 : 0;
    rig.bodyPivot.position.y = Math.max(0, arc * 1.25) + squat;
    rig.leftArm.rotation.z = 0.3 + arc * 2.1;
    rig.rightArm.rotation.z = -0.3 - arc * 2.1;
    rig.leftLeg.rotation.x = arc * 0.35;
    rig.rightLeg.rotation.x = -arc * 0.2;
    rig.head.rotation.x = -arc * 0.15;
  } else if (action === 'dance') {
    const d = s * 5.2;
    rig.bodyPivot.position.y = Math.abs(Math.sin(d)) * 0.2;
    rig.bodyPivot.position.x = Math.sin(d * 0.5) * 0.28;
    rig.bodyPivot.rotation.z = Math.sin(d * 0.5) * 0.12;
    rig.bodyPivot.rotation.y = Math.sin(d * 0.5) * 0.35;
    rig.leftArm.rotation.z = 1.1 + Math.sin(d) * 0.65;
    rig.rightArm.rotation.z = -1.1 + Math.sin(d) * 0.65;
    rig.leftArm.rotation.x = Math.cos(d) * 0.45;
    rig.rightArm.rotation.x = -Math.cos(d) * 0.45;
    rig.leftLeg.rotation.z = Math.max(0, Math.sin(d * 0.5)) * 0.28;
    rig.rightLeg.rotation.z = Math.min(0, Math.sin(d * 0.5)) * 0.28;
    rig.head.rotation.z = -Math.sin(d * 0.5) * 0.18;
  } else if (action === 'wave') {
    const w = s * 6.5;
    rig.bodyPivot.position.y = Math.sin(s * 2.2) * 0.04;
    rig.rightArm.rotation.z = -2.45 + Math.sin(w) * 0.45;
    rig.rightArm.rotation.x = -0.2;
    rig.leftArm.rotation.z = 0.16;
    rig.head.rotation.z = -0.1 + Math.sin(w * 0.5) * 0.08;
    rig.head.rotation.y = 0.12;
  }

  // Pulse robot antenna gently if present
  if (rig.antennaGlow) {
    const mat = rig.antennaGlow.material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = 0.9 + Math.sin(t * 4) * 0.5;
  }
}
