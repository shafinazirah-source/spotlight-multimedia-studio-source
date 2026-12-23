import * as THREE from 'three';
import type { PlaygroundTextureSet } from './proceduralTextures';
import { buildCharacterRig, type ArticulatedCharacterRig } from './buildersCharacters';
import { DEFAULT_CHARACTER, type RoomFloorFinish, type RoomLightMood } from './playgroundTypes';

export interface AnimatedItemHandle {
  group: THREE.Group;
  update: (time: number, speed: number, isNight?: boolean) => void;
}

function mat(
  color: string,
  roughness = 0.55,
  metalness = 0.06,
  extra?: Partial<THREE.MeshStandardMaterialParameters>,
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

function enableShadows(obj: THREE.Object3D): void {
  obj.traverse((c) => {
    if ((c as THREE.Mesh).isMesh) {
      c.castShadow = true;
      c.receiveShadow = true;
    }
  });
}

// ============================================================
// 3. ROOM DESIGNER SHELL & FURNITURE
// ============================================================
export function buildRoomShell(
  wallColor: string,
  floorFinish: RoomFloorFinish,
  mood: RoomLightMood,
  textures: PlaygroundTextureSet,
): THREE.Group {
  const g = new THREE.Group();
  const size = 7.4;
  const wallH = 3.2;

  const floorMap =
    floorFinish === 'marble'
      ? textures.marbleFloor
      : floorFinish === 'carpet'
        ? textures.carpetFloor
        : textures.woodFloor;
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorMap,
    roughness: floorFinish === 'marble' ? 0.24 : floorFinish === 'carpet' ? 0.92 : 0.62,
    metalness: floorFinish === 'marble' ? 0.1 : 0.02,
  });

  // Floor slab (top surface strictly at y = 0)
  const floorSlab = new THREE.Mesh(new THREE.BoxGeometry(size, 0.26, size), floorMat);
  floorSlab.position.y = -0.13;
  floorSlab.receiveShadow = true;
  g.add(floorSlab);

  const wallMat = mat(wallColor, 0.85, 0.02);
  const trimMat = mat('#FFFFFF', 0.6, 0.04);

  // Back Wall (z = -size/2)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(size, wallH, 0.2), wallMat);
  backWall.position.set(0, wallH / 2, -size / 2 - 0.1);
  backWall.receiveShadow = true;
  backWall.castShadow = true;
  g.add(backWall);

  // Left Wall (x = -size/2)
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, wallH, size + 0.2), wallMat);
  leftWall.position.set(-size / 2 - 0.1, wallH / 2, -0.1);
  leftWall.receiveShadow = true;
  leftWall.castShadow = true;
  g.add(leftWall);

  // Baseboards
  const bbBack = new THREE.Mesh(new THREE.BoxGeometry(size, 0.16, 0.06), trimMat);
  bbBack.position.set(0, 0.08, -size / 2 + 0.03);
  const bbLeft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, size), trimMat);
  bbLeft.position.set(-size / 2 + 0.03, 0.08, 0);
  g.add(bbBack, bbLeft);

  // Glowing Window on Back Wall
  const skyCol = mood === 'night' ? '#1E3A8A' : mood === 'sunset' ? '#FB923C' : '#BAE6FD';
  const winGlow = new THREE.MeshStandardMaterial({
    color: skyCol,
    emissive: skyCol,
    emissiveIntensity: mood === 'night' ? 0.5 : 0.72,
    roughness: 0.15,
  });
  const winFrame = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.5, 0.1), trimMat);
  winFrame.position.set(0.3, 1.9, -size / 2 + 0.04);
  const winPane = new THREE.Mesh(new THREE.BoxGeometry(1.88, 1.28, 0.12), winGlow);
  winPane.position.set(0.3, 1.9, -size / 2 + 0.045);
  const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.32, 0.14), trimMat);
  mullionV.position.set(0.3, 1.9, -size / 2 + 0.05);
  const mullionH = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.07, 0.14), trimMat);
  mullionH.position.set(0.3, 1.9, -size / 2 + 0.05);
  g.add(winFrame, winPane, mullionV, mullionH);

  // Framed pastel poster on left wall
  const posterFrame = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.15, 0.86), mat('#1E293B', 0.4, 0.3));
  posterFrame.position.set(-size / 2 + 0.05, 1.85, 0.4);
  const posterArt = new THREE.Mesh(
    new THREE.BoxGeometry(0.09, 0.96, 0.68),
    mat('#F472B6', 0.6, 0.04),
  );
  posterArt.position.set(-size / 2 + 0.055, 1.85, 0.4);
  const posterSun = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.1, 20),
    mat('#FDE047', 0.5, 0.04),
  );
  posterSun.rotation.z = Math.PI / 2;
  posterSun.position.set(-size / 2 + 0.06, 2.0, 0.4);
  g.add(posterFrame, posterArt, posterSun);

  return g;
}

