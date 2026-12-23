import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clapperboard,
  Copy,
  FerrisWheel,
  Globe,
  Home,
  Package,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Save,
  ShoppingBag,
  Sun,
  Trash2,
  User,
} from 'lucide-react';
import type { AppLanguage } from '../utils/i18n';
import { soundFX } from '../utils/soundEffects';
import { ReadAloudButton } from './ReadAloudButton';
import {
  PlaygroundViewport,
  type CameraPreset,
  type PlaygroundViewportHandle,
} from './studio3d/PlaygroundViewport';
import {
  DEFAULT_ANIMATION,
  DEFAULT_CHARACTER,
  DEFAULT_LIGHTING,
  DEFAULT_PRODUCT,
  DEFAULT_ROOM,
  DEFAULT_THEMEPARK,
  DEFAULT_WORLD,
  HAIR_COLORS,
  LIGHTING_PRESETS,
  loadPlaygroundSave,
  makeItemId,
  PARK_CATALOG,
  persistPlaygroundSave,
  PLAYGROUND_ACTIVITIES,
  ROOM_CATALOG,
  SKIN_TONES,
  VIBRANT_COLORS,
  WALL_COLORS,
  WORLD_CATALOG,
  type AccessoryId,
  type AnimationActionId,
  type CharacterConfig,
  type ExpressionId,
  type HairStyleId,
  type LightingConfig,
  type LightingPresetId,
  type OutfitStyleId,
  type ParkMoodId,
  type PlaygroundActivityId,
  type PlaygroundSaveData,
  type ProductFinishId,
  type ProductTextureId,
  type ProductTypeId,
  type RoomFloorFinish,
  type RoomLightMood,
  type SceneItem,
  type WorldMoodId,
} from './studio3d/playgroundTypes';

interface ThreeDLearningStudioProps {
  lang: AppLanguage;
}

const ACTIVITY_ICONS: Record<PlaygroundActivityId, typeof User> = {
  character: User,
  animation: Clapperboard,
  room: Home,
  product: ShoppingBag,
  world: Globe,
  lighting: Sun,
  themepark: FerrisWheel,
};

