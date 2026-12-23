import React, { useState } from 'react';
import {
  FileText,
  Film,
  Image as ImageIcon,
  Layers,
  Maximize2,
  Monitor,
  Music,
  Save,
  Sparkles,
  Type,
  ZoomIn,
} from 'lucide-react';
import type { AppLanguage } from '../../utils/i18n';
import { soundFX } from '../../utils/soundEffects';
import { ReadAloudButton } from '../ReadAloudButton';

interface Chapter1LabProps {
  lang?: AppLanguage;
  onExplore: () => void;
}

type WindowPartId =
  | 'titlebar'
  | 'menubar'
  | 'standard'
  | 'formatting'
  | 'objects'
  | 'pasteboard'
  | 'guides'
  | 'statusbar';

const WINDOW_PARTS_EN: Record<WindowPartId, { name: string; textbookFact: string }> = {
  titlebar: {
    name: 'Title Bar',
    textbookFact:
      'The blue bar across the very top showing your file name, program name, and Minimize, Maximize/Restore Down, and Close buttons.',
  },
  menubar: {
    name: 'Menu Bar',
    textbookFact:
      'Row of pull-down menu words (File, Edit, View, Insert, Format, Tools, Table, Arrange, Window, Help) revealing full command lists.',
  },
  standard: {
    name: 'Standard Toolbar',
    textbookFact:
      'Quick icon shortcuts for common file actions like New, Open, Save, Print, Print Preview, Copy, Paste, and Zoom.',
  },
  formatting: {
    name: 'Formatting Toolbar',
    textbookFact:
      'Controls text appearance: Styles & Formatting, Font family, Font size, Bold/Italic/Underline, Alignment, and Fill/Font Color.',
  },
  objects: {
    name: 'Objects Toolbar',
    textbookFact:
      'Vertical toolbar on the left side containing Select Objects, Text Box, Insert Table, WordArt, Picture Frame, Line, Arrow, Oval, Rectangle, AutoShapes, and Design Gallery.',
  },
  pasteboard: {
    name: 'Gray Pasteboard',
    textbookFact:
      'The gray staging area outside the white page edges used to hold extra graphics, text boxes, or shapes until you are ready to place them. Items here do not print!',
  },
  guides: {
    name: 'Blue Layout Guides (Margins)',
    textbookFact:
      'Blue dashed lines one inch inside the page border showing your printable margin zone so printers do not cut off your design.',
  },
  statusbar: {
    name: 'Page Count, Position & Object Size',
    textbookFact:
      'Bottom status bar showing clickable page numbers, X/Y object coordinates in inches, and the exact width/height of the selected object.',
  },
};

const WINDOW_PARTS_MS: Record<WindowPartId, { name: string; textbookFact: string }> = {
  titlebar: {
    name: 'Bar Tajuk (Title Bar)',
    textbookFact:
      'Bar biru di bahagian paling atas yang memaparkan nama fail, nama atur cara serta butang Minimize, Maximize/Restore Down, dan Close.',
  },
  menubar: {
    name: 'Bar Menu (Menu Bar)',
    textbookFact:
      'Barisan menu tarik turun (File, Edit, View, Insert, Format, Tools, Table, Arrange, Window, Help) yang memaparkan senarai arahan penuh.',
  },
  standard: {
    name: 'Bar Alat Standard',
    textbookFact:
      'Pintasan ikon pantas untuk tindakan fail lazim seperti New, Open, Save, Print, Print Preview, Copy, Paste, dan Zoom.',
  },
  formatting: {
    name: 'Bar Alat Pemformatan',
    textbookFact:
      'Mengawal rupa teks: Styles & Formatting, jenis Fon, saiz Fon, Tebal/Condong/Garis Bawah, Penjajaran, dan Warna Isian/Teks.',
  },
  objects: {
    name: 'Bar Alat Objek (Objects Toolbar)',
    textbookFact:
      'Bar alat menegak di sebelah kiri yang mengandungi Select Objects, Text Box, Insert Table, WordArt, Picture Frame, Line, Arrow, Oval, Rectangle, AutoShapes, dan Design Gallery.',
  },
  pasteboard: {
    name: 'Pasteboard Kelabu',
    textbookFact:
      'Ruang persediaan berwarna kelabu di luar tepi halaman putih untuk menyimpan grafik, kotak teks atau bentuk tambahan sebelum diletakkan ke halaman. Item di sini tidak akan dicetak!',
  },
  guides: {
    name: 'Panduan Susun Atur Biru (Jidar)',
    textbookFact:
      'Garis putus-putus biru satu inci di dalam sempadan halaman yang menandakan zon jidar boleh cetak supaya pencetak tidak memotong rekaan anda.',
  },
  statusbar: {
    name: 'Bilangan Halaman, Kedudukan & Saiz Objek',
    textbookFact:
      'Bar status di bahagian bawah yang menunjukkan nombor halaman boleh klik, koordinat X/Y objek dalam inci, serta lebar/tinggi tepat objek terpilih.',
  },
};