export function buildRoomItem(kind: string, color: string, mood: RoomLightMood): AnimatedItemHandle {
  const g = new THREE.Group();
  const primary = mat(color, 0.58, 0.05);
  const wood = mat('#B57B4C', 0.64, 0.04);
  const white = mat('#F8FAFC', 0.72, 0.02);
  const dark = mat('#1E293B', 0.42, 0.35);

  if (kind === 'bed') {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.32, 2.3), wood);
    frame.position.y = 0.24;
    const headboard = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.98, 0.16), wood);
    headboard.position.set(0, 0.56, -1.1);
    const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.26, 2.12), white);
    mattress.position.y = 0.5;
    const blanket = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.3, 1.38), primary);
    blanket.position.set(0, 0.52, 0.38);
    const pillowL = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.42, 6, 12), white);
    pillowL.rotation.z = Math.PI / 2;
    pillowL.scale.set(0.85, 1, 0.65);
    pillowL.position.set(-0.4, 0.68, -0.78);
    const pillowR = pillowL.clone();
    pillowR.position.x = 0.4;
    for (const [lx, lz] of [[-0.76, -1.0], [0.76, -1.0], [-0.76, 1.0], [0.76, 1.0]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.1), dark);
      leg.position.set(lx, 0.07, lz);
      g.add(leg);
    }
    g.add(frame, headboard, mattress, blanket, pillowL, pillowR);
  } else if (kind === 'desk') {
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.09, 0.9), primary);
    top.position.y = 0.78;
    for (const [lx, lz] of [[-0.75, -0.36], [0.75, -0.36], [-0.75, 0.36], [0.75, 0.36]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.76, 0.08), dark);
      leg.position.set(lx, 0.38, lz);
      g.add(leg);
    }
    // Mini monitor on desk
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.22, 0.12), dark);
    stand.position.set(0, 0.93, -0.2);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 0.2), dark);
    base.position.set(0, 0.84, -0.2);
    const screenFrame = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.46, 0.05), dark);
    screenFrame.position.set(0, 1.18, -0.2);
    const screen = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.38, 0.06),
      mat('#38BDF8', 0.2, 0.2, { emissive: '#0284C7', emissiveIntensity: 0.45 }),
    );
    screen.position.set(0, 1.18, -0.195);
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.025, 0.16), white);
    kb.position.set(0, 0.84, 0.14);
    g.add(top, stand, base, screenFrame, screen, kb);
  } else if (kind === 'chair') {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.09, 0.56), primary);
    seat.position.y = 0.48;
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.52, 0.08), primary);
    back.position.set(0, 0.76, -0.24);
    for (const [lx, lz] of [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.028, 0.48, 10), wood);
      leg.position.set(lx, 0.24, lz);
      g.add(leg);
    }
    g.add(seat, back);
  } else if (kind === 'sofa') {
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.36, 0.88), primary);
    base.position.y = 0.28;
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.56, 0.24), primary);
    back.position.set(0, 0.64, -0.32);
    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 0.86), primary);
    armL.position.set(-0.88, 0.52, 0);
    const armR = armL.clone();
    armR.position.x = 0.88;
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.12), mat('#FDE047', 0.8, 0.02));
    cushion.position.set(-0.5, 0.58, -0.14);
    cushion.rotation.z = 0.2;
    g.add(base, back, armL, armR, cushion);
    for (const [lx, lz] of [[-0.82, -0.32], [0.82, -0.32], [-0.82, 0.32], [0.82, 0.32]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.14, 10), wood);
      leg.position.set(lx, 0.07, lz);
      g.add(leg);
    }
  } else if (kind === 'bookshelf') {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.9, 0.42), primary);
    frame.position.y = 0.95;
    g.add(frame);
    const bookColors = ['#EC4899', '#38BDF8', '#FACC15', '#10B981', '#A855F7'];
    for (let s = 0; s < 3; s++) {
      const sy = 0.45 + s * 0.52;
      const cavity = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.4, 0.44), dark);
      cavity.position.set(0, sy, 0.02);
      g.add(cavity);
      for (let b = 0; b < 4; b++) {
        const bk = new THREE.Mesh(
          new THREE.BoxGeometry(0.11, 0.28 + (b % 2) * 0.06, 0.26),
          mat(bookColors[(s + b) % bookColors.length], 0.65, 0.04),
        );
        bk.position.set(-0.3 + b * 0.16, sy - 0.04, 0.12);
        g.add(bk);
      }
    }
  } else if (kind === 'lamp') {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.08, 20), dark);
    base.position.y = 0.04;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 1.48, 14), dark);
    pole.position.y = 0.78;
    const shadeMat = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: mood === 'night' ? 1.2 : mood === 'sunset' ? 0.6 : 0.15,
      roughness: 0.45,
      side: THREE.DoubleSide,
    });
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.34, 0.42, 24, 1, true), shadeMat);
    shade.position.y = 1.56;
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 14, 14),
      new THREE.MeshBasicMaterial({ color: '#FEF9C3' }),
    );
    bulb.position.y = 1.5;
    g.add(base, pole, shade, bulb);
    if (mood !== 'day') {
      const glow = new THREE.PointLight('#FDE68A', mood === 'night' ? 4.2 : 2.0, 5.5, 2);
      glow.position.y = 1.45;
      g.add(glow);
    }
  } else if (kind === 'plant') {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.19, 0.42, 18), mat('#D97706', 0.75, 0.04));
    pot.position.y = 0.21;
    const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.06, 16), mat('#5C3A21', 0.9, 0.02));
    soil.position.y = 0.4;
    g.add(pot, soil);
    const leafCoords: Array<[number, number, number, number]> = [
      [0, 0.88, 0, 0.26],
      [-0.18, 0.72, 0.12, 0.2],
      [0.19, 0.74, -0.09, 0.21],
      [0.08, 0.68, 0.18, 0.18],
      [-0.1, 0.76, -0.17, 0.19],
    ];
    for (const [x, y, z, r] of leafCoords) {
      const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), primary);
      leaf.position.set(x, y, z);
      g.add(leaf);
    }
  } else if (kind === 'rug') {
    const rug = new THREE.Mesh(
      new THREE.CylinderGeometry(1.35, 1.35, 0.04, 36),
      mat(color, 0.92, 0.02, { polygonOffset: true, polygonOffsetFactor: -1 }),
    );
    rug.scale.set(1.25, 1, 0.9);
    rug.position.y = 0.02;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.05, 8, 36),
      mat('#FFFFFF', 0.9, 0.02),
    );
    ring.rotation.x = Math.PI / 2;
    ring.scale.set(1.25, 0.9, 1);
    ring.position.y = 0.042;
    g.add(rug, ring);
  } else if (kind === 'tvconsole') {
    const cabinet = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.5, 0.48), primary);
    cabinet.position.y = 0.3;
    const tvFrame = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.86, 0.07), dark);
    tvFrame.position.set(0, 1.05, -0.04);
    const tvScreen = new THREE.Mesh(
      new THREE.BoxGeometry(1.38, 0.76, 0.08),
      mat('#0F172A', 0.14, 0.4, { emissive: '#6366F1', emissiveIntensity: 0.32 }),
    );
    tvScreen.position.set(0, 1.05, -0.035);
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.12, 0.18), dark);
    stand.position.set(0, 0.59, -0.04);
    g.add(cabinet, tvFrame, tvScreen, stand);
  }

  enableShadows(g);
  return { group: g, update: () => {} };
}