function SwatchRow({
  label,
  colors,
  value,
  onChange,
}: {
  label: string;
  colors: string[];
  value: string;
  onChange: (c: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-[11px] font-bold text-slate-600 mr-1 whitespace-nowrap">{label}</span>
      {colors.map((c) => {
        const active = value.toLowerCase() === c.toLowerCase();
        return (
          <button
            key={c}
            type="button"
            onClick={() => {
              soundFX.playClick();
              onChange(c);
            }}
            aria-label={`${label} ${c}`}
            style={{ backgroundColor: c }}
            className={`w-6 h-6 rounded-full border transition-transform hover:scale-110 shrink-0 ${
              active
                ? 'border-slate-900 ring-2 ring-purple-400 ring-offset-1 scale-110'
                : 'border-slate-300'
            }`}
          />
        );
      })}
    </div>
  );
}

function SegmentedButtons<T extends string>({
  label,
  options,
  value,
  onChange,
  accentClass = 'bg-slate-900 text-white',
}: {
  label?: string;
  options: Array<{ id: T; label: string }>;
  value: T;
  onChange: (id: T) => void;
  accentClass?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {label && <span className="text-[11px] font-bold text-slate-600 mr-0.5 whitespace-nowrap">{label}</span>}
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => {
              soundFX.playClick();
              onChange(opt.id);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all whitespace-nowrap shrink-0 ${
              active
                ? `${accentClass} border-transparent shadow-xs`
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export const ThreeDLearningStudio = ({ lang }: ThreeDLearningStudioProps) => {
  const isMs = lang === 'ms';
  const viewportRef = useRef<PlaygroundViewportHandle | null>(null);

  const [activity, setActivity] = useState<PlaygroundActivityId>('character');
  const [saveData, setSaveData] = useState<PlaygroundSaveData>(() => loadPlaygroundSave());
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [dockOpen, setDockOpen] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [cameraPresetNonce, setCameraPresetNonce] = useState<{ preset: CameraPreset; seq: number } | null>(null);

  // Lighting Challenge A/B comparison state
  const [lightingSnapshotA, setLightingSnapshotA] = useState<LightingConfig | null>(null);
  const [viewingSnapshotA, setViewingSnapshotA] = useState(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Auto-persist edits softly to localStorage
  useEffect(() => {
    persistPlaygroundSave(saveData);
  }, [saveData]);

  const activeMeta = PLAYGROUND_ACTIVITIES.find((a) => a.id === activity) || PLAYGROUND_ACTIVITIES[0];

  const handleSelectActivity = (next: PlaygroundActivityId) => {
    soundFX.playPop();
    setActivity(next);
    setSelectedItemId(null);
    setViewingSnapshotA(false);
    setDockOpen(true);
  };

  const handleSaveCreation = () => {
    soundFX.playSuccess();
    setSaveData((prev) => {
      const nextSaved = prev.savedActivities.includes(activity)
        ? prev.savedActivities
        : [...prev.savedActivities, activity];
      const next = { ...prev, savedActivities: nextSaved };
      persistPlaygroundSave(next);
      return next;
    });
    showToast(isMs ? 'Ciptaan anda berjaya disimpan!' : 'Creation saved on this device!');
  };

  const handleCapturePng = () => {
    soundFX.playPop();
    const url = viewportRef.current?.captureSnapshot();
    if (!url) {
      showToast(isMs ? 'Tidak dapat merakam gambar.' : 'Could not capture image.');
      return;
    }
    const a = document.createElement('a');
    a.href = url;
    a.download = `spotlight-3d-${activity}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast(isMs ? 'Gambar PNG dimuat turun!' : 'Snapshot PNG downloaded!');
  };

  const handleResetActivity = () => {
    soundFX.playClick();
    setSelectedItemId(null);
    setViewingSnapshotA(false);
    setSaveData((prev) => {
      switch (activity) {
        case 'character':
          return { ...prev, character: { ...DEFAULT_CHARACTER } };
        case 'animation':
          return { ...prev, animation: { ...DEFAULT_ANIMATION } };
        case 'room':
          return { ...prev, room: { ...DEFAULT_ROOM, items: DEFAULT_ROOM.items.map((i) => ({ ...i })) } };
        case 'product':
          return { ...prev, product: { ...DEFAULT_PRODUCT } };
        case 'world':
          return { ...prev, world: { ...DEFAULT_WORLD, items: DEFAULT_WORLD.items.map((i) => ({ ...i })) } };
        case 'lighting':
          setLightingSnapshotA(null);
          return { ...prev, lighting: { ...DEFAULT_LIGHTING } };
        case 'themepark':
          return {
            ...prev,
            themepark: { ...DEFAULT_THEMEPARK, items: DEFAULT_THEMEPARK.items.map((i) => ({ ...i })) },
          };
      }
    });
    setCameraPresetNonce((prev) => ({ preset: 'hero', seq: (prev?.seq || 0) + 1 }));
    showToast(isMs ? 'Aktiviti diset semula.' : 'Activity reset to starter scene.');
  };

  // Helpers for editable item lists (room, world, themepark)
  const getCurrentItems = (): SceneItem[] => {
    if (activity === 'room') return saveData.room.items;
    if (activity === 'world') return saveData.world.items;
    if (activity === 'themepark') return saveData.themepark.items;
    return [];
  };

  const updateCurrentItems = (updater: (items: SceneItem[]) => SceneItem[]) => {
    setSaveData((prev) => {
      if (activity === 'room') return { ...prev, room: { ...prev.room, items: updater(prev.room.items) } };
      if (activity === 'world') return { ...prev, world: { ...prev.world, items: updater(prev.world.items) } };
      if (activity === 'themepark') {
        return { ...prev, themepark: { ...prev.themepark, items: updater(prev.themepark.items) } };
      }
      return prev;
    });
  };

  const handleMoveItem = useCallback(
    (id: string, x: number, z: number) => {
      updateCurrentItems((items) => items.map((it) => (it.id === id ? { ...it, x, z } : it)));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activity],
  );

  const handleAddItem = (kind: string, defaultColor: string) => {
    soundFX.playPop();
    const angle = Math.random() * Math.PI * 2;
    const dist = 0.6 + Math.random() * 1.4;
    const newItem: SceneItem = {
      id: makeItemId(activity),
      kind,
      x: Math.round(Math.cos(angle) * dist * 10) / 10,
      z: Math.round(Math.sin(angle) * dist * 10) / 10,
      rotY: 0,
      scale: 1,
      color: defaultColor,
    };
    updateCurrentItems((items) => [...items, newItem]);
    setSelectedItemId(newItem.id);
  };

  const selectedItem = getCurrentItems().find((it) => it.id === selectedItemId) || null;

  const updateSelectedItem = (patch: Partial<SceneItem>) => {
    if (!selectedItemId) return;
    updateCurrentItems((items) => items.map((it) => (it.id === selectedItemId ? { ...it, ...patch } : it)));
  };

  const handleDuplicateSelected = () => {
    if (!selectedItem) return;
    soundFX.playPop();
    const copy: SceneItem = {
      ...selectedItem,
      id: makeItemId(activity),
      x: Math.min(3.0, selectedItem.x + 0.8),
      z: Math.min(3.0, selectedItem.z + 0.6),
    };
    updateCurrentItems((items) => [...items, copy]);
    setSelectedItemId(copy.id);
  };

  const handleDeleteSelected = () => {
    if (!selectedItemId) return;
    soundFX.playClick();
    updateCurrentItems((items) => items.filter((it) => it.id !== selectedItemId));
    setSelectedItemId(null);
  };

  const updateChar = (patch: Partial<CharacterConfig>) => {
    setSaveData((prev) => ({ ...prev, character: { ...prev.character, ...patch } }));
  };

  const activeLightingForViewport =
    activity === 'lighting' && viewingSnapshotA && lightingSnapshotA
      ? lightingSnapshotA
      : saveData.lighting;

  const cameraPresetButtons: Array<{ id: CameraPreset; label: string }> = [
    { id: 'hero', label: isMs ? 'Utama' : 'Hero' },
    { id: 'front', label: isMs ? 'Depan' : 'Front' },
    { id: 'side', label: isMs ? 'Sisi' : 'Side' },
    { id: 'back', label: isMs ? 'Belakang' : 'Back' },
    { id: 'top', label: isMs ? 'Atas' : 'Top' },
  ];

  // Selected item editor strip shared across Room, World, and Theme Park
  const renderSelectedItemControls = () => {
    if (!selectedItem) return null;
    return (
      <div className="flex flex-wrap items-center gap-3 rounded-xl bg-purple-50 border border-purple-200 px-3 py-2">
        <span className="text-xs font-extrabold text-purple-900 uppercase tracking-wide whitespace-nowrap">
          {isMs ? 'Dipilih:' : 'Selected:'} {selectedItem.kind}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => updateSelectedItem({ rotY: selectedItem.rotY - Math.PI / 4 })}
            className="p-1.5 rounded-lg bg-white border border-purple-200 hover:bg-purple-100 text-purple-900"
            title={isMs ? 'Pusing Kiri' : 'Rotate Left'}
            aria-label={isMs ? 'Pusing Kiri' : 'Rotate Left'}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => updateSelectedItem({ rotY: selectedItem.rotY + Math.PI / 4 })}
            className="p-1.5 rounded-lg bg-white border border-purple-200 hover:bg-purple-100 text-purple-900"
            title={isMs ? 'Pusing Kanan' : 'Rotate Right'}
            aria-label={isMs ? 'Pusing Kanan' : 'Rotate Right'}
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>

        <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700 whitespace-nowrap">
          {isMs ? 'Saiz' : 'Size'}
          <input
            type="range"
            min={0.6}
            max={1.5}
            step={0.05}
            value={selectedItem.scale}
            onChange={(e) => updateSelectedItem({ scale: Number(e.target.value) })}
            className="w-20 accent-purple-600 cursor-pointer"
          />
          <span className="font-mono tabular-nums w-8">{selectedItem.scale.toFixed(1)}×</span>
        </label>

        <SwatchRow
          label={isMs ? 'Warna' : 'Colour'}
          colors={VIBRANT_COLORS.slice(0, 8)}
          value={selectedItem.color}
          onChange={(color) => updateSelectedItem({ color })}
        />

        <div className="flex items-center gap-1.5 ml-auto">
          <button
            type="button"
            onClick={handleDuplicateSelected}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-purple-200 text-xs font-bold text-purple-900 hover:bg-purple-100"
          >
            <Copy className="w-3.5 h-3.5" />
            {isMs ? 'Salin' : 'Copy'}
          </button>
          <button
            type="button"
            onClick={handleDeleteSelected}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-xs font-bold text-rose-800 hover:bg-rose-100"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {isMs ? 'Buang' : 'Delete'}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Studio Header Banner */}
      <section className={`rounded-3xl bg-gradient-to-r ${activeMeta.gradient} text-white px-5 py-5 sm:px-7 sm:py-6 shadow-md`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 max-w-3xl">
            <div className="text-xs font-bold tracking-wide text-white/85">
              {isMs ? 'Taman Permainan Kreatif 3D · 7 Aktiviti Interaktif' : '3D Creative Playground · 7 Interactive Experiences'}
            </div>
            <h1 className="font-chapter-display text-2xl sm:text-3xl lg:text-4xl mt-1">
              {activeMeta.title[lang]}
            </h1>
            <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed">
              {activeMeta.tagline[lang]}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <ReadAloudButton
              id={`playground-${activity}-${lang}`}
              text={`${activeMeta.title[lang]}. ${activeMeta.tagline[lang]} ${activeMeta.hint[lang]}`}
              variant="hero"
              size="sm"
              label={isMs ? 'Dengar Panduan' : 'Listen Guide'}
            />
          </div>
        </div>
      </section>

      {/* 7-Activity Game-Style Selector Tabs */}
      <nav
        aria-label={isMs ? 'Pilih aktiviti taman permainan 3D' : 'Choose a 3D playground activity'}
        className="flex items-center gap-2 overflow-x-auto pb-1"
      >
        {PLAYGROUND_ACTIVITIES.map((act, idx) => {
          const Icon = ACTIVITY_ICONS[act.id];
          const isActive = act.id === activity;
          const isSaved = saveData.savedActivities.includes(act.id);
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => handleSelectActivity(act.id)}
              style={
                isActive
                  ? {
                      backgroundColor: act.activeBg,
                      borderColor: act.activeBorder,
                      color: act.activeText,
                    }
                  : undefined
              }
              className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border text-xs sm:text-[13px] font-extrabold whitespace-nowrap shrink-0 transition-all hover:-translate-y-0.5 ${
                isActive
                  ? 'shadow-sm ring-2 ring-offset-1 ring-purple-200'
                  : 'bg-white/95 border-slate-200 text-slate-700 hover:bg-white'
              }`}
            >
              <span
                className="w-6 h-6 rounded-lg flex items-center justify-center text-white shrink-0"
                style={{ backgroundColor: act.accent }}
              >
                <Icon className="w-3.5 h-3.5" />
              </span>
              <span>
                {idx + 1}. {act.shortTitle[lang]}
              </span>
              {isSaved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
            </button>
          );
        })}
      </nav>

      {/* Interactive 3D Viewport Stage (100% unobstructed center; solid HUD surfaces over WebGL) */}
      <section className="relative rounded-3xl overflow-hidden border border-purple-200/90 bg-[#F3EEFF] shadow-lg">
        <div className="relative w-full h-[54vh] min-h-[380px] max-h-[580px]">
          <PlaygroundViewport
            ref={viewportRef}
            activity={activity}
            character={saveData.character}
            animation={saveData.animation}
            room={saveData.room}
            product={saveData.product}
            world={saveData.world}
            lighting={activeLightingForViewport}
            themepark={saveData.themepark}
            selectedItemId={selectedItemId}
            onSelectItem={setSelectedItemId}
            onMoveItem={handleMoveItem}
            cameraPresetNonce={cameraPresetNonce}
          />

          {/* Top-Left Beginner Hint (Solid rgba surface — zero backdrop-blur over WebGL) */}
          <div className="pointer-events-none absolute top-3 left-3 z-10 max-w-[62%] sm:max-w-md rounded-xl bg-white/95 border border-slate-200 px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-slate-700 shadow-xs">
            {activeMeta.hint[lang]}
          </div>

          {/* Top-Right Studio Actions (Save, Capture PNG, Reset) */}
          <div className="absolute top-3 right-3 z-10 flex flex-wrap justify-end items-center gap-1.5">
            <button
              type="button"
              onClick={handleSaveCreation}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isMs ? 'Simpan' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={handleCapturePng}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xs whitespace-nowrap"
            >
              <Camera className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isMs ? 'Rakam PNG' : 'Capture'}</span>
            </button>
            <button
              type="button"
              onClick={handleResetActivity}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs font-bold shadow-xs whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isMs ? 'Set Semula' : 'Reset'}</span>
            </button>
          </div>

          {/* Bottom-Left Quick Camera Angles */}
          <div className="absolute bottom-3 left-3 z-10 flex items-center gap-1 rounded-xl bg-white/95 border border-slate-200 p-1 shadow-xs">
            {cameraPresetButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setCameraPresetNonce((prev) => ({ preset: btn.id, seq: (prev?.seq || 0) + 1 }));
                }}
                className="px-2.5 py-1 rounded-lg text-[11px] font-bold text-slate-700 hover:bg-purple-100 hover:text-purple-900 whitespace-nowrap"
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Bottom-Right Collapsible Controls Toggle */}
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setDockOpen((o) => !o);
            }}
            className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 border border-slate-300 text-xs font-bold text-slate-800 shadow-xs hover:bg-slate-50 whitespace-nowrap"
          >
            {dockOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
            {dockOpen ? (isMs ? 'Sembunyi Kawalan' : 'Hide Controls') : isMs ? 'Tunjuk Kawalan' : 'Show Controls'}
          </button>

          {/* Toast Feedback Banner */}
          {toast && (
            <div className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 z-20 rounded-xl bg-slate-900 text-white px-4 py-2 text-xs font-bold shadow-md whitespace-nowrap">
              {toast}
            </div>
          )}
        </div>

        {/* Tailored Bottom Control Dock (Collapses cleanly for full-screen Zen view) */}
        {dockOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 sm:px-6 space-y-3">
            {/* 1. CHARACTER CREATOR CONTROLS */}
            {activity === 'character' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <SegmentedButtons
                    label={isMs ? 'Jenis' : 'Type'}
                    options={[
                      { id: 'human', label: isMs ? 'Manusia' : 'Human' },
                      { id: 'robot', label: isMs ? 'Robot' : 'Robot' },
                    ]}
                    value={saveData.character.kind}
                    onChange={(kind) => updateChar({ kind })}
                    accentClass="bg-violet-600 text-white"
                  />
                  <SegmentedButtons<OutfitStyleId>
                    label={isMs ? 'Pakaian' : 'Outfit'}
                    options={[
                      { id: 'hoodie', label: 'Hoodie' },
                      { id: 'jacket', label: isMs ? 'Jaket' : 'Jacket' },
                      { id: 'dress', label: isMs ? 'Gaun' : 'Dress' },
                      { id: 'armour', label: isMs ? 'Perisai' : 'Armour' },
                    ]}
                    value={saveData.character.outfitStyle}
                    onChange={(outfitStyle) => updateChar({ outfitStyle })}
                    accentClass="bg-fuchsia-600 text-white"
                  />
                  <SegmentedButtons<AccessoryId>
                    label={isMs ? 'Aksesori' : 'Accessory'}
                    options={[
                      { id: 'none', label: isMs ? 'Tiada' : 'None' },
                      { id: 'glasses', label: isMs ? 'Cermin' : 'Glasses' },
                      { id: 'cap', label: isMs ? 'Topi' : 'Cap' },
                      { id: 'headphones', label: isMs ? 'Fon Kepala' : 'Headphones' },
                      { id: 'crown', label: isMs ? 'Mahkota' : 'Crown' },
                    ]}
                    value={saveData.character.accessory}
                    onChange={(accessory) => updateChar({ accessory })}
                    accentClass="bg-sky-600 text-white"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {saveData.character.kind === 'human' && (
                    <SegmentedButtons<HairStyleId>
                      label={isMs ? 'Rambut' : 'Hair'}
                      options={[
                        { id: 'short', label: isMs ? 'Pendek' : 'Short' },
                        { id: 'bob', label: 'Bob' },
                        { id: 'ponytail', label: isMs ? 'Sanggul' : 'Ponytail' },
                        { id: 'spiky', label: isMs ? 'Pacak' : 'Spiky' },
                        { id: 'none', label: isMs ? 'Tiada' : 'None' },
                      ]}
                      value={saveData.character.hairStyle}
                      onChange={(hairStyle) => updateChar({ hairStyle })}
                      accentClass="bg-amber-600 text-white"
                    />
                  )}
                  <SegmentedButtons<ExpressionId>
                    label={isMs ? 'Ekspresi' : 'Face'}
                    options={[
                      { id: 'happy', label: isMs ? 'Gembira' : 'Happy' },
                      { id: 'cool', label: isMs ? 'Bergaya' : 'Cool' },
                      { id: 'surprised', label: isMs ? 'Terkejut' : 'Surprised' },
                      { id: 'wink', label: isMs ? 'Kenyit' : 'Wink' },
                      { id: 'excited', label: isMs ? 'Teruja' : 'Excited' },
                    ]}
                    value={saveData.character.expression}
                    onChange={(expression) => updateChar({ expression })}
                    accentClass="bg-pink-600 text-white"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSaveData((prev) => ({
                        ...prev,
                        animation: { ...prev.animation, turntable: !prev.animation.turntable },
                      }))
                    }
                    className={`ml-auto px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                      saveData.animation.turntable
                        ? 'bg-violet-600 text-white border-transparent'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {isMs ? 'Putar Auto' : 'Auto Spin'}: {saveData.animation.turntable ? 'ON' : 'OFF'}
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 border-t border-slate-100">
                  <SwatchRow
                    label={saveData.character.kind === 'robot' ? (isMs ? 'Badan' : 'Metal') : isMs ? 'Kulit' : 'Skin'}
                    colors={saveData.character.kind === 'robot' ? VIBRANT_COLORS.slice(0, 8) : SKIN_TONES}
                    value={saveData.character.skinColor}
                    onChange={(skinColor) => updateChar({ skinColor })}
                  />
                  <SwatchRow
                    label={isMs ? 'Baju' : 'Outfit'}
                    colors={VIBRANT_COLORS.slice(0, 8)}
                    value={saveData.character.outfitColor}
                    onChange={(outfitColor) => updateChar({ outfitColor })}
                  />
                  <SwatchRow
                    label={isMs ? 'Aksen' : 'Accent'}
                    colors={VIBRANT_COLORS.slice(0, 8)}
                    value={saveData.character.accentColor}
                    onChange={(accentColor) => updateChar({ accentColor })}
                  />
                  {saveData.character.kind === 'human' && (
                    <SwatchRow
                      label={isMs ? 'Rambut' : 'Hair'}
                      colors={HAIR_COLORS}
                      value={saveData.character.hairColor}
                      onChange={(hairColor) => updateChar({ hairColor })}
                    />
                  )}
                </div>
              </div>
            )}

            {/* 2. ANIMATION PLAYGROUND CONTROLS */}
            {activity === 'animation' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setSaveData((prev) => ({
                        ...prev,
                        animation: { ...prev.animation, playing: !prev.animation.playing },
                      }));
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-xs font-extrabold shadow-xs"
                  >
                    {saveData.animation.playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {saveData.animation.playing ? (isMs ? 'Jeda' : 'Pause') : isMs ? 'Main' : 'Play'}
                  </button>
                  <SegmentedButtons<AnimationActionId>
                    options={[
                      { id: 'idle', label: isMs ? 'Rehat' : 'Idle' },
                      { id: 'walk', label: isMs ? 'Berjalan' : 'Walk' },
                      { id: 'run', label: isMs ? 'Berlari' : 'Run' },
                      { id: 'jump', label: isMs ? 'Melompat' : 'Jump' },
                      { id: 'dance', label: isMs ? 'Menari' : 'Dance' },
                      { id: 'wave', label: isMs ? 'Melambai' : 'Wave' },
                    ]}
                    value={saveData.animation.action}
                    onChange={(action) =>
                      setSaveData((prev) => ({
                        ...prev,
                        animation: { ...prev.animation, action, playing: true },
                      }))
                    }
                    accentClass="bg-slate-900 text-white"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-1 border-t border-slate-100">
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
                    {isMs ? 'Kelajuan' : 'Speed'}
                    <input
                      type="range"
                      min={0.4}
                      max={2.0}
                      step={0.1}
                      value={saveData.animation.speed}
                      onChange={(e) =>
                        setSaveData((prev) => ({
                          ...prev,
                          animation: { ...prev.animation, speed: Number(e.target.value) },
                        }))
                      }
                      className="w-32 accent-pink-600 cursor-pointer"
                    />
                    <span className="font-mono tabular-nums w-9">{saveData.animation.speed.toFixed(1)}×</span>
                  </label>
                  <SegmentedButtons
                    label={isMs ? 'Watak' : 'Hero'}
                    options={[
                      { id: 'human', label: isMs ? 'Manusia' : 'Human' },
                      { id: 'robot', label: 'Robot' },
                    ]}
                    value={saveData.character.kind}
                    onChange={(kind) => updateChar({ kind })}
                    accentClass="bg-violet-600 text-white"
                  />
                  <SwatchRow
                    label={isMs ? 'Pentas' : 'Stage'}
                    colors={WALL_COLORS}
                    value={saveData.animation.stageColor}
                    onChange={(stageColor) =>
                      setSaveData((prev) => ({ ...prev, animation: { ...prev.animation, stageColor } }))
                    }
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSaveData((prev) => ({
                        ...prev,
                        animation: { ...prev.animation, turntable: !prev.animation.turntable },
                      }))
                    }
                    className={`ml-auto px-3 py-1.5 rounded-xl text-xs font-bold border ${
                      saveData.animation.turntable
                        ? 'bg-pink-600 text-white border-transparent'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {isMs ? 'Putar Pentas' : 'Turntable'}: {saveData.animation.turntable ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>
            )}

            {/* 3. ROOM DESIGNER CONTROLS */}
            {activity === 'room' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-600 mr-1 whitespace-nowrap">
                    {isMs ? 'Tambah Perabot:' : 'Add Furniture:'}
                  </span>
                  {ROOM_CATALOG.map((item) => (
                    <button
                      key={item.kind}
                      type="button"
                      onClick={() => handleAddItem(item.kind, item.defaultColor)}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-900 transition-colors whitespace-nowrap"
                    >
                      + {item.label[lang]}
                    </button>
                  ))}
                </div>
                {renderSelectedItemControls()}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 border-t border-slate-100">
                  <SwatchRow
                    label={isMs ? 'Dinding' : 'Walls'}
                    colors={WALL_COLORS}
                    value={saveData.room.wallColor}
                    onChange={(wallColor) => setSaveData((prev) => ({ ...prev, room: { ...prev.room, wallColor } }))}
                  />
                  <SegmentedButtons<RoomFloorFinish>
                    label={isMs ? 'Lantai' : 'Floor'}
                    options={[
                      { id: 'wood', label: isMs ? 'Kayu' : 'Wood' },
                      { id: 'marble', label: isMs ? 'Marmar' : 'Marble' },
                      { id: 'carpet', label: isMs ? 'Karpet' : 'Carpet' },
                    ]}
                    value={saveData.room.floorFinish}
                    onChange={(floorFinish) =>
                      setSaveData((prev) => ({ ...prev, room: { ...prev.room, floorFinish } }))
                    }
                    accentClass="bg-orange-600 text-white"
                  />
                  <SegmentedButtons<RoomLightMood>
                    label={isMs ? 'Cahaya' : 'Mood'}
                    options={[
                      { id: 'day', label: isMs ? 'Siang' : 'Day' },
                      { id: 'sunset', label: isMs ? 'Senja' : 'Sunset' },
                      { id: 'night', label: isMs ? 'Malam' : 'Night' },
                    ]}
                    value={saveData.room.mood}
                    onChange={(mood) => setSaveData((prev) => ({ ...prev, room: { ...prev.room, mood } }))}
                    accentClass="bg-slate-900 text-white"
                  />
                </div>
              </div>
            )}

            {/* 4. PRODUCT DESIGNER CONTROLS */}
            {activity === 'product' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <SegmentedButtons<ProductTypeId>
                    label={isMs ? 'Produk' : 'Product'}
                    options={[
                      { id: 'sneaker', label: isMs ? 'Kasut' : 'Sneaker' },
                      { id: 'bag', label: isMs ? 'Beg' : 'Designer Bag' },
                      { id: 'watch', label: isMs ? 'Jam Tangan' : 'Wrist Watch' },
                      { id: 'bottle', label: isMs ? 'Botol' : 'Bottle' },
                    ]}
                    value={saveData.product.type}
                    onChange={(type) => setSaveData((prev) => ({ ...prev, product: { ...prev.product, type } }))}
                    accentClass="bg-sky-600 text-white"
                  />
                  <SegmentedButtons<ProductFinishId>
                    label={isMs ? 'Kemasan' : 'Finish'}
                    options={[
                      { id: 'matte', label: 'Matte' },
                      { id: 'glossy', label: isMs ? 'Berkilat' : 'Glossy' },
                      { id: 'metallic', label: isMs ? 'Metalik' : 'Metallic' },
                      { id: 'frosted', label: isMs ? 'Frosted' : 'Frosted' },
                    ]}
                    value={saveData.product.finish}
                    onChange={(finish) => setSaveData((prev) => ({ ...prev, product: { ...prev.product, finish } }))}
                    accentClass="bg-slate-900 text-white"
                  />
                  <SegmentedButtons<ProductTextureId>
                    label={isMs ? 'Tekstur' : 'Texture'}
                    options={[
                      { id: 'smooth', label: isMs ? 'Licin' : 'Smooth' },
                      { id: 'fabric', label: isMs ? 'Fabrik' : 'Fabric' },
                      { id: 'carbon', label: isMs ? 'Karbon' : 'Carbon' },
                      { id: 'speckled', label: isMs ? 'Corak Bintik' : 'Speckled' },
                    ]}
                    value={saveData.product.texture}
                    onChange={(texture) => setSaveData((prev) => ({ ...prev, product: { ...prev.product, texture } }))}
                    accentClass="bg-cyan-700 text-white"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 border-t border-slate-100">
                  <SwatchRow
                    label={isMs ? 'Utama' : 'Primary'}
                    colors={VIBRANT_COLORS}
                    value={saveData.product.primaryColor}
                    onChange={(primaryColor) =>
                      setSaveData((prev) => ({ ...prev, product: { ...prev.product, primaryColor } }))
                    }
                  />
                  <SwatchRow
                    label={isMs ? 'Aksen' : 'Accent'}
                    colors={VIBRANT_COLORS.slice(0, 8)}
                    value={saveData.product.accentColor}
                    onChange={(accentColor) =>
                      setSaveData((prev) => ({ ...prev, product: { ...prev.product, accentColor } }))
                    }
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSaveData((prev) => ({
                        ...prev,
                        product: { ...prev.product, autoRotate: !prev.product.autoRotate },
                      }))
                    }
                    className={`ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border ${
                      saveData.product.autoRotate
                        ? 'bg-sky-600 text-white border-transparent'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    <Package className="w-3.5 h-3.5" />
                    {isMs ? 'Putar 360°' : 'Auto Spin'}: {saveData.product.autoRotate ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>
            )}

            {/* 5. BUILD YOUR OWN 3D WORLD CONTROLS */}
            {activity === 'world' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-600 mr-1 whitespace-nowrap">
                    {isMs ? 'Tambah Objek:' : 'Add Object:'}
                  </span>
                  {WORLD_CATALOG.map((item) => (
                    <button
                      key={item.kind}
                      type="button"
                      onClick={() => handleAddItem(item.kind, item.defaultColor)}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 transition-colors whitespace-nowrap"
                    >
                      + {item.label[lang]}
                    </button>
                  ))}
                </div>
                {renderSelectedItemControls()}
                <div className="flex flex-wrap items-center gap-4 pt-1 border-t border-slate-100">
                  <SegmentedButtons<WorldMoodId>
                    label={isMs ? 'Suasana Dunia' : 'World Mood'}
                    options={[
                      { id: 'sunny', label: isMs ? 'Cerah' : 'Sunny' },
                      { id: 'golden', label: isMs ? 'Senja Emas' : 'Golden Hour' },
                      { id: 'pastel', label: isMs ? 'Pastel' : 'Pastel Dawn' },
                      { id: 'night', label: isMs ? 'Malam' : 'Starry Night' },
                    ]}
                    value={saveData.world.mood}
                    onChange={(mood) => setSaveData((prev) => ({ ...prev, world: { ...prev.world, mood } }))}
                    accentClass="bg-emerald-600 text-white"
                  />
                  <span className="text-xs font-semibold text-slate-500 ml-auto">
                    {saveData.world.items.length} {isMs ? 'objek di pulau' : 'objects on island'}
                  </span>
                </div>
              </div>
            )}

            {/* 6. LIGHTING CHALLENGE CONTROLS */}
            {activity === 'lighting' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <SegmentedButtons<LightingPresetId>
                    label={isMs ? 'Praset' : 'Preset'}
                    options={(Object.keys(LIGHTING_PRESETS) as LightingPresetId[]).map((id) => ({
                      id,
                      label: LIGHTING_PRESETS[id].label[lang],
                    }))}
                    value={saveData.lighting.preset}
                    onChange={(presetId) => {
                      setViewingSnapshotA(false);
                      setSaveData((prev) => ({
                        ...prev,
                        lighting: { ...LIGHTING_PRESETS[presetId].config },
                      }));
                    }}
                    accentClass="bg-amber-600 text-white"
                  />
                  <div className="flex items-center gap-1.5 ml-auto">
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playSuccess();
                        setLightingSnapshotA({ ...saveData.lighting });
                        setViewingSnapshotA(false);
                        showToast(isMs ? 'Tetapan A disimpan!' : 'Setup A saved for comparison!');
                      }}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-50 border border-indigo-200 text-indigo-900 hover:bg-indigo-100 whitespace-nowrap"
                    >
                      {isMs ? 'Simpan A' : 'Save Setup A'}
                    </button>
                    <button
                      type="button"
                      disabled={!lightingSnapshotA}
                      onClick={() => {
                        soundFX.playClick();
                        setViewingSnapshotA((v) => !v);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap ${
                        !lightingSnapshotA
                          ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                          : viewingSnapshotA
                            ? 'bg-indigo-600 text-white border-transparent'
                            : 'bg-amber-500 text-white border-transparent'
                      }`}
                    >
                      {viewingSnapshotA
                        ? isMs
                          ? 'Melihat A · Klik ke B'
                          : 'Viewing A · Flip to B'
                        : isMs
                          ? 'Melihat B · Klik ke A'
                          : 'Compare A vs B'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 border-t border-slate-100">
                  <label className="text-[11px] font-bold text-slate-700 space-y-1">
                    <div className="flex justify-between">
                      <span>{isMs ? 'Keamatan Utama' : 'Key Intensity'}</span>
                      <span className="font-mono tabular-nums">{saveData.lighting.keyIntensity.toFixed(1)}</span>
                    </div>
                    <input
                      type="range"
                      min={0.3}
                      max={3.5}
                      step={0.1}
                      value={saveData.lighting.keyIntensity}
                      onChange={(e) => {
                        setViewingSnapshotA(false);
                        setSaveData((prev) => ({
                          ...prev,
                          lighting: { ...prev.lighting, keyIntensity: Number(e.target.value) },
                        }));
                      }}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </label>

                  <label className="text-[11px] font-bold text-slate-700 space-y-1">
                    <div className="flex justify-between">
                      <span>{isMs ? 'Cahaya Rim' : 'Rim Light'}</span>
                      <span className="font-mono tabular-nums">{saveData.lighting.rimIntensity.toFixed(1)}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={3.5}
                      step={0.1}
                      value={saveData.lighting.rimIntensity}
                      onChange={(e) => {
                        setViewingSnapshotA(false);
                        setSaveData((prev) => ({
                          ...prev,
                          lighting: { ...prev.lighting, rimIntensity: Number(e.target.value) },
                        }));
                      }}
                      className="w-full accent-indigo-500 cursor-pointer"
                    />
                  </label>

                  <label className="text-[11px] font-bold text-slate-700 space-y-1">
                    <div className="flex justify-between">
                      <span>{isMs ? 'Arah Matahari' : 'Sun Direction'}</span>
                      <span className="font-mono tabular-nums">{saveData.lighting.sunAzimuth}°</span>
                    </div>
                    <input
                      type="range"
                      min={-180}
                      max={180}
                      step={2}
                      value={saveData.lighting.sunAzimuth}
                      onChange={(e) => {
                        setViewingSnapshotA(false);
                        setSaveData((prev) => ({
                          ...prev,
                          lighting: { ...prev.lighting, sunAzimuth: Number(e.target.value) },
                        }));
                      }}
                      className="w-full accent-orange-500 cursor-pointer"
                    />
                  </label>

                  <label className="text-[11px] font-bold text-slate-700 space-y-1">
                    <div className="flex justify-between">
                      <span>{isMs ? 'Kabus' : 'Atmosphere Fog'}</span>
                      <span className="font-mono tabular-nums">{saveData.lighting.fogDensity.toFixed(3)}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={0.07}
                      step={0.002}
                      value={saveData.lighting.fogDensity}
                      onChange={(e) => {
                        setViewingSnapshotA(false);
                        setSaveData((prev) => ({
                          ...prev,
                          lighting: { ...prev.lighting, fogDensity: Number(e.target.value) },
                        }));
                      }}
                      className="w-full accent-sky-500 cursor-pointer"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <SwatchRow
                    label={isMs ? 'Warna Lampu' : 'Key Colour'}
                    colors={['#FFFFFF', '#FFF7ED', '#FDBA74', '#F472B6', '#38BDF8', '#BFDBFE']}
                    value={saveData.lighting.keyColor}
                    onChange={(keyColor) => {
                      setViewingSnapshotA(false);
                      setSaveData((prev) => ({ ...prev, lighting: { ...prev.lighting, keyColor } }));
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setViewingSnapshotA(false);
                      setSaveData((prev) => ({
                        ...prev,
                        lighting: { ...prev.lighting, shadowsEnabled: !prev.lighting.shadowsEnabled },
                      }));
                    }}
                    className={`ml-auto px-3 py-1.5 rounded-xl text-xs font-bold border ${
                      saveData.lighting.shadowsEnabled
                        ? 'bg-slate-900 text-white border-transparent'
                        : 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    {isMs ? 'Bayang' : 'Shadows'}: {saveData.lighting.shadowsEnabled ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>
            )}

            {/* 7. MINI 3D THEME PARK CONTROLS */}
            {activity === 'themepark' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-600 mr-1 whitespace-nowrap">
                    {isMs ? 'Tambah Permainan:' : 'Add Rides & Decor:'}
                  </span>
                  {PARK_CATALOG.map((item) => (
                    <button
                      key={item.kind}
                      type="button"
                      onClick={() => handleAddItem(item.kind, item.defaultColor)}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-900 transition-colors whitespace-nowrap"
                    >
                      + {item.label[lang]}
                    </button>
                  ))}
                </div>
                {renderSelectedItemControls()}
                <div className="flex flex-wrap items-center gap-4 pt-1 border-t border-slate-100">
                  <SegmentedButtons<ParkMoodId>
                    label={isMs ? 'Masa' : 'Time'}
                    options={[
                      { id: 'day', label: isMs ? 'Siang' : 'Daytime' },
                      { id: 'sunset', label: isMs ? 'Senja' : 'Sunset' },
                      { id: 'night', label: isMs ? 'Malam Festival' : 'Festival Night' },
                    ]}
                    value={saveData.themepark.mood}
                    onChange={(mood) => setSaveData((prev) => ({ ...prev, themepark: { ...prev.themepark, mood } }))}
                    accentClass="bg-purple-700 text-white"
                  />
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
                    {isMs ? 'Kelajuan' : 'Ride Speed'}
                    <input
                      type="range"
                      min={0}
                      max={2.4}
                      step={0.1}
                      value={saveData.themepark.rideSpeed}
                      onChange={(e) =>
                        setSaveData((prev) => ({
                          ...prev,
                          themepark: { ...prev.themepark, rideSpeed: Number(e.target.value) },
                        }))
                      }
                      className="w-28 accent-purple-600 cursor-pointer"
                    />
                    <span className="font-mono tabular-nums w-8">{saveData.themepark.rideSpeed.toFixed(1)}×</span>
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setSaveData((prev) => ({
                        ...prev,
                        themepark: { ...prev.themepark, tourCamera: !prev.themepark.tourCamera },
                      }))
                    }
                    className={`ml-auto px-3 py-1.5 rounded-xl text-xs font-bold border ${
                      saveData.themepark.tourCamera
                        ? 'bg-pink-600 text-white border-transparent'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {isMs ? 'Kamera Lawatan' : 'Park Tour'}: {saveData.themepark.tourCamera ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