const MULTIMEDIA_ELEMENTS_EN = [
  {
    id: 'text',
    label: 'Text',
    icon: Type,
    color: 'bg-violet-600',
    summary: 'Headlines, captions, tables, and bent WordArt communicate your core message clearly.',
    example: 'Example: Impact 20pt title + readable body paragraphs inside a dotted Text Box.',
  },
  {
    id: 'graphics',
    label: 'Graphics',
    icon: ImageIcon,
    color: 'bg-cyan-600',
    summary: 'Clip art, photographs from disk, and Shift-constrained geometric shapes add visual interest.',
    example: 'Example: Holding Shift while drawing an Oval creates a perfect circle badge.',
  },
  {
    id: 'video',
    label: 'Video',
    icon: Film,
    color: 'bg-indigo-600',
    summary: 'Recorded camera clips bring real-life motion, demonstrations, and interviews into a project.',
    example: 'Example: Splitting and sequencing short 5-second clips on a storyboard.',
  },
  {
    id: 'animation',
    label: 'Animation',
    icon: Sparkles,
    color: 'bg-fuchsia-600',
    summary: 'Moving titles, animated transitions, and kinetic elements guide the viewer’s attention.',
    example: 'Example: Moving Titles, Layered or Circle transitions between scenes.',
  },
  {
    id: 'sound',
    label: 'Sound',
    icon: Music,
    color: 'bg-teal-600',
    summary: 'Voice narration, sound effects, and trimmed background music set emotion and pacing.',
    example: 'Example: Trimming a symphony track and balancing audio levels under narration.',
  },
];

const MULTIMEDIA_ELEMENTS_MS = [
  {
    id: 'text',
    label: 'Teks',
    icon: Type,
    color: 'bg-violet-600',
    summary: 'Tajuk utama, kapsyen, jadual dan WordArt melengkung menyampaikan mesej teras anda dengan jelas.',
    example: 'Contoh: Tajuk Impact 20pt + perenggan kandungan yang jelas di dalam Text Box bertitik.',
  },
  {
    id: 'graphics',
    label: 'Grafik',
    icon: ImageIcon,
    color: 'bg-cyan-600',
    summary: 'Klip seni, gambar foto dari cakera, dan bentuk geometri dengan kekunci Shift menambah tarikan visual.',
    example: 'Contoh: Menahan kekunci Shift semasa melukis Oval menghasilkan lencana bulatan sempurna.',
  },
  {
    id: 'video',
    label: 'Video',
    icon: Film,
    color: 'bg-indigo-600',
    summary: 'Klip rakaman kamera membawa gerakan sebenar, demonstrasi dan temu bual ke dalam projek.',
    example: 'Contoh: Membelah dan menyusun klip pendek 5 saat di atas Storyboard.',
  },
  {
    id: 'animation',
    label: 'Animasi',
    icon: Sparkles,
    color: 'bg-fuchsia-600',
    summary: 'Tajuk bergerak, peralihan beranimasi dan elemen kinetik memandu fokus penonton.',
    example: 'Contoh: Tajuk bergerak (Moving Titles), peralihan Layered atau Circle antara babak.',
  },
  {
    id: 'sound',
    label: 'Bunyi',
    icon: Music,
    color: 'bg-teal-600',
    summary: 'Penceritaan suara, kesan bunyi dan muzik latar yang dipangkas membentuk emosi dan tempo.',
    example: 'Contoh: Memangkas runut simfoni dan mengimbangi aras audio di bawah suara penceritaan.',
  },
];