// ============================================================
// 5. WORLD BUILDER ISLAND & LIVING OBJECTS
// ============================================================
export function buildWorldIsland(textures: PlaygroundTextureSet): THREE.Group {
  const g = new THREE.Group();

  // Grassy top deck (y = 0)
  const lawn = new THREE.Mesh(
    new THREE.CylinderGeometry(5.6, 5.2, 0.45, 42),
    new THREE.MeshStandardMaterial({ map: textures.grass, roughness: 0.86, metalness: 0.02 }),
  );
  lawn.position.y = -0.225;
  lawn.receiveShadow = true;
  g.add(lawn);

  // Layered rocky earth underside
  const dirt = new THREE.Mesh(
    new THREE.CylinderGeometry(5.1, 2.2, 1.9, 18),
    mat('#B57B4C', 0.9, 0.02),
  );
  dirt.position.y = -1.35;
  g.add(dirt);

  // Sparkling little pond on side
  const pond = new THREE.Mesh(
    new THREE.CylinderGeometry(1.35, 1.35, 0.05, 28),
    new THREE.MeshPhysicalMaterial({
      color: '#38BDF8',
      roughness: 0.12,
      metalness: 0.15,
      clearcoat: 1.0,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    }),
  );
  pond.scale.set(1.2, 1, 0.8);
  pond.position.set(2.4, 0.015, 2.2);
  g.add(pond);

  return g;
}

