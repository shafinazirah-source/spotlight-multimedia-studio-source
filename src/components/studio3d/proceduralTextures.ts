import * as THREE from 'three';

export interface PlaygroundTextureSet {
  woodFloor: THREE.CanvasTexture;
  marbleFloor: THREE.CanvasTexture;
  carpetFloor: THREE.CanvasTexture;
  grass: THREE.CanvasTexture;
  plazaTile: THREE.CanvasTexture;
  fabric: THREE.CanvasTexture;
  carbon: THREE.CanvasTexture;
  speckled: THREE.CanvasTexture;
  watchDial: THREE.CanvasTexture;
  bottleLabel: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finishTexture(
  canvas: HTMLCanvasElement,
  anisotropy: number,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = anisotropy;
  return tex;
}

export function createPlaygroundTextures(maxAnisotropy: number): PlaygroundTextureSet {
  // 1. Warm oak wood floor planks
  const [wdC, wd] = makeCanvas(512, 512);
  wd.fillStyle = '#C99B6D';
  wd.fillRect(0, 0, 512, 512);
  const plankH = 64;
  for (let row = 0; row < 8; row++) {
    const shade = row % 3 === 0 ? '#BE8E5F' : row % 3 === 1 ? '#CCA074' : '#C39466';
    wd.fillStyle = shade;
    wd.fillRect(0, row * plankH, 512, plankH - 2);
    for (let i = 0; i < 12; i++) {
      wd.strokeStyle = i % 2 === 0 ? 'rgba(92,50,24,0.14)' : 'rgba(255,235,212,0.14)';
      wd.lineWidth = 1.6;
      wd.beginPath();
      const yBase = row * plankH + (i / 12) * plankH;
      for (let x = 0; x <= 512; x += 24) {
        const dy = Math.sin(x * 0.025 + row * 1.4 + i) * 3;
        if (x === 0) wd.moveTo(x, yBase + dy);
        else wd.lineTo(x, yBase + dy);
      }
      wd.stroke();
    }
    const offset = (row % 2) * 180 + 90;
    wd.fillStyle = 'rgba(78,44,20,0.35)';
    wd.fillRect(0, row * plankH + plankH - 2, 512, 2);
    wd.fillRect(offset, row * plankH, 2, plankH);
  }
  const woodFloor = finishTexture(wdC, maxAnisotropy, 2, 2);

  // 2. Soft cream marble tiles
  const [mbC, mb] = makeCanvas(512, 512);
  mb.fillStyle = '#F5F3F7';
  mb.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 24; i++) {
    mb.strokeStyle = i % 2 === 0 ? 'rgba(148,163,184,0.22)' : 'rgba(196,181,253,0.18)';
    mb.lineWidth = 1.5 + (i % 3);
    mb.beginPath();
    let x = (i * 53) % 512;
    let y = (i * 37) % 512;
    mb.moveTo(x, y);
    for (let s = 0; s < 5; s++) {
      x += Math.sin(i + s * 1.7) * 80 + 30;
      y += Math.cos(i * 0.8 + s) * 65 + 20;
      mb.lineTo(x, y);
    }
    mb.stroke();
  }
  mb.strokeStyle = 'rgba(148,163,184,0.32)';
  mb.lineWidth = 3;
  for (let g = 0; g <= 512; g += 128) {
    mb.beginPath();
    mb.moveTo(g, 0);
    mb.lineTo(g, 512);
    mb.stroke();
    mb.beginPath();
    mb.moveTo(0, g);
    mb.lineTo(512, g);
    mb.stroke();
  }
  const marbleFloor = finishTexture(mbC, maxAnisotropy, 2, 2);

