import React, { useState } from 'react';
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Crop,
  Move,
  Palette,
  RotateCw,
  Square,
} from 'lucide-react';
import type { AppLanguage } from '../../utils/i18n';
import { soundFX } from '../../utils/soundEffects';
import { ReadAloudButton } from '../ReadAloudButton';

interface Chapter2LabProps {
  lang?: AppLanguage;
  onExplore: () => void;
}

interface CanvasItem {
  id: 'box' | 'badge' | 'text';
  labelEn: string;
  labelMs: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  zIndex: number;
  bg: string;
  text: string;
}

export const Chapter2Lab: React.FC<Chapter2LabProps> = ({ lang = 'en', onExplore }) => {
  const isMs = lang === 'ms';
  const [orientation, setOrientation] = useState<'landscape' | 'portrait'>('landscape');
  const [freeRotate, setFreeRotate] = useState(false);
  const [selectedId, setSelectedId] = useState<'box' | 'badge' | 'text'>('text');

  const [items, setItems] = useState<CanvasItem[]>([
    {
      id: 'box',
      labelEn: 'Bookmark Frame',
      labelMs: 'Bingkai Penanda Buku',
      x: 24,
      y: 26,
      width: 120,
      height: 170,
      rotation: 0,
      zIndex: 1,
      bg: '#FFEDD5',
      text: '2" × 6" Frame',
    },
    {
      id: 'badge',
      labelEn: 'Design Shape',
      labelMs: 'Bentuk Reka Bentuk',
      x: 165,
      y: 45,
      width: 110,
      height: 110,
      rotation: 8,
      zIndex: 2,
      bg: '#FB7185',
      text: 'Shape',
    },
    {
      id: 'text',
      labelEn: 'Rotated Text Box',
      labelMs: 'Kotak Teks Berputar',
      x: 70,
      y: 80,
      width: 145,
      height: 58,
      rotation: -12,
      zIndex: 3,
      bg: '#FFFFFF',
      text: 'Reading Rocks!',
    },
  ]);

  const [dragInfo, setDragInfo] = useState<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const [cropLeft, setCropLeft] = useState(10);
  const [cropRight, setCropRight] = useState(10);
  const [cropTop, setCropTop] = useState(8);
  const [cropBottom, setCropBottom] = useState(12);
  const [photoColor, setPhotoColor] = useState<'original' | 'grayscale' | 'washout' | 'recolor'>('original');

  const selectedItem = items.find((i) => i.id === selectedId) || items[0];

  const updateSelected = (patch: Partial<CanvasItem>) => {
    setItems((prev) => prev.map((it) => (it.id === selectedId ? { ...it, ...patch } : it)));
    onExplore();
  };

  const bringToFront = () => {
    soundFX.playPop();
    const maxZ = Math.max(...items.map((i) => i.zIndex));
    updateSelected({ zIndex: maxZ + 1 });
  };

  const sendToBack = () => {
    soundFX.playPop();
    const minZ = Math.min(...items.map((i) => i.zIndex));
    updateSelected({ zIndex: Math.max(0, minZ - 1) });
  };

  const handlePointerDown = (e: React.PointerEvent, item: CanvasItem) => {
    e.stopPropagation();
    setSelectedId(item.id);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setDragInfo({
      id: item.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: item.x,
      origY: item.y,
    });
    onExplore();
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragInfo) return;
    const dx = e.clientX - dragInfo.startX;
    const dy = e.clientY - dragInfo.startY;
    setItems((prev) =>
      prev.map((it) =>
        it.id === dragInfo.id
          ? {
              ...it,
              x: Math.max(6, Math.min(240, dragInfo.origX + dx)),
              y: Math.max(6, Math.min(180, dragInfo.origY + dy)),
            }
          : it,
      ),
    );
  };

  const handlePointerUp = () => {
    setDragInfo(null);
  };

  const imageFilterStyle =
    photoColor === 'grayscale'
      ? 'grayscale(100%)'
      : photoColor === 'washout'
        ? 'brightness(138%) contrast(55%) saturate(45%)'
        : photoColor === 'recolor'
          ? 'sepia(85%) hue-rotate(-25deg) saturate(150%)'
          : 'none';

  return (
    <div className="space-y-6">
      {/* 1. Interactive Object Manipulation Studio */}
      <div className="rounded-2xl border border-orange-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
              <Move className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-slate-900">
                {isMs ? 'Kanvas Reka Bentuk Grafik Interaktif' : 'Interactive Graphic Design Canvas'}
              </h3>
              <p className="text-xs text-slate-500">
                {isMs
                  ? 'Seret objek terus, tukar Portrait/Landscape, ubah saiz dimensi, hidupkan Free Rotate (pemegang hijau), dan uji Susunan Lapisan.'
                  : 'Drag objects directly, toggle Portrait/Landscape, resize dimensions, switch Free Rotate (green handles), and test Layer Order.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ReadAloudButton
              id={`ch2-lab-canvas-${lang}`}
              text={
                isMs
                  ? 'Kanvas Reka Bentuk Grafik Interaktif. Seret objek terus, tukar Portrait atau Landscape, ubah saiz dimensi, hidupkan Free Rotate pemegang hijau, dan uji Susunan Lapisan.'
                  : 'Interactive Graphic Design Canvas. Drag objects directly, toggle Portrait or Landscape, resize dimensions, switch Free Rotate green handles, and test Layer Order.'
              }
              lang={lang}
            />
            <div className="inline-flex rounded-lg border border-orange-200 bg-orange-50 p-1">
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setOrientation('landscape');
                  onExplore();
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                  orientation === 'landscape' ? 'bg-orange-600 text-white' : 'text-orange-900 hover:bg-orange-100'
                }`}
              >
                Landscape
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setOrientation('portrait');
                  onExplore();
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                  orientation === 'portrait' ? 'bg-orange-600 text-white' : 'text-orange-900 hover:bg-orange-100'
                }`}
              >
                Portrait
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                soundFX.playPop();
                setFreeRotate((r) => !r);
                onExplore();
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                freeRotate
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <RotateCw className="w-3.5 h-3.5" />
              {isMs
                ? `Free Rotate: ${freeRotate ? 'Pemegang Hijau' : 'Mati'}`
                : `Free Rotate: ${freeRotate ? 'Green Handles' : 'Off'}`}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Interactive Drag Canvas */}
          <div className="lg:col-span-7 rounded-xl bg-slate-100 border border-slate-200 p-4 flex items-center justify-center min-h-[290px]">
            <div
              className={`bg-white border-2 border-dashed border-orange-300 shadow-md relative overflow-hidden transition-all duration-300 ${
                orientation === 'landscape' ? 'w-full max-w-[420px] h-[250px]' : 'w-[250px] h-[300px]'
              }`}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
            >
              {items.map((item) => {
                const isSelected = item.id === selectedId;
                const handleColor = freeRotate ? 'bg-emerald-500 border-emerald-800' : 'bg-white border-slate-800';
                return (
                  <div
                    key={item.id}
                    onPointerDown={(e) => handlePointerDown(e, item)}
                    style={{
                      left: `${item.x}px`,
                      top: `${item.y}px`,
                      width: `${item.width}px`,
                      height: `${item.height}px`,
                      transform: `rotate(${item.rotation}deg)`,
                      zIndex: item.zIndex,
                      backgroundColor: item.bg,
                    }}
                    className={`absolute cursor-move select-none flex items-center justify-center p-2 text-center shadow-xs transition-shadow ${
                      item.id === 'badge' ? 'rounded-full text-white font-bold' : 'rounded-sm border border-orange-400 text-slate-900 font-semibold'
                    } ${isSelected ? 'ring-2 ring-orange-600' : ''}`}
                  >
                    <span className="text-xs leading-tight pointer-events-none">{item.text}</span>

                    {isSelected && (
                      <>
                        <span className={`w-2.5 h-2.5 rounded-full border absolute -top-1.5 -left-1.5 ${handleColor}`} />
                        <span className={`w-2.5 h-2.5 rounded-full border absolute -top-1.5 -right-1.5 ${handleColor}`} />
                        <span className={`w-2.5 h-2.5 rounded-full border absolute -bottom-1.5 -left-1.5 ${handleColor}`} />
                        <span className={`w-2.5 h-2.5 rounded-full border absolute -bottom-1.5 -right-1.5 ${handleColor}`} />
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Inspector Controls */}
          <div className="lg:col-span-5 rounded-xl border border-orange-200 bg-orange-50/70 p-4 space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-orange-800">
                {isMs ? 'Dipilih:' : 'Selected:'} {isMs ? selectedItem.labelMs : selectedItem.labelEn}
              </span>
              <span className="text-xs font-mono tabular-nums text-slate-600">
                {isMs ? 'Lapisan' : 'Layer'} z:{selectedItem.zIndex}
              </span>
            </div>

            <div>
              <label htmlFor="ch2-obj-text" className="block text-xs font-semibold text-slate-700 mb-1">
                {isMs ? 'Label Teks Objek' : 'Object Text Label'}
              </label>
              <input
                id="ch2-obj-text"
                type="text"
                value={selectedItem.text}
                onChange={(e) => updateSelected({ text: e.target.value })}
                className="w-full rounded-lg border border-orange-200 bg-white px-3 py-1.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="ch2-w" className="block text-xs font-semibold text-slate-700 mb-1">
                  {isMs ? 'Lebar:' : 'Width:'}{' '}
                  <span className="font-mono tabular-nums">{selectedItem.width}px</span>
                </label>
                <input
                  id="ch2-w"
                  type="range"
                  min={70}
                  max={210}
                  value={selectedItem.width}
                  onChange={(e) => updateSelected({ width: Number(e.target.value) })}
                  className="w-full accent-orange-600"
                />
              </div>
              <div>
                <label htmlFor="ch2-h" className="block text-xs font-semibold text-slate-700 mb-1">
                  {isMs ? 'Tinggi:' : 'Height:'}{' '}
                  <span className="font-mono tabular-nums">{selectedItem.height}px</span>
                </label>
                <input
                  id="ch2-h"
                  type="range"
                  min={42}
                  max={190}
                  value={selectedItem.height}
                  onChange={(e) => updateSelected({ height: Number(e.target.value) })}
                  className="w-full accent-orange-600"
                />
              </div>
            </div>

            <div>
              <label htmlFor="ch2-rot" className="block text-xs font-semibold text-slate-700 mb-1">
                {isMs ? 'Putaran Bebas 360°:' : '360° Free Rotation:'}{' '}
                <span className="font-mono tabular-nums">{selectedItem.rotation}°</span>
              </label>
              <input
                id="ch2-rot"
                type="range"
                min={-180}
                max={180}
                value={selectedItem.rotation}
                onChange={(e) => {
                  setFreeRotate(true);
                  updateSelected({ rotation: Number(e.target.value) });
                }}
                className="w-full accent-emerald-600"
              />
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={bringToFront}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-orange-300 text-slate-800 hover:bg-orange-100"
              >
                <ArrowUpFromLine className="w-3.5 h-3.5 text-orange-600" />
                {isMs ? 'Bawa ke Hadapan' : 'Bring to Front'}
              </button>
              <button
                type="button"
                onClick={sendToBack}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-orange-300 text-slate-800 hover:bg-orange-100"
              >
                <ArrowDownToLine className="w-3.5 h-3.5 text-orange-600" />
                {isMs ? 'Hantar ke Belakang' : 'Send to Back'}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  updateSelected({ x: selectedItem.x + 4 });
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              >
                <Square className="w-3 h-3" />
                {isMs ? 'Anjak →' : 'Nudge →'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Interactive Photo Cropping & Recoloring Studio */}
      <div className="rounded-2xl border border-orange-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center">
              <Crop className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-slate-900">
                {isMs ? 'Alat Pemangkasan (Crop) & Pewarnaan Semula Foto Interaktif' : 'Interactive Photo Cropper & Recolor Tool'}
              </h3>
              <p className="text-xs text-slate-500">
                {isMs
                  ? 'Seret pelaras crop untuk membuang bahagian tepi, kemudian bandingkan Original, Grayscale dan Washout supaya teks bertindan mudah dibaca.'
                  : 'Drag the crop sliders to trim unwanted margins, then compare Original, Grayscale, and Washout for readable overlay text.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <ReadAloudButton
              id={`ch2-lab-cropper-${lang}`}
              text={
                isMs
                  ? 'Alat Pemangkasan dan Pewarnaan Semula Foto Interaktif. Seret pelaras crop untuk membuang bahagian tepi, kemudian bandingkan Original, Grayscale dan Washout supaya teks bertindan mudah dibaca.'
                  : 'Interactive Photo Cropper and Recolor Tool. Drag the crop sliders to trim unwanted margins, then compare Original, Grayscale, and Washout for readable overlay text.'
              }
              lang={lang}
              variant="subtle"
            />
            {(
              [
                { id: 'original', labelEn: 'Original', labelMs: 'Asal (Original)' },
                { id: 'grayscale', labelEn: 'Grayscale', labelMs: 'Grayscale' },
                { id: 'washout', labelEn: 'Washout', labelMs: 'Washout' },
                { id: 'recolor', labelEn: 'Recolor', labelMs: 'Warna Semula' },
              ] as const
            ).map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => {
                  soundFX.playPop();
                  setPhotoColor(mode.id);
                  onExplore();
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  photoColor === mode.id
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-rose-50'
                }`}
              >
                <Palette className="w-3.5 h-3.5" />
                {isMs ? mode.labelMs : mode.labelEn}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 flex justify-center bg-slate-100 rounded-xl p-5 border border-slate-200">
            <div className="relative w-full max-w-[380px] h-[210px] bg-slate-800 rounded-lg overflow-hidden shadow-md">
              <div
                className="w-full h-full transition-all duration-200"
                style={{
                  filter: imageFilterStyle,
                  clipPath: `inset(${cropTop}% ${cropRight}% ${cropBottom}% ${cropLeft}%)`,
                }}
              >
                <svg viewBox="0 0 380 210" className="w-full h-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#FDE68A" />
                    </linearGradient>
                  </defs>
                  <rect width="380" height="210" fill="url(#skyGrad)" />
                  <circle cx="290" cy="54" r="24" fill="#F97316" />
                  <path d="M0 165 L95 95 L175 150 L255 82 L380 165 L380 210 L0 210 Z" fill="#0F766E" />
                  <path d="M0 175 L120 120 L230 175 L310 130 L380 175 L380 210 L0 210 Z" fill="#115E59" />
                  <rect x="45" y="130" width="52" height="50" fill="#F59E0B" rx="3" />
                  <polygon points="40,130 71,105 102,130" fill="#B91C1C" />
                </svg>
              </div>

              {/* Thick Black Crop Guides */}
              <div
                className="pointer-events-none absolute border-2 border-slate-950"
                style={{
                  top: `${cropTop}%`,
                  right: `${cropRight}%`,
                  bottom: `${cropBottom}%`,
                  left: `${cropLeft}%`,
                }}
              >
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-6 h-1.5 bg-slate-950" />
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-1.5 bg-slate-950" />
                <span className="absolute top-1/2 -left-1 -translate-y-1/2 w-1.5 h-6 bg-slate-950" />
                <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-1.5 h-6 bg-slate-950" />
              </div>

              <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
                <p className="font-heading font-bold text-center text-sm sm:text-base text-slate-900 bg-white/25 backdrop-blur-[1px] px-3 py-1.5 rounded">
                  {isMs
                    ? '“Buku membuka pintu ke dunia baharu yang luas.”'
                    : '“Books open doors to brand-new worlds.”'}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="crop-left" className="block text-xs font-semibold text-slate-700">
                  {isMs ? 'Crop Kiri:' : 'Crop Left:'}{' '}
                  <span className="font-mono tabular-nums">{cropLeft}%</span>
                </label>
                <input
                  id="crop-left"
                  type="range"
                  min={0}
                  max={35}
                  value={cropLeft}
                  onChange={(e) => {
                    setCropLeft(Number(e.target.value));
                    onExplore();
                  }}
                  className="w-full accent-rose-600"
                />
              </div>
              <div>
                <label htmlFor="crop-right" className="block text-xs font-semibold text-slate-700">
                  {isMs ? 'Crop Kanan:' : 'Crop Right:'}{' '}
                  <span className="font-mono tabular-nums">{cropRight}%</span>
                </label>
                <input
                  id="crop-right"
                  type="range"
                  min={0}
                  max={35}
                  value={cropRight}
                  onChange={(e) => {
                    setCropRight(Number(e.target.value));
                    onExplore();
                  }}
                  className="w-full accent-rose-600"
                />
              </div>
              <div>
                <label htmlFor="crop-top" className="block text-xs font-semibold text-slate-700">
                  {isMs ? 'Crop Atas:' : 'Crop Top:'}{' '}
                  <span className="font-mono tabular-nums">{cropTop}%</span>
                </label>
                <input
                  id="crop-top"
                  type="range"
                  min={0}
                  max={30}
                  value={cropTop}
                  onChange={(e) => {
                    setCropTop(Number(e.target.value));
                    onExplore();
                  }}
                  className="w-full accent-rose-600"
                />
              </div>
              <div>
                <label htmlFor="crop-bottom" className="block text-xs font-semibold text-slate-700">
                  {isMs ? 'Crop Bawah:' : 'Crop Bottom:'}{' '}
                  <span className="font-mono tabular-nums">{cropBottom}%</span>
                </label>
                <input
                  id="crop-bottom"
                  type="range"
                  min={0}
                  max={30}
                  value={cropBottom}
                  onChange={(e) => {
                    setCropBottom(Number(e.target.value));
                    onExplore();
                  }}
                  className="w-full accent-rose-600"
                />
              </div>
            </div>

            <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-3 flex items-start justify-between gap-2 text-xs text-slate-700 leading-relaxed">
              <div>
                <strong className="text-slate-900">
                  {isMs ? 'Perhatikan ujian kontras:' : 'Notice the contrast test:'}
                </strong>{' '}
                {isMs
                  ? 'Cuba tukar ke mod Washout—seperti yang diajar dalam Pelajaran 2-2, mencerahkan foto membolehkan teks puisi gelap di atas penanda buku kekal tajam dan mudah dibaca!'
                  : 'Try switching to Washout—just like Lesson 2-2 teaches, lightening the photo lets the dark bookmark poem remain crisp and readable!'}
              </div>
              <ReadAloudButton
                id={`ch2-lab-contrast-${lang}`}
                text={
                  isMs
                    ? 'Perhatikan ujian kontras. Cuba tukar ke mod Washout. Seperti yang diajar dalam Pelajaran 2-2, mencerahkan foto membolehkan teks puisi gelap di atas penanda buku kekal tajam dan mudah dibaca.'
                    : 'Notice the contrast test. Try switching to Washout. Just like Lesson 2-2 teaches, lightening the photo lets the dark bookmark poem remain crisp and readable.'
                }
                lang={lang}
                iconOnly
                variant="subtle"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