export function buildWorldItem(kind: string, color: string): AnimatedItemHandle {
  const g = new THREE.Group();
  const primary = mat(color, 0.56, 0.06);
  const trunkMat = mat('#854D27', 0.86, 0.02);
  let update: AnimatedItemHandle['update'] = () => {};

  if (kind === 'pine') {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.52, 10), trunkMat);
    trunk.position.y = 0.26;
    const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.68, 0.95, 8), primary);
    c1.position.y = 0.82;
    const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.52, 0.82, 8), primary);
    c2.position.y = 1.36;
    const c3 = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.68, 8), primary);
    c3.position.y = 1.82;
    g.add(trunk, c1, c2, c3);
  } else if (kind === 'roundtree') {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.72, 10), trunkMat);
    trunk.position.y = 0.36;
    const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 1), primary);
    crown.position.y = 1.15;
    const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.38, 1), mat('#4ADE80', 0.7, 0.02));
    puff.position.set(0.36, 1.0, 0.22);
    g.add(trunk, crown, puff);
  } else if (kind === 'cottage') {
    const walls = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.86, 1.1), mat('#FFF7ED', 0.75, 0.02));
    walls.position.y = 0.43;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.06, 0.68, 4), primary);
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 1.18;
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.48, 0.06), trunkMat);
    door.position.set(0, 0.24, 0.56);
    const winMat = mat('#FDE68A', 0.25, 0.1, { emissive: '#F59E0B', emissiveIntensity: 0.35 });
    const winL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.06), winMat);
    winL.position.set(-0.38, 0.48, 0.56);
    const winR = winL.clone();
    winR.position.x = 0.38;
    const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.52, 0.2), mat('#64748B', 0.7, 0.08));
    chimney.position.set(0.36, 1.26, -0.2);
    g.add(walls, roof, door, winL, winR, chimney);
  } else if (kind === 'tower') {
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.25, 0.95), primary);
    base.position.y = 1.125;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.16, 1.05), mat('#F8FAFC', 0.45, 0.2));
    cap.position.y = 2.3;
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.08, 0.65, 10), mat('#FACC15', 0.25, 0.8));
    spire.position.y = 2.68;
    const winMat = mat('#E0F2FE', 0.2, 0.4, { emissive: '#38BDF8', emissiveIntensity: 0.3 });
    for (let floor = 0; floor < 4; floor++) {
      for (const s of [-0.24, 0.24]) {
        const w = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 0.98), winMat);
        w.position.set(s, 0.45 + floor * 0.48, 0);
        g.add(w);
      }
    }
    g.add(base, cap, spire);
  } else if (kind === 'road') {
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(1.62, 0.06, 0.88),
      mat(color, 0.82, 0.04, { polygonOffset: true, polygonOffsetFactor: -1 }),
    );
    slab.position.y = 0.03;
    g.add(slab);
    for (const dx of [-0.46, 0, 0.46]) {
      const dash = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.07), mat('#FDE047', 0.6, 0.02));
      dash.position.set(dx, 0.035, 0);
      g.add(dash);
    }
  } else if (kind === 'windmill') {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.46, 1.75, 12), mat('#FFFBEB', 0.72, 0.03));
    body.position.y = 0.875;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.38, 12), primary);
    roof.position.y = 1.92;
    const hub = new THREE.Group();
    hub.position.set(0, 1.56, 0.34);
    const center = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.16, 14), mat('#1E293B', 0.3, 0.6));
    center.rotation.x = Math.PI / 2;
    hub.add(center);
    for (let i = 0; i < 4; i++) {
      const bladeWrap = new THREE.Group();
      bladeWrap.rotation.z = (i * Math.PI) / 2;
      const spar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.0, 0.04), trunkMat);
      spar.position.y = 0.5;
      const sail = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.78, 0.02), primary);
      sail.position.set(0.12, 0.58, 0);
      bladeWrap.add(spar, sail);
      hub.add(bladeWrap);
    }
    g.add(body, roof, hub);
    update = (time, speed) => {
      hub.rotation.z = -time * 1.4 * speed;
    };
  } else if (kind === 'balloon') {
    const floater = new THREE.Group();
    floater.position.y = 2.6;
    const env = new THREE.Mesh(new THREE.SphereGeometry(0.76, 22, 18), primary);
    env.scale.set(0.95, 1.15, 0.95);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.075, 10, 24), mat('#FDE047', 0.5, 0.08));
    band.rotation.x = Math.PI / 2;
    const basket = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.32, 0.38), trunkMat);
    basket.position.y = -1.25;
    floater.add(env, band, basket);
    for (const [rx, rz] of [[-0.14, -0.14], [0.14, -0.14], [-0.14, 0.14], [0.14, 0.14]]) {
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.68, 6), mat('#F8FAFC', 0.8, 0));
      rope.position.set(rx, -0.9, rz);
      floater.add(rope);
    }
    g.add(floater);
    update = (time) => {
      floater.position.y = 2.6 + Math.sin(time * 1.2) * 0.25;
      floater.rotation.y = Math.sin(time * 0.5) * 0.18;
    };
  } else if (kind === 'cloud') {
    const cloudGroup = new THREE.Group();
    cloudGroup.position.y = 3.2;
    const cm = mat(color, 0.92, 0.0);
    const puffs: Array<[number, number, number, number]> = [
      [0, 0, 0, 0.48],
      [-0.44, -0.06, 0.05, 0.36],
      [0.46, -0.05, -0.04, 0.38],
      [0.18, 0.16, 0.14, 0.32],
    ];
    for (const [x, y, z, r] of puffs) {
      const sp = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), cm);
      sp.position.set(x, y, z);
      cloudGroup.add(sp);
    }
    g.add(cloudGroup);
    update = (time) => {
      cloudGroup.position.y = 3.2 + Math.sin(time * 0.9) * 0.14;
      cloudGroup.position.x = Math.sin(time * 0.35) * 0.28;
    };
  } else if (kind === 'car') {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 1.02), primary);
    body.position.y = 0.22;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.22, 0.54), mat('#E0F2FE', 0.22, 0.3));
    cabin.position.set(0, 0.42, -0.06);
    const wheelMat = mat('#0F172A', 0.78, 0.12);
    for (const [wx, wz] of [[-0.29, -0.32], [0.29, -0.32], [-0.29, 0.32], [0.29, 0.32]]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.09, 14), wheelMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, 0.12, wz);
      g.add(wheel);
    }
    const hlMat = mat('#FEF9C3', 0.2, 0, { emissive: '#FDE047', emissiveIntensity: 0.7 });
    const hlL = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), hlMat);
    hlL.position.set(-0.18, 0.24, 0.51);
    const hlR = hlL.clone();
    hlR.position.x = 0.18;
    g.add(body, cabin, hlL, hlR);
    update = (time) => {
      body.position.y = 0.22 + Math.abs(Math.sin(time * 9)) * 0.014;
      cabin.position.y = 0.42 + Math.abs(Math.sin(time * 9)) * 0.014;
    };
  }

  enableShadows(g);
  return { group: g, update };
}

