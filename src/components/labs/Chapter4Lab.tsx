import React, { useEffect, useState } from 'react';
import {
  Camera,
  Film,
  FolderOpen,
  Image as ImageIcon,
  Music,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import type { AppLanguage } from '../../utils/i18n';
import { soundFX } from '../../utils/soundEffects';
import { ReadAloudButton } from '../ReadAloudButton';

interface Chapter4LabProps {
  lang?: AppLanguage;
  onExplore: () => void;
}

const TIMELINE_ITEMS_EN = [
  {
    id: 'v1',
    track: 'Video',
    title: 'Clip 5 · Park Intro',
    duration: '0:06',
    color: 'bg-sky-600',
    explanation:
      'First video clip dragged from the Movie Maker Sample File collection onto the Storyboard. Notice the outline effect star in the bottom-left corner!',
  },
  {
    id: 'p1',
    track: 'Video',
    title: 'Photo · Boy 1',
    duration: '0:05',
    color: 'bg-cyan-600',
    explanation: 'Still photograph dragged from the Pictures collection and placed cleanly between video clips.',
  },
  {
    id: 'v2',
    track: 'Video',
    title: 'Clip 2 · Tunnel Play',
    duration: '0:07',
    color: 'bg-blue-700',
    explanation: 'Second video clip in sequence. Clicking any clip loads it into the Preview Monitor on the right.',
  },
  {
    id: 't1',
    track: 'Transition',
    title: 'Transition Slot',
    duration: '0:01',
    color: 'bg-indigo-500',
    explanation:
      'Small box between clips on the Storyboard (or Transition row on the Timeline) where transitions are dropped in Chapter 5.',
  },
  {
    id: 'a1',
    track: 'Audio/Music',
    title: 'Beethoven’s Symphony No. 9',
    duration: '0:18',
    color: 'bg-teal-600',
    explanation: 'Background music imported into the Audio collection and placed on the Audio/Music timeline track.',
  },
  {
    id: 'txt1',
    track: 'Title Overlay',
    title: 'Opening Title Track',
    duration: '0:04',
    color: 'bg-slate-700',
    explanation: 'Title Overlay track displays text titles over video or on solid title cards.',
  },
];

const TIMELINE_ITEMS_MS = [
  {
    id: 'v1',
    track: 'Video',
    title: 'Klip 5 · Pengenalan Taman',
    duration: '0:06',
    color: 'bg-sky-600',
    explanation:
      'Klip video pertama yang diseret daripada koleksi Movie Maker Sample File ke atas Storyboard. Perhatikan ikon bintang garis luar di sudut kiri bawah!',
  },
  {
    id: 'p1',
    track: 'Video',
    title: 'Foto · Boy 1',
    duration: '0:05',
    color: 'bg-cyan-600',
    explanation: 'Gambar foto pegun yang diseret daripada koleksi Pictures dan diletakkan kemas di antara klip video.',
  },
  {
    id: 'v2',
    track: 'Video',
    title: 'Klip 2 · Bermain di Terowong',
    duration: '0:07',
    color: 'bg-blue-700',
    explanation: 'Klip video kedua mengikut urutan. Mengklik mana-mana klip memuatkannya ke dalam Preview Monitor di sebelah kanan.',
  },
  {
    id: 't1',
    track: 'Peralihan (Transition)',
    title: 'Slot Peralihan',
    duration: '0:01',
    color: 'bg-indigo-500',
    explanation:
      'Kotak kecil di antara klip pada Storyboard (atau baris Transition pada Timeline) tempat kesan peralihan diletakkan dalam Bab 5.',
  },
  {
    id: 'a1',
    track: 'Audio/Muzik',
    title: 'Beethoven’s Symphony No. 9',
    duration: '0:18',
    color: 'bg-teal-600',
    explanation: 'Muzik latar yang diimport ke dalam koleksi Audio dan diletakkan pada trek garis masa Audio/Music.',
  },
  {
    id: 'txt1',
    track: 'Tindihan Tajuk (Title Overlay)',
    title: 'Trek Tajuk Pembukaan',
    duration: '0:04',
    color: 'bg-slate-700',
    explanation: 'Trek Title Overlay memaparkan tajuk teks di atas video atau pada kad tajuk berwarna pepejal.',
  },
];

export const Chapter4Lab: React.FC<Chapter4LabProps> = ({ lang = 'en', onExplore }) => {
  const isMs = lang === 'ms';
  const [leftPane, setLeftPane] = useState<'tasks' | 'collections'>('tasks');
  const [timelineMode, setTimelineMode] = useState<'storyboard' | 'timeline'>('timeline');
  const [expandedVideoTrack, setExpandedVideoTrack] = useState(true);
  const [selectedItemId, setSelectedItemId] = useState('v1');
  const [isPlaying, setIsPlaying] = useState(false);
  const [playIndex, setPlayIndex] = useState(0);
  const [songSeconds, setSongSeconds] = useState(180);

  const itemsList = isMs ? TIMELINE_ITEMS_MS : TIMELINE_ITEMS_EN;
  const sequenceClips = itemsList.slice(0, 3);
  const selectedItem = itemsList.find((i) => i.id === selectedItemId) || itemsList[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setPlayIndex((prev) => {
        const next = (prev + 1) % 3;
        const clipIds = ['v1', 'p1', 'v2'];
        setSelectedItemId(clipIds[next]);
        return next;
      });
    }, 1500);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const tenPercent = Math.round(songSeconds * 0.1 * 10) / 10;
  const maxAllowed = Math.min(30, tenPercent);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-slate-900">
                {isMs ? 'Tetingkap Penyuntingan Video Interaktif' : 'Interactive Video Editing Window'}
              </h3>
              <p className="text-xs text-slate-500">
                {isMs
                  ? 'Tukar antara Movie Tasks dan Collections, Storyboard dan Timeline, serta klik mana-mana klip trek untuk memeriksa peranannya.'
                  : 'Switch Movie Tasks vs. Collections, toggle Storyboard vs. Timeline, and click any track clip to inspect its role.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ReadAloudButton
              id={`ch4-lab-editor-${lang}`}
              text={
                isMs
                  ? 'Tetingkap Penyuntingan Video Interaktif. Tukar antara Movie Tasks dan Collections, Storyboard dan Timeline, serta klik mana-mana klip trek untuk memeriksa peranannya.'
                  : 'Interactive Video Editing Window. Switch Movie Tasks versus Collections, toggle Storyboard versus Timeline, and click any track clip to inspect its role.'
              }
              lang={lang}
            />
            <div className="inline-flex rounded-lg bg-sky-50 border border-sky-200 p-1">
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setLeftPane('tasks');
                  onExplore();
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                  leftPane === 'tasks' ? 'bg-sky-600 text-white' : 'text-sky-900'
                }`}
              >
                {isMs ? 'Panel Tugasan' : 'Tasks Pane'}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setLeftPane('collections');
                  onExplore();
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                  leftPane === 'collections' ? 'bg-sky-600 text-white' : 'text-sky-900'
                }`}
              >
                {isMs ? 'Panel Koleksi' : 'Collections Pane'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                soundFX.playPop();
                setTimelineMode((m) => (m === 'timeline' ? 'storyboard' : 'timeline'));
                onExplore();
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-800 text-white hover:bg-blue-900"
            >
              {timelineMode === 'timeline'
                ? isMs
                  ? 'Papar Storyboard'
                  : 'Show Storyboard'
                : isMs
                  ? 'Papar Timeline'
                  : 'Show Timeline'}
            </button>
          </div>
        </div>

        {/* Simulated Movie Maker Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-3 rounded-xl border border-sky-200 bg-sky-50/70 p-3 space-y-3">
            {leftPane === 'tasks' ? (
              <>
                <div className="font-heading font-bold text-xs text-sky-950">Movie Tasks</div>
                <div className="space-y-2 text-xs">
                  <div className="bg-white rounded-lg p-2.5 border border-sky-200">
                    <div className="font-bold text-sky-800">1. Capture Video</div>
                    <p className="text-[11px] text-slate-600 mt-1">
                      {isMs ? 'Import video · Import gambar · Import audio atau muzik' : 'Import video · Import pictures · Import audio or music'}
                    </p>
                  </div>
                  <div className="bg-white rounded-lg p-2.5 border border-sky-200">
                    <div className="font-bold text-sky-800">2. Edit Movie</div>
                    <p className="text-[11px] text-slate-600 mt-1">
                      {isMs ? 'Papar koleksi · Kesan video · Peralihan video · Tajuk' : 'Show collections · Video effects · Video transitions · Titles'}
                    </p>
                  </div>
                  <div className="bg-white rounded-lg p-2.5 border border-sky-200">
                    <div className="font-bold text-sky-800">3. Finish Movie</div>
                    <p className="text-[11px] text-slate-600 mt-1">
                      {isMs ? 'Simpan ke komputer · Simpan ke CD · Hantar ke Web' : 'Save to my computer · Save to CD · Send to the Web'}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="font-heading font-bold text-xs text-sky-950">
                  {isMs ? 'Folder Koleksi' : 'Collections Folders'}
                </div>
                <div className="space-y-1.5 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setSelectedItemId('v1');
                    }}
                    className="w-full flex items-center gap-2 bg-white rounded-lg px-2.5 py-2 border border-sky-200 hover:bg-sky-100 text-left font-medium"
                  >
                    <Film className="w-3.5 h-3.5 text-sky-600" />
                    {isMs ? 'Klip Video Sampel (5)' : 'Sample Video Clips (5)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setSelectedItemId('p1');
                    }}
                    className="w-full flex items-center gap-2 bg-white rounded-lg px-2.5 py-2 border border-sky-200 hover:bg-sky-100 text-left font-medium"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-cyan-600" />
                    {isMs ? 'Koleksi Gambar (6)' : 'Pictures Collection (6)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setSelectedItemId('a1');
                    }}
                    className="w-full flex items-center gap-2 bg-white rounded-lg px-2.5 py-2 border border-sky-200 hover:bg-sky-100 text-left font-medium"
                  >
                    <Music className="w-3.5 h-3.5 text-teal-600" />
                    {isMs ? 'Koleksi Audio (1)' : 'Audio Collection (1)'}
                  </button>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
                    <FolderOpen className="w-3.5 h-3.5" />
                    {isMs ? 'Folder berasingan mengelakkan media berselerak!' : 'Separate folders prevent media clutter!'}
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-6 rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-sky-700">
                    {isMs ? 'Elemen Trek Dipilih' : 'Selected Track Element'} · {selectedItem.track}
                  </span>
                  <ReadAloudButton
                    id={`ch4-lab-track-${selectedItem.id}-${lang}`}
                    text={`${selectedItem.track}. ${selectedItem.title}. ${selectedItem.explanation}`}
                    lang={lang}
                    iconOnly
                    variant="subtle"
                  />
                </div>
                <h4 className="font-heading font-bold text-base text-slate-900 mt-1">{selectedItem.title}</h4>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">{selectedItem.explanation}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
                <span>
                  {isMs ? 'Tempoh:' : 'Duration:'} {selectedItem.duration}
                </span>
                <span>
                  {isMs ? 'Paparan:' : 'View:'} {timelineMode === 'timeline' ? 'Timeline' : 'Storyboard'}
                </span>
              </div>
            </div>

            {/* Preview Monitor */}
            <div className="md:col-span-6 rounded-xl bg-slate-950 text-white p-3.5 flex flex-col justify-between border border-slate-800">
              <div className="flex items-center justify-between text-[11px] text-sky-300 font-mono">
                <span>PREVIEW MONITOR</span>
                <span className="tabular-nums">{sequenceClips[playIndex]?.duration || '0:06'}</span>
              </div>

              <div className="my-3 h-32 rounded-lg bg-gradient-to-br from-blue-900 via-sky-800 to-cyan-700 flex flex-col items-center justify-center p-3 text-center relative overflow-hidden">
                <span className="text-xs font-semibold text-cyan-200">{sequenceClips[playIndex]?.track}</span>
                <span className="font-heading font-bold text-base text-white mt-1">
                  {sequenceClips[playIndex]?.title}
                </span>
                <div className="mt-3 flex items-end gap-1 h-5">
                  {[0.4, 0.9, 0.6, 1, 0.5, 0.8, 0.45, 0.85, 0.6].map((h, i) => (
                    <span
                      key={i}
                      className={`w-1.5 rounded-full bg-cyan-300 ${isPlaying ? 'animate-wave-bar' : ''}`}
                      style={{ height: `${h * 20}px`, animationDelay: `${i * 90}ms` }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setIsPlaying(false);
                    setPlayIndex(0);
                    setSelectedItemId(sequenceClips[0].id);
                    onExplore();
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {isMs ? 'Undur' : 'Rewind'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playPop();
                    setIsPlaying((p) => !p);
                    onExplore();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isPlaying
                    ? isMs
                      ? 'Jeda'
                      : 'Pause'
                    : isMs
                      ? 'Main Storyboard'
                      : 'Play Storyboard'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Storyboard OR Expanded Timeline */}
        <div className="mt-4 rounded-xl border border-sky-200 bg-slate-900 text-slate-100 p-3.5">
          {timelineMode === 'storyboard' ? (
            <div>
              <div className="text-xs font-semibold text-sky-300 mb-2.5">
                {isMs
                  ? 'Paparan Storyboard (Klik mana-mana kotak babak atau slot peralihan)'
                  : 'Storyboard View (Click any scene box or transition slot)'}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setSelectedItemId('v1');
                    setPlayIndex(0);
                  }}
                  className={`relative w-32 h-20 rounded-lg border-2 p-2 text-left transition-all ${
                    selectedItemId === 'v1' ? 'border-cyan-400 bg-sky-800' : 'border-slate-600 bg-slate-800 hover:border-sky-400'
                  }`}
                >
                  <span className="text-[11px] font-bold block">{isMs ? 'Klip 5 · Pengenalan' : 'Clip 5 · Intro'}</span>
                  <span className="text-[10px] text-slate-300">{isMs ? 'Klip Video' : 'Video Clip'}</span>
                  <span className="absolute bottom-1.5 left-2 text-xs text-slate-300" title={isMs ? 'Bintang Kesan (garis luar)' : 'Effect Star (outline)'}>
                    ☆
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setSelectedItemId('t1');
                  }}
                  className={`w-9 h-12 rounded border text-xs flex items-center justify-center ${
                    selectedItemId === 't1' ? 'border-cyan-400 bg-indigo-600' : 'border-slate-600 bg-slate-800'
                  }`}
                  title={isMs ? 'Slot Peralihan' : 'Transition Slot'}
                >
                  ▷
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setSelectedItemId('p1');
                    setPlayIndex(1);
                  }}
                  className={`relative w-32 h-20 rounded-lg border-2 p-2 text-left transition-all ${
                    selectedItemId === 'p1' ? 'border-cyan-400 bg-cyan-800' : 'border-slate-600 bg-slate-800 hover:border-sky-400'
                  }`}
                >
                  <span className="text-[11px] font-bold block">{isMs ? 'Foto · Boy 1' : 'Photo · Boy 1'}</span>
                  <span className="text-[10px] text-slate-300">{isMs ? 'Gambar' : 'Picture'}</span>
                  <span className="absolute bottom-1.5 left-2 text-xs text-slate-300">☆</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setSelectedItemId('t1');
                  }}
                  className="w-9 h-12 rounded border border-slate-600 bg-slate-800 text-xs flex items-center justify-center"
                >
                  ▷
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setSelectedItemId('v2');
                    setPlayIndex(2);
                  }}
                  className={`relative w-32 h-20 rounded-lg border-2 p-2 text-left transition-all ${
                    selectedItemId === 'v2' ? 'border-cyan-400 bg-blue-800' : 'border-slate-600 bg-slate-800 hover:border-sky-400'
                  }`}
                >
                  <span className="text-[11px] font-bold block">{isMs ? 'Klip 2 · Terowong' : 'Clip 2 · Tunnel'}</span>
                  <span className="text-[10px] text-slate-300">{isMs ? 'Klip Video' : 'Video Clip'}</span>
                  <span className="absolute bottom-1.5 left-2 text-xs text-slate-300">☆</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] text-sky-300 font-mono tabular-nums border-b border-slate-700 pb-1.5">
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setExpandedVideoTrack((e) => !e);
                  }}
                  className="text-left font-sans font-semibold text-white hover:text-cyan-300"
                >
                  {expandedVideoTrack
                    ? isMs
                      ? '− Runtuhkan Trek Video'
                      : '− Collapse Video Tracks'
                    : isMs
                      ? '+ Kembangkan Trek Video'
                      : '+ Expand Video Tracks'}
                </button>
                <span>0:00:00 · 0:05:00 · 0:10:00 · 0:15:00 · 0:20:00</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="w-24 text-[11px] font-semibold text-slate-300 shrink-0">Video</span>
                <div className="flex-1 grid grid-cols-3 gap-1.5">
                  {sequenceClips.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        setSelectedItemId(c.id);
                        setPlayIndex(idx);
                        onExplore();
                      }}
                      className={`${c.color} rounded px-2 py-1.5 text-[11px] font-semibold text-left truncate border ${
                        selectedItemId === c.id ? 'border-white ring-1 ring-cyan-300' : 'border-transparent'
                      }`}
                    >
                      {c.title}
                    </button>
                  ))}
                </div>
              </div>

              {expandedVideoTrack && (
                <>
                  <div className="flex items-center gap-2">
                    <span className="w-24 text-[11px] font-semibold text-slate-400 shrink-0">Transition</span>
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        setSelectedItemId('t1');
                      }}
                      className={`flex-1 rounded px-2 py-1 text-[11px] text-left border ${
                        selectedItemId === 't1' ? 'bg-indigo-700 border-cyan-300' : 'bg-slate-800 border-slate-700 text-slate-300'
                      }`}
                    >
                      {isMs ? 'Lorong peralihan (di antara klip)' : 'Transition lane (between clips)'}
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="w-24 text-[11px] font-semibold text-slate-400 shrink-0">Audio/Music</span>
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        setSelectedItemId('a1');
                      }}
                      className={`flex-1 rounded px-2 py-1 text-[11px] text-left border ${
                        selectedItemId === 'a1' ? 'bg-teal-700 border-cyan-300' : 'bg-teal-950 border-teal-700 text-teal-200'
                      }`}
                    >
                      Beethoven’s Symphony No. 9 ({isMs ? 'Trek Muzik' : 'Music Track'})
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="w-24 text-[11px] font-semibold text-slate-400 shrink-0">Title Overlay</span>
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        setSelectedItemId('txt1');
                      }}
                      className={`w-1/3 rounded px-2 py-1 text-[11px] text-left border ${
                        selectedItemId === 'txt1' ? 'bg-slate-600 border-cyan-300' : 'bg-slate-800 border-slate-700 text-slate-300'
                      }`}
                    >
                      Title Overlay
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Copyright 30s / 10% Calculator */}
      <div className="rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-base text-slate-900">
                {isMs
                  ? 'Kalkulator Undang-Undang Hak Cipta Penggunaan Adil (Pelajaran 4-2)'
                  : 'Interactive Copyright Law Fair-Use Calculator (Lesson 4-2)'}
              </h4>
              <p className="text-xs text-slate-500">
                {isMs
                  ? 'Seret panjang lagu untuk mengesahkan peraturan buku teks: “30 saat atau 10% daripada lagu—mana yang lebih pendek.”'
                  : 'Slide the song length to verify the textbook rule: “30 seconds or 10% of the song—whichever is less.”'}
              </p>
            </div>
          </div>
          <ReadAloudButton
            id={`ch4-lab-copyright-${lang}`}
            text={
              isMs
                ? `Kalkulator Undang-Undang Hak Cipta Penggunaan Adil. Peraturan buku teks ialah 30 saat atau 10 peratus daripada lagu, mana yang lebih pendek. Untuk lagu ${songSeconds} saat, klip yang dibenarkan ialah ${maxAllowed} saat.`
                : `Interactive Copyright Law Fair-Use Calculator. The textbook rule is 30 seconds or 10 percent of the song, whichever is less. For a ${songSeconds} second song, the allowed clip is ${maxAllowed} seconds.`
            }
            lang={lang}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-6">
            <label htmlFor="song-len" className="block text-xs font-semibold text-slate-700 mb-1.5">
              {isMs ? 'Jumlah Panjang Lagu:' : 'Total Song Length:'}{' '}
              <span className="font-mono tabular-nums">
                {songSeconds} {isMs ? 'saat' : 'seconds'}
              </span>{' '}
              ({Math.floor(songSeconds / 60)}m {songSeconds % 60}s)
            </label>
            <input
              id="song-len"
              type="range"
              min={60}
              max={420}
              step={10}
              value={songSeconds}
              onChange={(e) => {
                setSongSeconds(Number(e.target.value));
                onExplore();
              }}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="md:col-span-6 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-2.5">
              <div className="text-[11px] text-slate-500">{isMs ? '10% drpd Lagu' : '10% of Song'}</div>
              <div className="font-mono font-bold text-base text-slate-900 tabular-nums">{tenPercent}s</div>
            </div>
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-2.5">
              <div className="text-[11px] text-slate-500">{isMs ? 'Had Maksimum' : 'Cap Limit'}</div>
              <div className="font-mono font-bold text-base text-slate-900 tabular-nums">30s</div>
            </div>
            <div className="rounded-xl bg-blue-700 text-white p-2.5">
              <div className="text-[11px] text-sky-200">{isMs ? 'Klip Dibenarkan' : 'Allowed Clip'}</div>
              <div className="font-mono font-bold text-base tabular-nums">{maxAllowed}s</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