const FONT_DEMOS = [
  { id: 'display', nameEn: 'Impact / Bold Display', nameMs: 'Impact / Paparan Tebal', sampleClass: 'font-heading font-extrabold tracking-tight uppercase' },
  { id: 'editorial', nameEn: 'Editorial Serif', nameMs: 'Serif Editorial', sampleClass: 'font-serif font-bold tracking-normal' },
  { id: 'clean', nameEn: 'Clean Sans-Serif', nameMs: 'Sans-Serif Kemas', sampleClass: 'font-sans font-semibold tracking-normal' },
  { id: 'mono', nameEn: 'Technical Monospace', nameMs: 'Monospace Teknikal', sampleClass: 'font-mono font-medium tracking-tight' },
];

export const Chapter1Lab: React.FC<Chapter1LabProps> = ({ lang = 'en', onExplore }) => {
  const isMs = lang === 'ms';
  const [selectedPart, setSelectedPart] = useState<WindowPartId>('guides');
  const [zoomedIn, setZoomedIn] = useState(false);
  const [activeMediaId, setActiveMediaId] = useState('text');
  const [saveModalMode, setSaveModalMode] = useState<'save' | 'saveas' | null>(null);
  const [docName, setDocName] = useState('Publisher 1.2-Objects');
  const [draftName, setDraftName] = useState('Publisher 1.2-Objects_v2');
  const [saveToast, setSaveToast] = useState<string | null>(null);

  const [wordArtText, setWordArtText] = useState('DIGITAL CREATIVITY');
  const [fontId, setFontId] = useState('display');
  const [fontSize, setFontSize] = useState(28);
  const [curvedWordArt, setCurvedWordArt] = useState(true);
  const [textColor, setTextColor] = useState('#6D28D9');

  const handleSelectPart = (part: WindowPartId) => {
    soundFX.playClick();
    setSelectedPart(part);
    onExplore();
  };

  const windowParts = isMs ? WINDOW_PARTS_MS : WINDOW_PARTS_EN;
  const mediaList = isMs ? MULTIMEDIA_ELEMENTS_MS : MULTIMEDIA_ELEMENTS_EN;
  const activeMedia = mediaList.find((m) => m.id === activeMediaId) || mediaList[0];
  const activeFont = FONT_DEMOS.find((f) => f.id === fontId) || FONT_DEMOS[0];

  return (
    <div className="space-y-6">
      {/* 1. Interactive Computer Publishing Workspace */}
      <div className="rounded-2xl border border-violet-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
              <Monitor className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-slate-900">
                {isMs ? 'Ruang Kerja Penerbitan Meja Interaktif' : 'Interactive Desktop Publishing Workspace'}
              </h3>
              <p className="text-xs text-slate-500">
                {isMs
                  ? 'Klik mana-mana bar, panduan, atau kawasan pasteboard dalam skrin komputer simulasi untuk melihat cara ia berfungsi.'
                  : 'Click any bar, guide, or pasteboard area inside the simulated computer screen to inspect how it works.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ReadAloudButton
              id={`ch1-lab-workspace-${lang}`}
              text={
                isMs
                  ? 'Ruang Kerja Penerbitan Meja Interaktif. Klik mana-mana bar, panduan, atau kawasan pasteboard dalam skrin komputer simulasi untuk melihat cara ia berfungsi.'
                  : 'Interactive Desktop Publishing Workspace. Click any bar, guide, or pasteboard area inside the simulated computer screen to inspect how it works.'
              }
              lang={lang}
            />
            <button
              type="button"
              onClick={() => {
                soundFX.playPop();
                setZoomedIn((z) => !z);
                onExplore();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-600 text-white hover:bg-violet-700 transition-colors"
            >
              {zoomedIn ? <Maximize2 className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
              {isMs
                ? `Zum F9: ${zoomedIn ? '100%' : 'Halaman Penuh'}`
                : `F9 Zoom: ${zoomedIn ? '100%' : 'Full Page'}`}
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setSaveModalMode('save');
                onExplore();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-violet-200 bg-violet-50 text-violet-800 hover:bg-violet-100"
            >
              <Save className="w-3.5 h-3.5" />
              {isMs ? 'Uji Save' : 'Test Save'}
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setSaveModalMode('saveas');
                onExplore();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-cyan-200 bg-cyan-50 text-cyan-900 hover:bg-cyan-100"
            >
              <FileText className="w-3.5 h-3.5" />
              {isMs ? 'Uji Save As' : 'Test Save As'}
            </button>
          </div>
        </div>

        {saveToast && (
          <div className="mb-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-900 flex items-center justify-between">
            <span>{saveToast}</span>
            <button type="button" onClick={() => setSaveToast(null)} className="underline ml-3">
              {isMs ? 'Tutup' : 'Dismiss'}
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Simulated DTP Screen */}
          <div className="lg:col-span-8 rounded-xl border-2 border-slate-300 overflow-hidden bg-slate-200 flex flex-col shadow-inner">
            {/* Title Bar */}
            <button
              type="button"
              onClick={() => handleSelectPart('titlebar')}
              className={`w-full px-3 py-1.5 text-left text-xs font-semibold text-white flex items-center justify-between transition-all ${
                selectedPart === 'titlebar'
                  ? 'bg-violet-700 ring-2 ring-cyan-300 ring-inset'
                  : 'bg-gradient-to-r from-blue-700 to-indigo-700 hover:brightness-110'
              }`}
            >
              <span className="truncate">
                {docName} — {isMs ? 'Studio Penerbitan Meja' : 'Desktop Publishing Studio'}
              </span>
              <span className="flex items-center gap-1 font-mono text-[11px] shrink-0">
                <span className="px-1.5 bg-white/15 rounded">_</span>
                <span className="px-1.5 bg-white/15 rounded">[]</span>
                <span className="px-1.5 bg-rose-500/80 rounded">X</span>
              </span>
            </button>

            {/* Menu Bar */}
            <button
              type="button"
              onClick={() => handleSelectPart('menubar')}
              className={`w-full px-3 py-1 text-left text-[11px] flex flex-wrap gap-3 border-b border-slate-300 transition-colors ${
                selectedPart === 'menubar' ? 'bg-violet-100 text-violet-900 font-semibold' : 'bg-slate-100 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>File</span>
              <span>Edit</span>
              <span>View</span>
              <span>Insert</span>
              <span>Format</span>
              <span>Tools</span>
              <span>Arrange</span>
              <span>Help</span>
            </button>

            {/* Standard & Formatting Toolbars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-slate-300 bg-slate-50">
              <button
                type="button"
                onClick={() => handleSelectPart('standard')}
                className={`px-3 py-1.5 text-left text-[11px] flex items-center gap-2 border-b sm:border-b-0 sm:border-r border-slate-200 transition-colors ${
                  selectedPart === 'standard' ? 'bg-cyan-100 text-cyan-950 font-semibold' : 'hover:bg-white text-slate-700'
                }`}
              >
                <span className="font-semibold">Standard:</span>
                <span className="font-mono text-[10px] bg-white px-1.5 py-0.5 rounded border border-slate-200">New · Open · Save · Print</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectPart('formatting')}
                className={`px-3 py-1.5 text-left text-[11px] flex items-center gap-2 transition-colors ${
                  selectedPart === 'formatting' ? 'bg-cyan-100 text-cyan-950 font-semibold' : 'hover:bg-white text-slate-700'
                }`}
              >
                <span className="font-semibold">{isMs ? 'Pemformatan:' : 'Formatting:'}</span>
                <span className="font-mono text-[10px] bg-white px-1.5 py-0.5 rounded border border-slate-200">Impact · 20 · B I U · Color</span>
              </button>
            </div>

            {/* Body: Objects Toolbar + Gray Pasteboard + White Paper */}
            <div className="flex flex-1 min-h-[250px]">
              {/* Left Objects Toolbar */}
              <button
                type="button"
                onClick={() => handleSelectPart('objects')}
                className={`w-12 py-2 flex flex-col items-center gap-1.5 border-r border-slate-300 shrink-0 transition-colors ${
                  selectedPart === 'objects' ? 'bg-violet-200 text-violet-950' : 'bg-slate-100 text-slate-700 hover:bg-slate-50'
                }`}
                title={isMs ? 'Bar Alat Objek' : 'Objects Toolbar'}
              >
                <span className="text-[9px] font-bold tracking-tight uppercase">{isMs ? 'Alat' : 'Tools'}</span>
                {['↖', 'A', '⊞', 'W', '🖼', '╲', '↗', '◯', '▭', '★'].map((glyph, i) => (
                  <span
                    key={i}
                    className="w-7 h-5 rounded bg-white border border-slate-300 text-[10px] flex items-center justify-center shadow-2xs"
                  >
                    {glyph}
                  </span>
                ))}
              </button>

              {/* Gray Pasteboard + Paper */}
              <div
                onClick={() => handleSelectPart('pasteboard')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleSelectPart('pasteboard')}
                className={`flex-1 p-4 relative flex items-center justify-center cursor-pointer transition-colors ${
                  selectedPart === 'pasteboard' ? 'bg-slate-400/70' : 'bg-slate-300/80'
                }`}
              >
                <div className="hidden sm:flex absolute left-3 top-3 bg-amber-100 border border-amber-400 rounded px-2 py-1 text-[10px] text-amber-900 shadow-xs">
                  {isMs ? 'Bahan di Pasteboard' : 'Staging on Pasteboard'}
                </div>

                {/* White Sheet of Paper */}
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectPart('guides');
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.stopPropagation();
                      handleSelectPart('guides');
                    }
                  }}
                  className={`bg-white shadow-md rounded-xs relative transition-transform duration-300 ${
                    zoomedIn ? 'scale-105 w-64 h-56' : 'w-52 h-52'
                  } p-3 flex flex-col justify-between border ${
                    selectedPart === 'guides' ? 'ring-2 ring-cyan-500' : 'border-slate-300'
                  }`}
                >
                  {/* Blue Layout Guides */}
                  <div className="w-full h-full border-2 border-dashed border-sky-400 p-2.5 flex flex-col justify-between">
                    <div className="border border-dotted border-slate-500 px-2 py-1 text-center text-[11px] font-bold text-slate-800 relative">
                      {wordArtText || (isMs ? 'Contoh Tajuk' : 'Sample Heading')}
                      <span className="w-1.5 h-1.5 bg-white border border-slate-700 rounded-full absolute -top-1 -left-1" />
                      <span className="w-1.5 h-1.5 bg-white border border-slate-700 rounded-full absolute -top-1 -right-1" />
                      <span className="w-1.5 h-1.5 bg-white border border-slate-700 rounded-full absolute -bottom-1 -left-1" />
                      <span className="w-1.5 h-1.5 bg-white border border-slate-700 rounded-full absolute -bottom-1 -right-1" />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-12 h-12 rounded-full bg-violet-200 border border-violet-500 flex items-center justify-center text-[9px] font-semibold text-violet-900">
                        Shift+◯
                      </div>
                      <div className="flex-1 bg-cyan-50 border border-cyan-400 rounded px-1.5 py-1 text-[9px] text-cyan-950">
                        {isMs ? 'Dalam Panduan Biru' : 'Inside Blue Layout Guides'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Status Bar */}
            <button
              type="button"
              onClick={() => handleSelectPart('statusbar')}
              className={`w-full px-3 py-1.5 text-left text-[11px] flex items-center justify-between border-t border-slate-300 font-mono tabular-nums transition-colors ${
                selectedPart === 'statusbar' ? 'bg-violet-100 text-violet-950 font-semibold' : 'bg-slate-100 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>{isMs ? 'Halaman 1 drpd 1' : 'Page 1 of 1'}</span>
              <span>
                {isMs ? 'Ked: 2.10, 1.50 in · Saiz: 4.50 × 1.25 in' : 'Pos: 2.10, 1.50 in · Size: 4.50 × 1.25 in'}
              </span>
            </button>
          </div>

          {/* Inspector Side Panel */}
          <div className="lg:col-span-4 rounded-xl border border-violet-200 bg-violet-50/70 p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="text-xs font-semibold text-violet-700">
                  {isMs ? 'Komponen Tetingkap Aktif' : 'Active Window Component'}
                </div>
                <ReadAloudButton
                  id={`ch1-lab-part-${selectedPart}-${lang}`}
                  text={`${windowParts[selectedPart].name}. ${windowParts[selectedPart].textbookFact}`}
                  lang={lang}
                  iconOnly
                  variant="subtle"
                />
              </div>
              <h4 className="font-heading font-bold text-lg text-slate-900">
                {windowParts[selectedPart].name}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {windowParts[selectedPart].textbookFact}
              </p>
            </div>

            <div className="mt-4 pt-4 border-t border-violet-200/80">
              <div className="text-xs font-semibold text-slate-600 mb-2">
                {isMs ? 'Pintas Pantas Bahagian' : 'Quick Jump Parts'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(windowParts) as WindowPartId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelectPart(id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                      selectedPart === id
                        ? 'bg-violet-600 text-white'
                        : 'bg-white text-slate-700 border border-violet-200 hover:bg-violet-100'
                    }`}
                  >
                    {windowParts[id].name.split(' (')[0].split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Multimedia Elements Explorer + Live Typography / WordArt Lab */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-violet-200 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between gap-2 mb-4">
            <div>
              <h3 className="font-heading font-bold text-base text-slate-900">
                {isMs ? 'Teras Multimedia Interaktif' : 'Interactive Multimedia Pillars'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {isMs
                  ? 'Klik mana-mana elemen multimedia untuk meneroka peranannya menurut buku teks Jennifer Gipp.'
                  : 'Click any multimedia element to explore how Jennifer Gipp defines its role in digital projects.'}
              </p>
            </div>
            <ReadAloudButton
              id={`ch1-lab-pillar-${activeMedia.id}-${lang}`}
              text={`${activeMedia.label}. ${activeMedia.summary} ${activeMedia.example}`}
              lang={lang}
              variant="subtle"
            />
          </div>

          <div className="grid grid-cols-5 gap-2 mb-4">
            {mediaList.map((item) => {
              const Icon = item.icon;
              const active = item.id === activeMediaId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    soundFX.playPop();
                    setActiveMediaId(item.id);
                    onExplore();
                  }}
                  className={`flex flex-col items-center justify-center gap-1.5 p-2.5 rounded-xl border transition-all ${
                    active
                      ? 'border-violet-500 bg-violet-50 shadow-xs -translate-y-0.5'
                      : 'border-slate-200 bg-slate-50/70 hover:bg-white'
                  }`}
                >
                  <span className={`w-9 h-9 rounded-lg ${item.color} text-white flex items-center justify-center`}>
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-semibold text-slate-800">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-violet-100 bg-violet-50/60 p-4">
            <div className="flex items-center gap-2 font-heading font-bold text-sm text-violet-900">
              <Layers className="w-4 h-4 text-violet-600" />
              <span>
                {isMs ? `${activeMedia.label} dalam Multimedia` : `${activeMedia.label} in Multimedia`}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">{activeMedia.summary}</p>
            <p className="mt-2 text-xs font-medium text-cyan-900 bg-cyan-50 border border-cyan-200 rounded-lg px-3 py-2">
              {activeMedia.example}
            </p>
          </div>
        </div>

        {/* Interactive Typography & WordArt Preview */}
        <div className="rounded-2xl border border-violet-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-heading font-bold text-base text-slate-900">
                  {isMs ? 'Peneroka Tipografi & WordArt' : 'Typography & WordArt Explorer'}
                </h3>
                <ReadAloudButton
                  id={`ch1-lab-wordart-${lang}`}
                  text={
                    isMs
                      ? 'Peneroka Tipografi dan WordArt. Uji gaya fon, saiz poin, warna dan kesan lengkungan WordArt secara langsung.'
                      : 'Typography and WordArt Explorer. Test font styles, point size, color, and curved WordArt effects live.'
                  }
                  lang={lang}
                  iconOnly
                  variant="subtle"
                />
              </div>
              <p className="text-xs text-slate-500">
                {isMs
                  ? 'Uji gaya fon, saiz poin, warna dan kesan lengkungan WordArt secara langsung.'
                  : 'Test font styles, point size, color, and curved WordArt effects live.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setCurvedWordArt((c) => !c);
                onExplore();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                curvedWordArt ? 'bg-cyan-600 text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {isMs
                ? `Lengkung WordArt: ${curvedWordArt ? 'Hidup' : 'Mati'}`
                : `WordArt Curve: ${curvedWordArt ? 'On' : 'Off'}`}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div>
              <label htmlFor="ch1-wordart-input" className="block text-xs font-semibold text-slate-700 mb-1">
                {isMs ? 'Teks Tajuk' : 'Heading Text'}
              </label>
              <input
                id="ch1-wordart-input"
                type="text"
                value={wordArtText}
                onChange={(e) => setWordArtText(e.target.value)}
                maxLength={28}
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
            <div>
              <label htmlFor="ch1-fontsize" className="block text-xs font-semibold text-slate-700 mb-1">
                {isMs ? 'Saiz Fon:' : 'Font Size:'}{' '}
                <span className="font-mono tabular-nums">{fontSize} pt</span>
              </label>
              <input
                id="ch1-fontsize"
                type="range"
                min={16}
                max={40}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full accent-violet-600"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 mb-4">
            {FONT_DEMOS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setFontId(f.id);
                  onExplore();
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                  fontId === f.id
                    ? 'bg-violet-600 text-white border-violet-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {isMs ? f.nameMs : f.nameEn}
              </button>
            ))}
            <div className="flex items-center gap-1.5 ml-auto">
              {['#6D28D9', '#0891B2', '#DB2777', '#0F172A'].map((col) => (
                <button
                  key={col}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setTextColor(col);
                  }}
                  className={`w-5 h-5 rounded-full border-2 ${textColor === col ? 'border-slate-900 scale-110' : 'border-white shadow-xs'}`}
                  style={{ backgroundColor: col }}
                  aria-label={`${isMs ? 'Pilih warna' : 'Select color'} ${col}`}
                />
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-violet-50 to-cyan-50 min-h-[110px] flex items-center justify-center p-4 overflow-hidden">
            {curvedWordArt ? (
              <svg viewBox="0 0 360 95" className="w-full max-w-sm h-24">
                <defs>
                  <path id="wordart-arc" d="M 20 75 Q 180 18 340 75" />
                </defs>
                <text
                  fill={textColor}
                  fontSize={Math.min(30, fontSize)}
                  fontWeight="800"
                  textAnchor="middle"
                  className={activeFont.sampleClass}
                >
                  <textPath href="#wordart-arc" startOffset="50%">
                    {wordArtText || 'WORDART PREVIEW'}
                  </textPath>
                </text>
              </svg>
            ) : (
              <span
                className={`${activeFont.sampleClass} text-center break-words`}
                style={{ fontSize: `${fontSize}px`, color: textColor }}
              >
                {wordArtText || 'WORDART PREVIEW'}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Save vs Save As Dialog */}
      {saveModalMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4" role="dialog" aria-modal="true">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-5">
            <h4 className="font-heading font-bold text-lg text-slate-900">
              {saveModalMode === 'save'
                ? isMs
                  ? 'Save (Mengemas Kini Fail Sedia Ada)'
                  : 'Save (Updates Existing File)'
                : isMs
                  ? 'Save As (Mencipta Salinan Baharu)'
                  : 'Save As (Creates a New Copy)'}
            </h4>
            <p className="mt-1.5 text-sm text-slate-600">
              {saveModalMode === 'save'
                ? isMs
                  ? `Oleh sebab "${docName}" pernah disimpan sebelum ini, klik Save akan mengemas kini fail sedia ada terus tanpa meminta nama baharu.`
                  : `Because "${docName}" was already saved before, clicking Save immediately updates the existing file without asking for a new name.`
                : isMs
                  ? 'Gunakan Save As apabila anda ingin menukar nama fail atau memilih folder baharu sambil mengekalkan fail asal tanpa disentuh.'
                  : 'Use Save As when you want to rename the file or choose a new folder while keeping your original file untouched.'}
            </p>
            {saveModalMode === 'saveas' && (
              <div className="mt-3">
                <label htmlFor="save-as-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  {isMs ? 'Nama Fail Baharu' : 'New File Name'}
                </label>
                <input
                  id="save-as-name"
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            )}
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSaveModalMode(null)}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200"
              >
                {isMs ? 'Batal' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFX.playSuccess();
                  if (saveModalMode === 'saveas' && draftName.trim()) {
                    const prev = docName;
                    setDocName(draftName.trim());
                    setSaveToast(
                      isMs
                        ? `Salinan baharu "${draftName.trim()}" disimpan sambil mengekalkan fail asal "${prev}"!`
                        : `Saved new copy "${draftName.trim()}" while keeping original "${prev}" intact!`,
                    );
                  } else {
                    setSaveToast(
                      isMs
                        ? `Kemas kini disimpan terus ke "${docName}".`
                        : `Saved updates directly to "${docName}".`,
                    );
                  }
                  setSaveModalMode(null);
                }}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700"
              >
                {isMs
                  ? `Sahkan ${saveModalMode === 'save' ? 'Save' : 'Save As'}`
                  : `Confirm ${saveModalMode === 'save' ? 'Save' : 'Save As'}`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