// ============================================================
// 6. LIGHTING CHALLENGE DIORAMA
// ============================================================
export function buildLightingDiorama(): { group: THREE.Group; character: ArticulatedCharacterRig } {
  const g = new THREE.Group();

  // Studio pedestal stage
  const stage = new THREE.Mesh(
    new THREE.CylinderGeometry(4.8, 5.2, 0.36, 48),
    mat('#F1F5F9', 0.62, 0.08),
  );
  stage.position.y = -0.18;
  stage.receiveShadow = true;
  g.add(stage);

  // Curved pastel architectural arch behind hero to catch dramatic shadows
  const archLeft = new THREE.Mesh(new THREE.BoxGeometry(0.55, 2.5, 0.55), mat('#E9D5FF', 0.68, 0.04));
  archLeft.position.set(-1.6, 1.25, -1.7);
  const archRight = archLeft.clone();
  archRight.position.x = 1.6;
  const archTop = new THREE.Mesh(
    new THREE.TorusGeometry(1.6, 0.28, 16, 36, Math.PI),
    mat('#E9D5FF', 0.68, 0.04),
  );
  archTop.position.set(0, 2.5, -1.7);
  g.add(archLeft, archRight, archTop);

  // Creator character standing in center to reveal warm/cool skin & rim lighting
  const character = buildCharacterRig({
    ...DEFAULT_CHARACTER,
    outfitColor: '#7C3AED',
    accentColor: '#F472B6',
    accessory: 'headphones',
    expression: 'happy',
  });
  character.group.position.set(0, 0, 0.25);
  character.group.scale.setScalar(1.1);
  g.add(character.group);

  // Chrome metallic trophy orb on pedestal (reveals reflections & rim highlights)
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.9, 24), mat('#CBD5E1', 0.5, 0.1));
  ped.position.set(-2.0, 0.45, 0.6);
  const chromeOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.38, 32, 24),
    new THREE.MeshPhysicalMaterial({
      color: '#F8FAFC',
      roughness: 0.1,
      metalness: 0.96,
      clearcoat: 1,
    }),
  );
  chromeOrb.position.set(-2.0, 1.28, 0.6);
  g.add(ped, chromeOrb);

  // Warm glowing studio lantern post on right
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.2, 12), mat('#1E293B', 0.4, 0.6));
  post.position.set(2.2, 1.1, 0.3);
  const lantern = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 20, 16),
    new THREE.MeshStandardMaterial({ color: '#FEF3C7', emissive: '#F59E0B', emissiveIntensity: 0.95, roughness: 0.2 }),
  );
  lantern.position.set(2.2, 2.26, 0.3);
  g.add(post, lantern);

  // Sculpted matte planter for shadow softness checks
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.26, 0.5, 16), mat('#F97316', 0.78, 0.02));
  pot.position.set(1.65, 0.25, -0.8);
  const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.48, 1), mat('#10B981', 0.78, 0.02));
  bush.position.set(1.65, 0.82, -0.8);
  g.add(pot, bush);

  enableShadows(g);
  return { group: g, character };
}