  // 3. Soft woven pastel carpet
  const [cpC, cp] = makeCanvas(256, 256);
  cp.fillStyle = '#E9E2F5';
  cp.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 8) {
    for (let x = 0; x < 256; x += 8) {
      const alt = ((x + y) / 8) % 2 === 0;
      cp.fillStyle = alt ? 'rgba(167,139,250,0.18)' : 'rgba(255,255,255,0.22)';
      cp.fillRect(x, y, 4, 4);
      cp.fillRect(x + 4, y + 4, 4, 4);
    }
  }
  const carpetFloor = finishTexture(cpC, maxAnisotropy, 4, 4);

  // 4. Stylized meadow grass
  const [grC, gr] = makeCanvas(512, 512);
  gr.fillStyle = '#6BCB77';
  gr.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 480; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const y = (Math.sin(i * 78.233) * 43758.5453) % 1;
    const px = Math.abs(x) * 512;
    const py = Math.abs(y) * 512;
    gr.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.10)' : i % 2 === 0 ? 'rgba(22,163,74,0.20)' : 'rgba(163,230,53,0.18)';
    gr.beginPath();
    gr.ellipse(px, py, 8 + (i % 6), 4 + (i % 4), (i % 5) * 0.4, 0, Math.PI * 2);
    gr.fill();
  }
  const grass = finishTexture(grC, maxAnisotropy, 2, 2);

  // 5. Cobblestone plaza tile
  const [plC, pl] = makeCanvas(512, 512);
  pl.fillStyle = '#F5EAE0';
  pl.fillRect(0, 0, 512, 512);
  const ts = 64;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const off = (r % 2) * (ts / 2);
      const colors = ['#FDF2F8', '#FEF3C7', '#E0F2FE', '#F3E8FF'];
      pl.fillStyle = colors[(r * 3 + c) % colors.length];
      pl.strokeStyle = 'rgba(120,113,108,0.20)';
      pl.lineWidth = 3;
      const x = (c * ts + off) % 512;
      pl.fillRect(x + 3, r * ts + 3, ts - 6, ts - 6);
      pl.strokeRect(x + 3, r * ts + 3, ts - 6, ts - 6);
    }
  }
  const plazaTile = finishTexture(plC, maxAnisotropy, 2, 2);

  // 6. Fabric weave texture (product designer)
  const [fbC, fb] = makeCanvas(256, 256);
  fb.fillStyle = '#EAEAEA';
  fb.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 8) {
    for (let x = 0; x < 256; x += 8) {
      const even = ((x + y) / 8) % 2 === 0;
      fb.fillStyle = even ? 'rgba(255,255,255,0.45)' : 'rgba(100,116,139,0.22)';
      fb.fillRect(x, y, 7, 3);
      fb.fillStyle = even ? 'rgba(100,116,139,0.20)' : 'rgba(255,255,255,0.35)';
      fb.fillRect(x, y + 4, 3, 4);
    }
  }
  const fabric = finishTexture(fbC, maxAnisotropy, 3, 3);

  // 7. Carbon fiber weave texture
  const [cbC, cb] = makeCanvas(256, 256);
  cb.fillStyle = '#475569';
  cb.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    for (let x = 0; x < 256; x += 16) {
      cb.fillStyle = '#1E293B';
      cb.fillRect(x, y, 8, 8);
      cb.fillRect(x + 8, y + 8, 8, 8);
      cb.fillStyle = 'rgba(255,255,255,0.12)';
      cb.fillRect(x + 8, y, 8, 3);
      cb.fillRect(x, y + 8, 8, 3);
    }
  }
  const carbon = finishTexture(cbC, maxAnisotropy, 4, 4);

  // 8. Speckled terrazzo / athletic texture
  const [spC, sp] = makeCanvas(256, 256);
  sp.fillStyle = '#F1F5F9';
  sp.fillRect(0, 0, 256, 256);
  const speckColors = ['#7C3AED', '#EC4899', '#38BDF8', '#FACC15', '#334155', '#FFFFFF'];
  for (let i = 0; i < 320; i++) {
    const px = Math.abs(Math.sin(i * 91.7) * 256) % 256;
    const py = Math.abs(Math.cos(i * 47.3) * 256) % 256;
    sp.fillStyle = speckColors[i % speckColors.length];
    sp.globalAlpha = 0.65;
    sp.beginPath();
    sp.arc(px, py, 1.5 + (i % 4), 0, Math.PI * 2);
    sp.fill();
  }
  sp.globalAlpha = 1;
  const speckled = finishTexture(spC, maxAnisotropy, 2, 2);

  // 9. Crisp Watch Dial texture
  const [dlC, dl] = makeCanvas(512, 512);
  const rad = dl.createRadialGradient(256, 256, 20, 256, 256, 250);
  rad.addColorStop(0, '#FFFFFF');
  rad.addColorStop(0.85, '#F1F5F9');
  rad.addColorStop(1, '#CBD5E1');
  dl.fillStyle = rad;
  dl.fillRect(0, 0, 512, 512);
  dl.strokeStyle = '#334155';
  dl.lineWidth = 6;
  dl.beginPath();
  dl.arc(256, 256, 234, 0, Math.PI * 2);
  dl.stroke();
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const isHour = i % 5 === 0;
    const r0 = isHour ? 185 : 210;
    const r1 = 224;
    dl.strokeStyle = isHour ? '#0F172A' : '#64748B';
    dl.lineWidth = isHour ? 9 : 3;
    dl.beginPath();
    dl.moveTo(256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0);
    dl.lineTo(256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1);
    dl.stroke();
  }
  dl.fillStyle = '#0F172A';
  dl.font = 'bold 34px "Plus Jakarta Sans", sans-serif';
  dl.textAlign = 'center';
  dl.textBaseline = 'middle';
  dl.fillText('12', 256, 146);
  dl.fillText('6', 256, 368);
  dl.fillText('3', 368, 258);
  dl.fillText('9', 144, 258);
  dl.fillStyle = '#7C3AED';
  dl.font = 'bold 20px "DM Sans", sans-serif';
  dl.fillText('SPOTLIGHT', 256, 198);
  const watchDial = new THREE.CanvasTexture(dlC);
  watchDial.colorSpace = THREE.SRGBColorSpace;
  watchDial.anisotropy = maxAnisotropy;

  // 10. Bottle wrap label texture
  const [blC, bl] = makeCanvas(512, 256);
  bl.fillStyle = '#FFFFFF';
  bl.fillRect(0, 0, 512, 256);
  bl.fillStyle = 'rgba(124,58,237,0.14)';
  bl.fillRect(0, 0, 512, 46);
  bl.fillRect(0, 210, 512, 46);
  bl.fillStyle = '#0F172A';
  bl.font = '800 42px "Plus Jakarta Sans", sans-serif';
  bl.textAlign = 'center';
  bl.textBaseline = 'middle';
  bl.fillText('SPOTLIGHT STUDIO', 256, 118);
  bl.fillStyle = '#64748B';
  bl.font = '600 20px "DM Sans", sans-serif';
  bl.fillText('CREATIVE EDITION · 750 ML', 256, 162);
  const bottleLabel = new THREE.CanvasTexture(blC);
  bottleLabel.colorSpace = THREE.SRGBColorSpace;
  bottleLabel.anisotropy = maxAnisotropy;

  // 11. Soft radial contact shadow
  const [shC, sh] = makeCanvas(256, 256);
  const sGrad = sh.createRadialGradient(128, 128, 10, 128, 128, 120);
  sGrad.addColorStop(0, 'rgba(15,23,42,0.42)');
  sGrad.addColorStop(0.55, 'rgba(15,23,42,0.18)');
  sGrad.addColorStop(1, 'rgba(15,23,42,0)');
  sh.fillStyle = sGrad;
  sh.fillRect(0, 0, 256, 256);
  const contactShadow = new THREE.CanvasTexture(shC);

  return {
    woodFloor,
    marbleFloor,
    carpetFloor,
    grass,
    plazaTile,
    fabric,
    carbon,
    speckled,
    watchDial,
    bottleLabel,
    contactShadow,
    dispose: () => {
      woodFloor.dispose();
      marbleFloor.dispose();
      carpetFloor.dispose();
      grass.dispose();
      plazaTile.dispose();
      fabric.dispose();
      carbon.dispose();
      speckled.dispose();
      watchDial.dispose();
      bottleLabel.dispose();
      contactShadow.dispose();
    },
  };
}
