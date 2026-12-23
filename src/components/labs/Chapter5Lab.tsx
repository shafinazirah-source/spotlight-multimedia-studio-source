import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clapperboard,
  Scissors,
  Sliders,
  Sparkles,
  StepForward,
  Type,
  Volume2,
} from 'lucide-react';
import type { AppLanguage } from '../../utils/i18n';
import { soundFX } from '../../utils/soundEffects';
import { ReadAloudButton } from '../ReadAloudButton';

interface Chapter5LabProps {
  lang?: AppLanguage;
  onExplore: () => void;
}

type EffectType = 'none' | 'easeIn' | 'slowHalf' | 'fadeIn' | 'fadeOut';
type TransitionType = 'cut' | 'circle' | 'fanIn' | 'dissolve';

export const Chapter5Lab: React.FC<Chapter5LabProps> = ({ lang = 'en', onExplore }) => {
  const isMs = lang === 'ms';

  const [frameIndex, setFrameIndex] = useState(14);
  const [isSplit, setIsSplit] = useState(false);
  const [deletedFirstHalf, setDeletedFirstHalf] = useState(false);

  const [effects, setEffects] = useState<EffectType[]>(['slowHalf']);
  const [transition, setTransition] = useState<TransitionType>('circle');
  const [transitionProgress, setTransitionProgress] = useState(0);
  const [playingTransition, setPlayingTransition] = useState(false);

  const [musicTrimSec, setMusicTrimSec] = useState(60);
  const [audioMix, setAudioMix] = useState(85);
  const [movieTitle, setMovieTitle] = useState('Fun at the Park');
  const [creditsText, setCreditsText] = useState('Thanks for watching! · Edited by Student Creator');
  const [exportDest, setExportDest] = useState<'computer' | 'cd' | 'email' | 'web' | 'dv'>('computer');
  const [exportDone, setExportDone] = useState(false);

  useEffect(() => {
    if (!playingTransition) return;
    setTransitionProgress(0);
    const interval = window.setInterval(() => {
      setTransitionProgress((p) => {
        if (p >= 100) {
          setPlayingTransition(false);
          window.clearInterval(interval);
          return 100;
        }
        return p + 5;
      });
    }, 55);
    return () => window.clearInterval(interval);
  }, [playingTransition]);

  const toggleEffect = (eff: EffectType) => {
    soundFX.playPop();
    onExplore();
    if (eff === 'none') {
      setEffects([]);
      return;
    }
    setEffects((prev) =>
      prev.includes(eff) ? prev.filter((item) => item !== eff) : [...prev.slice(-1), eff],
    );
  };

  const timeFormatted = `0:00:${String(Math.floor(frameIndex / 2)).padStart(2, '0')}.${String((frameIndex % 2) * 50).padStart(2, '0')}`;

  return (
    <div className="space-y-6 text-slate-100">
      {/* 1. Frame Splitting + Blue Effect Star Studio */}
      <div className="rounded-2xl border border-indigo-400/30 bg-[#171238]/95 p-5 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-fuchsia-500/20 text-fuchsia-300 flex items-center justify-center border border-fuchsia-400/30">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-white">
                {isMs
                  ? 'Penyunting Pascaproduksi: Split, Kesan & Peralihan'
                  : 'Post-Production Editor: Split, Effects & Transitions'}
              </h3>
              <p className="text-xs text-indigo-200">
                {isMs
                  ? 'Mara bingkai demi bingkai, belah Klip 3 (Split), tindankan kesan video (lihat bintang biru menyala!), dan pratonton peralihan.'
                  : 'Advance frame-by-frame, split Clip 3, stack video effects (watch the blue stars light up!), and preview transitions.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ReadAloudButton
              id={`ch5-lab-editor-${lang}`}
              text={
                isMs
                  ? 'Penyunting Pascaproduksi: Split, Kesan dan Peralihan. Mara bingkai demi bingkai, belah Klip 3, tindankan kesan video untuk melihat bintang biru menyala, dan pratonton peralihan.'
                  : 'Post-Production Editor: Split, Effects and Transitions. Advance frame by frame, split Clip 3, stack video effects to watch the blue stars light up, and preview transitions.'
              }
              lang={lang}
              variant="dark"
            />
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setFrameIndex(14);
                setIsSplit(false);
                setDeletedFirstHalf(false);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-900/80 border border-indigo-400/30 text-indigo-100 hover:bg-indigo-800"
            >
              {isMs ? 'Set Semula Demo Split' : 'Reset Split Demo'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Splitting & Effect Stack */}
          <div className="lg:col-span-6 rounded-xl border border-indigo-400/25 bg-slate-950/70 p-4 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-cyan-300 tabular-nums">
              <span>{isMs ? 'KLIP 3 · PENGGOSEKAN BINGKAI' : 'CLIP 3 · FRAME SCRUBBER'}</span>
              <span>
                {isMs ? 'Masa:' : 'Time:'} {timeFormatted}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setFrameIndex((f) => (f < 52 ? f + 1 : 0));
                  onExplore();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-800 hover:bg-indigo-700 text-white"
              >
                <StepForward className="w-3.5 h-3.5" />
                {isMs ? 'Bingkai Seterusnya' : 'Next Frame'}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFX.playPop();
                  setIsSplit(true);
                  onExplore();
                }}
                disabled={isSplit}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-fuchsia-600 hover:bg-fuchsia-500 disabled:opacity-45 text-white"
              >
                <Scissors className="w-3.5 h-3.5" />
                {isSplit
                  ? isMs
                    ? 'Klip Dibelah Dua!'
                    : 'Clip Split into Two!'
                  : isMs
                    ? 'Belah Klip Di Sini (Split)'
                    : 'Split Clip Here'}
              </button>
              {isSplit && !deletedFirstHalf && (
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playSuccess();
                    setDeletedFirstHalf(true);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white"
                >
                  {isMs ? 'Padam Separuh Pertama' : 'Delete First Half'}
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 pt-1">
              {!deletedFirstHalf && (
                <div className="flex-1 rounded-lg border-2 border-cyan-400/70 bg-indigo-900/70 p-2.5 relative min-h-[72px]">
                  <span className="text-xs font-bold text-white block">
                    {isSplit
                      ? isMs
                        ? 'Klip 3 (Bahagian A — Dibuang)'
                        : 'Clip 3 (Part A — Unwanted)'
                      : isMs
                        ? 'Klip 3 · Terowong'
                        : 'Clip 3 · Tunnel'}
                  </span>
                  <span className="text-[11px] text-indigo-200">
                    {isSplit ? `0:00:00 -> ${timeFormatted}` : isMs ? 'Klip Asal Penuh' : 'Full Raw Clip'}
                  </span>
                  <div className="mt-1.5 flex items-center gap-1">
                    {effects.length === 0 ? (
                      <span className="text-xs text-slate-400" title={isMs ? 'Tiada kesan' : 'No effects'}>
                        ☆
                      </span>
                    ) : (
                      effects.map((ef) => (
                        <span key={ef} className="text-sm text-sky-400" title={`Blue Star Effect: ${ef}`}>
                          ★
                        </span>
                      ))
                    )}
                    <span className="text-[10px] text-sky-300 ml-1">
                      {effects.length > 0
                        ? isMs
                          ? `${effects.length} bintang kesan biru`
                          : `${effects.length} blue effect star(s)`
                        : isMs
                          ? 'Bintang garis luar (tiada kesan)'
                          : 'Outline star (no effect)'}
                    </span>
                  </div>
                </div>
              )}

              {isSplit && (
                <div className="flex-1 rounded-lg border-2 border-fuchsia-400 bg-fuchsia-950/60 p-2.5 relative min-h-[72px]">
                  <span className="text-xs font-bold text-white block">
                    {isMs ? 'Klip 3 (Bahagian B — Simpan)' : 'Clip 3 (Part B — Keep)'}
                  </span>
                  <span className="text-[11px] text-fuchsia-200">
                    {timeFormatted} -&gt; {isMs ? 'Tamat' : 'End'}
                  </span>
                  <div className="mt-1.5 flex items-center gap-1">
                    {effects.map((ef) => (
                      <span key={ef} className="text-sm text-sky-400">
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className="text-xs font-semibold text-indigo-200 mb-1.5">
                {isMs
                  ? 'Kesan Video (Klik sehingga 2 untuk melihat Bintang Biru)'
                  : 'Video Effects (Click up to 2 to see Blue Stars)'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'slowHalf', label: 'Slow Down, Half' },
                    { id: 'easeIn', label: 'Ease In' },
                    { id: 'fadeIn', label: 'Fade In, From Black' },
                    { id: 'fadeOut', label: 'Fade Out, To Black' },
                    { id: 'none', label: isMs ? 'Kosongkan Kesan' : 'Clear Effects' },
                  ] as const
                ).map((ef) => {
                  const active = effects.includes(ef.id);
                  return (
                    <button
                      key={ef.id}
                      type="button"
                      onClick={() => toggleEffect(ef.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                        active
                          ? 'bg-sky-500 text-slate-950 border-sky-300'
                          : 'bg-indigo-950/80 text-indigo-100 border-indigo-500/30 hover:bg-indigo-900'
                      }`}
                    >
                      {ef.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Transition Previewer */}
          <div className="lg:col-span-6 rounded-xl border border-indigo-400/25 bg-slate-950/70 p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-cyan-300">
                  {isMs
                    ? 'Simulator Peralihan Video (60 pilihan dalam Movie Maker)'
                    : 'Video Transition Simulator (60 in Movie Maker)'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playPop();
                    setPlayingTransition(true);
                    onExplore();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {isMs ? 'Pratonton Peralihan' : 'Preview Transition'}
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {(
                  [
                    { id: 'circle', label: 'Circle' },
                    { id: 'fanIn', label: 'Fan In' },
                    { id: 'dissolve', label: 'Cross Dissolve' },
                    { id: 'cut', label: isMs ? 'Potongan Terus' : 'Direct Cut' },
                  ] as const
                ).map((tr) => (
                  <button
                    key={tr.id}
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setTransition(tr.id);
                      setPlayingTransition(true);
                      onExplore();
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                      transition === tr.id
                        ? 'bg-fuchsia-600 text-white border-fuchsia-400'
                        : 'bg-indigo-950 text-indigo-200 border-indigo-500/30'
                    }`}
                  >
                    {tr.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative h-36 rounded-xl overflow-hidden border border-indigo-400/30 bg-slate-900">
              <div
                className={`absolute inset-0 bg-gradient-to-br from-purple-700 to-indigo-800 flex flex-col items-center justify-center p-4 transition-opacity ${
                  effects.includes('fadeIn') && transitionProgress < 20 ? 'opacity-40' : 'opacity-100'
                }`}
              >
                <span className="text-xs text-indigo-200">{isMs ? 'Klip A' : 'Clip A'}</span>
                <span className="font-heading font-bold text-lg text-white">{movieTitle}</span>
              </div>

              <div
                className="absolute inset-0 bg-gradient-to-br from-cyan-600 to-blue-700 flex flex-col items-center justify-center p-4"
                style={{
                  opacity:
                    transition === 'dissolve'
                      ? transitionProgress / 100
                      : transition === 'cut'
                        ? transitionProgress >= 50
                          ? 1
                          : 0
                        : 1,
                  clipPath:
                    transition === 'circle'
                      ? `circle(${transitionProgress * 0.8}% at 50% 50%)`
                      : transition === 'fanIn'
                        ? `inset(0 ${Math.max(0, 50 - transitionProgress / 2)}% 0 ${Math.max(0, 50 - transitionProgress / 2)}%)`
                        : undefined,
                }}
              >
                <span className="text-xs text-cyan-100">{isMs ? 'Klip B · Babak Seterusnya' : 'Clip B · Next Scene'}</span>
                <span className="font-heading font-bold text-lg text-white">
                  {isMs ? 'Aksi Taman Permainan' : 'Playground Action'}
                </span>
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between text-[11px] text-indigo-200 font-mono tabular-nums">
              <span>
                {isMs ? 'Peralihan:' : 'Transition:'} {transition}
              </span>
              <span>
                {isMs ? 'Kemajuan:' : 'Progress:'} {transitionProgress}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Audio Levels Mixer, Music Cropper, Title/Credits & Finish Movie */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-indigo-400/30 bg-[#171238]/95 p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-300" />
              <h4 className="font-heading font-bold text-base text-white">
                {isMs ? 'Pemangkas Audio & Tetapan Aras Audio' : 'Audio Cropper & Set Audio Levels'}
              </h4>
              <ReadAloudButton
                id={`ch5-lab-audio-${lang}`}
                text={
                  isMs
                    ? `Pemangkas Audio dan Tetapan Aras Audio. Gunakan pelaras untuk memangkas muzik kepada ${musicTrimSec} saat dan seimbangkan audio video ${100 - audioMix} peratus bersama muzik latar ${audioMix} peratus.`
                    : `Audio Cropper and Set Audio Levels. Use the sliders to trim music to ${musicTrimSec} seconds and balance video audio at ${100 - audioMix} percent with background music at ${audioMix} percent.`
                }
                lang={lang}
                iconOnly
                variant="dark"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                const videoRatio = (100 - audioMix) / 100;
                const musicRatio = audioMix / 100;
                soundFX.playAudioMixDemo(videoRatio, musicRatio);
                onExplore();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-400 text-slate-950 hover:bg-cyan-300"
            >
              <Volume2 className="w-3.5 h-3.5" />
              {isMs ? 'Dengar Pratonton Campuran' : 'Hear Mix Preview'}
            </button>
          </div>

          <div>
            <label htmlFor="music-crop" className="block text-xs font-semibold text-indigo-200 mb-1">
              {isMs ? 'Pemangkasan Muzik Anak Panah Merah Dua Hala:' : 'Red Two-Headed Arrow Music Trim:'}{' '}
              <span className="font-mono tabular-nums text-white">
                0:0{Math.floor(musicTrimSec / 60)}:{String(musicTrimSec % 60).padStart(2, '0')}.00
              </span>
            </label>
            <input
              id="music-crop"
              type="range"
              min={20}
              max={120}
              value={musicTrimSec}
              onChange={(e) => {
                setMusicTrimSec(Number(e.target.value));
                onExplore();
              }}
              className="w-full accent-fuchsia-500"
            />
            <div className="mt-1.5 h-6 rounded-lg bg-slate-900 border border-indigo-500/30 p-1 flex items-center">
              <div
                className="h-full rounded bg-gradient-to-r from-teal-500 to-cyan-400 text-[10px] font-bold text-slate-950 px-2 flex items-center justify-between overflow-hidden"
                style={{ width: `${(musicTrimSec / 120) * 100}%` }}
              >
                <span className="truncate">Symphony No. 9</span>
                <span className="text-rose-800 font-extrabold">↔</span>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs text-indigo-200 mb-1">
              <span>
                {isMs ? 'Audio daripada Video' : 'Audio from Video'} ({100 - audioMix}%)
              </span>
              <span>
                {isMs ? 'Audio/Muzik' : 'Audio/Music'} ({audioMix}%)
              </span>
            </div>
            <input
              aria-label={isMs ? 'Pelaras Tetapan Aras Audio' : 'Set Audio Levels slider'}
              type="range"
              min={0}
              max={100}
              value={audioMix}
              onChange={(e) => {
                setAudioMix(Number(e.target.value));
                onExplore();
              }}
              className="w-full accent-cyan-400"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-400/30 bg-[#171238]/95 p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Type className="w-4 h-4 text-fuchsia-300" />
              <h4 className="font-heading font-bold text-base text-white">
                {isMs ? 'Tajuk, Kredit & Selesaikan Filem' : 'Title, Credits & Finish Movie'}
              </h4>
            </div>
            <ReadAloudButton
              id={`ch5-lab-finish-${lang}`}
              text={
                isMs
                  ? 'Tajuk, Kredit dan Selesaikan Filem. Taip tajuk pembukaan, kredit penutup, dan pilih destinasi simpanan seperti komputer, CD, e-mel, Web, atau kamera DV.'
                  : 'Title, Credits and Finish Movie. Enter an opening title, closing credits, and choose a save destination such as My Computer, Recordable CD, Email, the Web, or DV Camera.'
              }
              lang={lang}
              iconOnly
              variant="dark"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="ch5-title" className="block text-xs font-semibold text-indigo-200 mb-1">
                {isMs ? 'Tajuk Pembukaan' : 'Opening Title'}
              </label>
              <input
                id="ch5-title"
                type="text"
                value={movieTitle}
                onChange={(e) => setMovieTitle(e.target.value)}
                className="w-full rounded-lg border border-indigo-400/30 bg-slate-950 px-3 py-1.5 text-sm text-white"
              />
            </div>
            <div>
              <label htmlFor="ch5-credits" className="block text-xs font-semibold text-indigo-200 mb-1">
                {isMs ? 'Kredit Penutup' : 'Closing Credits'}
              </label>
              <input
                id="ch5-credits"
                type="text"
                value={creditsText}
                onChange={(e) => setCreditsText(e.target.value)}
                className="w-full rounded-lg border border-indigo-400/30 bg-slate-950 px-3 py-1.5 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-indigo-200 mb-1.5">
              {isMs ? '3. Destinasi Finish Movie' : '3. Finish Movie Destination'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'computer', labelEn: 'My Computer', labelMs: 'Komputer Saya' },
                  { id: 'cd', labelEn: 'Recordable CD', labelMs: 'CD Boleh Rakam' },
                  { id: 'email', labelEn: 'E-mail', labelMs: 'E-mel' },
                  { id: 'web', labelEn: 'The Web', labelMs: 'Web' },
                  { id: 'dv', labelEn: 'DV Camera', labelMs: 'Kamera DV' },
                ] as const
              ).map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setExportDest(dest.id);
                    setExportDone(false);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                    exportDest === dest.id
                      ? 'bg-fuchsia-600 text-white border-fuchsia-400'
                      : 'bg-slate-950 text-indigo-200 border-indigo-500/30'
                  }`}
                >
                  {isMs ? dest.labelMs : dest.labelEn}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <p className="text-xs text-indigo-200 truncate">
              {isMs ? 'Pratonton kredit:' : 'Credits preview:'} “{creditsText}”
            </p>
            <button
              type="button"
              onClick={() => {
                soundFX.playSuccess();
                setExportDone(true);
                onExplore();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-gradient-to-r from-fuchsia-600 to-blue-600 text-white hover:brightness-110 shrink-0"
            >
              <Clapperboard className="w-3.5 h-3.5" />
              {isMs ? 'Simpan Filem Selesai' : 'Save Finished Movie'}
            </button>
          </div>

          {exportDone && (
            <div className="rounded-xl border border-emerald-400/40 bg-emerald-950/60 px-3 py-2 text-xs text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                {isMs
                  ? `Berjaya mengeksport “${movieTitle}” dengan ${effects.length} kesan, peralihan ${transition}, dan runut bunyi ${musicTrimSec}s ke ${exportDest.toUpperCase()}!`
                  : `Rendered “${movieTitle}” with ${effects.length} effect(s), ${transition} transition, and ${musicTrimSec}s trimmed soundtrack to ${exportDest.toUpperCase()}!`}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