// ============================================================
// 7. MINI 3D THEME PARK GROUND & ANIMATED RIDES
// ============================================================
export function buildThemeParkGround(textures: PlaygroundTextureSet, isNight: boolean): THREE.Group {
  const g = new THREE.Group();

  // Lush park island
  const lawn = new THREE.Mesh(
    new THREE.CylinderGeometry(6.0, 5.7, 0.42, 48),
    new THREE.MeshStandardMaterial({ map: textures.grass, roughness: 0.86, metalness: 0.02 }),
  );
  lawn.position.y = -0.21;
  lawn.receiveShadow = true;
  g.add(lawn);

  // Festive central cobblestone plaza
  const plaza = new THREE.Mesh(
    new THREE.CylinderGeometry(3.8, 3.85, 0.06, 40),
    new THREE.MeshStandardMaterial({
      map: textures.plazaTile,
      roughness: 0.65,
      metalness: 0.04,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    }),
  );
  plaza.position.y = 0.02;
  plaza.receiveShadow = true;
  g.add(plaza);

  // Perimeter decorative fence posts + glowing festival bulbs
  const postMat = mat('#FFF7ED', 0.6, 0.06);
  const bulbColors = ['#FDE047', '#F472B6', '#38BDF8', '#A78BFA'];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const x = Math.cos(a) * 5.25;
    const z = Math.sin(a) * 5.25;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.55, 8), postMat);
    post.position.set(x, 0.275, z);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 10, 10),
      new THREE.MeshStandardMaterial({
        color: bulbColors[i % bulbColors.length],
        emissive: bulbColors[i % bulbColors.length],
        emissiveIntensity: isNight ? 1.5 : 0.35,
        roughness: 0.2,
      }),
    );
    bulb.position.set(x, 0.62, z);
    g.add(post, bulb);
  }

  return g;
}

export function buildParkItem(kind: string, color: string, isNight: boolean): AnimatedItemHandle {
  const g = new THREE.Group();
  const primary = mat(color, 0.44, 0.14);
  const white = mat('#FFFFFF', 0.48, 0.08);
  const dark = mat('#1E293B', 0.36, 0.5);
  let update: AnimatedItemHandle['update'] = () => {};

  if (kind === 'ferris') {
    // Support A-frame legs
    const legGeo = new THREE.CylinderGeometry(0.07, 0.09, 2.75, 10);
    for (const side of [-0.52, 0.52]) {
      const fLeg = new THREE.Mesh(legGeo, white);
      fLeg.position.set(side, 1.25, 0.56);
      fLeg.rotation.x = -0.34;
      const bLeg = new THREE.Mesh(legGeo, white);
      bLeg.position.set(side, 1.25, -0.56);
      bLeg.rotation.x = 0.34;
      g.add(fLeg, bLeg);
    }

    const base = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.2, 1.9), dark);
    base.position.y = 0.1;
    g.add(base);

    const wheelPivot = new THREE.Group();
    wheelPivot.position.set(0, 2.45, 0);
    g.add(wheelPivot);

    // Dual wheel rims
    for (const z of [-0.26, 0.26]) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.07, 12, 36), primary);
      rim.position.z = z;
      wheelPivot.add(rim);
    }

    const gondolas: THREE.Group[] = [];
    const gColors = ['#EC4899', '#38BDF8', '#FACC15', '#10B981', '#A855F7', '#F97316'];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.1, 8), white);
      spoke.rotation.z = a;
      wheelPivot.add(spoke);

      const podPivot = new THREE.Group();
      podPivot.position.set(Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0);
      const pod = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.34, 0.42),
        mat(gColors[i % gColors.length], 0.32, 0.12, {
          emissive: gColors[i % gColors.length],
          emissiveIntensity: isNight ? 0.4 : 0,
        }),
      );
      pod.position.y = -0.18;
      podPivot.add(pod);
      wheelPivot.add(podPivot);
      gondolas.push(podPivot);
    }

    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.85, 20),
      mat('#FDE047', 0.25, 0.65, { emissive: '#F59E0B', emissiveIntensity: isNight ? 0.8 : 0.1 }),
    );
    hub.rotation.x = Math.PI / 2;
    wheelPivot.add(hub);

    update = (time, speed) => {
      const rot = time * 0.55 * speed;
      wheelPivot.rotation.z = rot;
      // Keep gondolas upright under gravity
      for (const pod of gondolas) pod.rotation.z = -rot;
    };
  } else if (kind === 'carousel') {
    const platform = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.5, 0.22, 32), primary);
    platform.position.y = 0.11;
    g.add(platform);

    const spinGroup = new THREE.Group();
    g.add(spinGroup);

    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 1.75, 20), mat('#FDE047', 0.28, 0.72));
    core.position.y = 1.0;
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.62, 0.85, 16), primary);
    canopy.position.y = 2.15;
    const topper = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 14, 14),
      mat('#FEF9C3', 0.2, 0.3, { emissive: '#FACC15', emissiveIntensity: isNight ? 1.2 : 0.2 }),
    );
    topper.position.y = 2.65;
    spinGroup.add(core, canopy, topper);

    const horses: Array<{ mesh: THREE.Group; phase: number }> = [];
    const hColors = ['#FFFFFF', '#FDE047', '#38BDF8', '#F472B6', '#4ADE80', '#C084FC'];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.65, 8), mat('#F8FAFC', 0.25, 0.7));
      pole.position.set(Math.cos(a) * 1.02, 1.0, Math.sin(a) * 1.02);
      spinGroup.add(pole);

      const horse = new THREE.Group();
      const hMat = mat(hColors[i % hColors.length], 0.36, 0.08);
      const hBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.28, 6, 10), hMat);
      hBody.rotation.z = Math.PI / 2;
      const hHead = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), hMat);
      hHead.position.set(0.24, 0.16, 0);
      horse.add(hBody, hHead);
      horse.position.set(Math.cos(a) * 1.02, 0.85, Math.sin(a) * 1.02);
      horse.rotation.y = -a + Math.PI / 2;
      spinGroup.add(horse);
      horses.push({ mesh: horse, phase: i * 1.05 });
    }

    update = (time, speed) => {
      spinGroup.rotation.y = time * 0.9 * speed;
      for (const h of horses) {
        h.mesh.position.y = 0.78 + Math.sin(time * 3.0 * speed + h.phase) * 0.22;
      }
    };
  } else if (kind === 'droptower') {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 0.24, 24), dark);
    base.position.y = 0.12;
    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.42, 3.85, 0.42), primary);
    tower.position.y = 2.02;
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.38, 0.28, 16),
      mat('#FACC15', 0.25, 0.6, { emissive: '#F59E0B', emissiveIntensity: isNight ? 1.0 : 0.15 }),
    );
    cap.position.y = 4.05;
    g.add(base, tower, cap);

    const shuttle = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.14, 12, 24), mat('#F472B6', 0.35, 0.2));
    ring.rotation.x = Math.PI / 2;
    shuttle.add(ring);
    shuttle.position.y = 0.8;
    g.add(shuttle);

    update = (time, speed) => {
      const cyc = (time * 0.45 * speed) % 1;
      if (cyc < 0.68) {
        // Steady thrilling climb
        shuttle.position.y = 0.55 + (cyc / 0.68) * 3.15;
      } else if (cyc < 0.78) {
        // Dramatic pause at top
        shuttle.position.y = 3.7;
      } else {
        // Free-fall drop + gentle bounce
        const d = (cyc - 0.78) / 0.22;
        shuttle.position.y = 3.7 - d * d * 3.15;
      }
    };
  } else if (kind === 'swing') {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.2, 24), primary);
    base.position.y = 0.1;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 2.55, 16), white);
    pole.position.y = 1.38;
    g.add(base, pole);

    const top = new THREE.Group();
    top.position.y = 2.65;
    top.rotation.z = 0.08;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.32, 0.56, 16), primary);
    top.add(roof);
    const chairs: THREE.Group[] = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const pivot = new THREE.Group();
      pivot.position.set(Math.cos(a) * 1.15, -0.22, Math.sin(a) * 1.15);
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.15, 6), dark);
      chain.position.y = -0.58;
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.22), mat('#FACC15', 0.4, 0.2));
      seat.position.y = -1.16;
      pivot.add(chain, seat);
      pivot.rotation.y = -a;
      top.add(pivot);
      chairs.push(pivot);
    }
    g.add(top);

    update = (time, speed) => {
      top.rotation.y = time * 1.65 * speed;
      const tilt = 0.35 + Math.sin(time * 2) * 0.08;
      for (const c of chairs) c.rotation.z = -tilt;
    };
  } else if (kind === 'stall') {
    const counter = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.72, 0.82), white);
    counter.position.y = 0.36;
    const trim = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.16, 0.86), primary);
    trim.position.y = 0.72;
    for (const [px, pz] of [[-0.56, -0.34], [0.56, -0.34], [-0.56, 0.34], [0.56, 0.34]]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 8), dark);
      p.position.set(px, 1.15, pz);
      g.add(p);
    }
    const awning = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.18, 1.12), primary);
    awning.position.set(0, 1.62, 0);
    awning.rotation.x = 0.08;
    const sign = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 14), mat('#FDE047', 0.4, 0.05));
    sign.position.set(0, 1.9, 0.1);
    g.add(counter, trim, awning, sign);
  } else if (kind === 'lamp') {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 2.1, 10), dark);
    pole.position.y = 1.05;
    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 16, 16),
      new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: isNight ? 1.8 : 0.35,
        roughness: 0.2,
      }),
    );
    globe.position.y = 2.18;
    g.add(pole, globe);
    if (isNight) {
      const pl = new THREE.PointLight(color, 3.8, 6.2, 2);
      pl.position.y = 2.18;
      g.add(pl);
    }
  } else if (kind === 'arch') {
    const bColors = [color, '#38BDF8', '#FACC15', '#A855F7', '#10B981'];
    for (let i = 0; i < 11; i++) {
      const a = (i / 10) * Math.PI;
      const b = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 14, 12),
        mat(bColors[i % bColors.length], 0.26, 0.14),
      );
      b.position.set(Math.cos(a) * 1.15, Math.sin(a) * 1.55 + 0.18, 0);
      g.add(b);
    }
  } else if (kind === 'parktree') {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.65, 10), mat('#854D27', 0.85, 0.02));
    trunk.position.y = 0.325;
    const top = new THREE.Mesh(new THREE.DodecahedronGeometry(0.56, 1), primary);
    top.position.y = 1.12;
    g.add(trunk, top);
  } else if (kind === 'visitor') {
    const rig = buildCharacterRig({
      ...DEFAULT_CHARACTER,
      outfitColor: color,
      accessory: 'cap',
      hairStyle: 'short',
      expression: 'excited',
    });
    rig.group.scale.setScalar(0.52);
    g.add(rig.group);
    update = (time, speed) => {
      rig.group.position.y = Math.abs(Math.sin(time * 4.5 * speed)) * 0.12;
      rig.rightArm.rotation.z = -2.2 + Math.sin(time * 6 * speed) * 0.45;
      rig.leftArm.rotation.z = 0.2;
    };
  }

  enableShadows(g);
  return { group: g, update };
}
