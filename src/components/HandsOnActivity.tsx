import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, Puzzle, RotateCcw, Sparkles } from 'lucide-react';
import type { ChapterId, ChapterTheme } from '../types/curriculum';
import type { AppLanguage } from '../utils/i18n';
import { soundFX } from '../utils/soundEffects';
import { ReadAloudButton } from './ReadAloudButton';

interface HandsOnActivityProps {
  lang?: AppLanguage;
  chapter: ChapterTheme;
  completed: boolean;
  onComplete: (chapterId: ChapterId) => void;
}

interface MatchPair {
  id: string;
  prompt: string;
  answer: string;
}

const MATCH_TASKS_EN: Record<Exclude<ChapterId, 'ch4'>, { title: string; instructions: string; pairs: MatchPair[] }> = {
  ch1: {
    title: 'Match Multimedia Terms & Window Tools',
    instructions: 'Click a term on the left, then click its matching definition on the right.',
    pairs: [
      { id: '1', prompt: 'WYSIWYG', answer: 'Screen shows exact document before printing' },
      { id: '2', prompt: 'Pasteboard', answer: 'Gray area outside page margins holding items' },
      { id: '3', prompt: 'WordArt', answer: 'Text bent into decorative shapes and curves' },
      { id: '4', prompt: 'Save As', answer: 'Renames a file while keeping the original intact' },
    ],
  },
  ch2: {
    title: 'Match Graphic Design Tools & Effects',
    instructions: 'Pair each Chapter 2 graphic design feature with what it does.',
    pairs: [
      { id: '1', prompt: 'Landscape', answer: 'Page turned sideways, wider than it is tall' },
      { id: '2', prompt: 'Clipboard', answer: 'Temporary memory storing Ctrl+C copied items' },
      { id: '3', prompt: 'Free Rotate', answer: 'Turns white handles green for 360° tilting' },
      { id: '4', prompt: 'Washout', answer: 'Lightens a photo so overlaid text stays legible' },
    ],
  },
  ch3: {
    title: 'Match Publications & Creative Software',
    instructions: 'Connect each publishing concept or application to its real function.',
    pairs: [
      { id: '1', prompt: 'Color Scheme', answer: 'Updates all fill and text colors across a design' },
      { id: '2', prompt: 'Font Scheme', answer: 'Pairs a matched Major heading and Minor body font' },
      { id: '3', prompt: 'Navigation Bar', answer: 'Grouped set of hyperlinks linking Web pages' },
      { id: '4', prompt: 'Figma', answer: 'Designs interactive Web layouts and shared logos' },
    ],
  },
  ch5: {
    title: 'Match Video Applications & Post-Production Tools',
    instructions: 'Match each software application or tool from Chapter 5 with its exact role.',
    pairs: [
      { id: '1', prompt: 'Splitting', answer: 'Cutting a video clip into two separate clips' },
      { id: '2', prompt: 'Blue Star Icon', answer: 'Shows a Video Effect is active on a clip' },
      { id: '3', prompt: 'CapCut / Premiere Pro', answer: 'Modern editors for cuts, transitions & titles' },
      { id: '4', prompt: 'Credits', answer: 'End-of-movie text naming people who made it' },
    ],
  },
};

const MATCH_TASKS_MS: Record<Exclude<ChapterId, 'ch4'>, { title: string; instructions: string; pairs: MatchPair[] }> = {
  ch1: {
    title: 'Padankan Istilah Multimedia & Alat Tetingkap',
    instructions: 'Klik satu istilah di sebelah kiri, kemudian klik definisi padanannya di sebelah kanan.',
    pairs: [
      { id: '1', prompt: 'WYSIWYG', answer: 'Skrin memaparkan rupa sebenar dokumen sebelum dicetak' },
      { id: '2', prompt: 'Pasteboard', answer: 'Kawasan kelabu di luar jidar halaman untuk meletak bahan' },
      { id: '3', prompt: 'WordArt', answer: 'Teks yang dilengkungkan menjadi bentuk hiasan khas' },
      { id: '4', prompt: 'Save As', answer: 'Menukar nama fail sambil mengekalkan fail asal tanpa berubah' },
    ],
  },
  ch2: {
    title: 'Padankan Alat Reka Bentuk Grafik & Kesan',
    instructions: 'Pasangkan setiap ciri reka bentuk Bab 2 dengan fungsinya.',
    pairs: [
      { id: '1', prompt: 'Landscape', answer: 'Halaman mengiring yang lebih lebar daripada tingginya' },
      { id: '2', prompt: 'Clipboard', answer: 'Memori sementara yang menyimpan item disalin dengan Ctrl+C' },
      { id: '3', prompt: 'Free Rotate', answer: 'Menukar pemegang putih kepada hijau untuk putaran 360°' },
      { id: '4', prompt: 'Washout', answer: 'Mencerahkan foto supaya teks di atasnya mudah dibaca' },
    ],
  },
  ch3: {
    title: 'Padankan Penerbitan & Perisian Kreatif',
    instructions: 'Hubungkan setiap konsep penerbitan atau aplikasi dengan fungsi sebenarnya.',
    pairs: [
      { id: '1', prompt: 'Skema Warna (Color Scheme)', answer: 'Mengemas kini semua warna isian dan teks seluruh rekaan' },
      { id: '2', prompt: 'Skema Fon (Font Scheme)', answer: 'Memadankan pasangan fon tajuk Major dan isi Minor' },
      { id: '3', prompt: 'Bar Navigasi (Navigation Bar)', answer: 'Sekumpulan hiperpautan yang menghubungkan halaman web' },
      { id: '4', prompt: 'Figma', answer: 'Mereka bentuk susun atur web interaktif dan logo bersama' },
    ],
  },
  ch5: {
    title: 'Padankan Aplikasi Video & Alat Pascaproduksi',
    instructions: 'Padankan setiap aplikasi atau alat dari Bab 5 dengan peranannya.',
    pairs: [
      { id: '1', prompt: 'Membelah (Splitting)', answer: 'Memotong satu klip video menjadi dua klip berasingan' },
      { id: '2', prompt: 'Ikon Bintang Biru', answer: 'Menunjukkan Kesan Video sedang aktif pada klip' },
      { id: '3', prompt: 'CapCut / Premiere Pro', answer: 'Penyunting moden untuk potongan, peralihan & tajuk' },
      { id: '4', prompt: 'Kredit (Credits)', answer: 'Teks penghujung filem yang menamakan penciptanya' },
    ],
  },
};

const CH4_TARGET_ORDER_EN = [
  '1. Open Windows Movie Maker and view Movie Tasks',
  '2. Import video clips, pictures, and audio into separate Collections',
  '3. Drag video clips onto the Storyboard in narrative sequence',
  '4. Place still pictures between video clips on the Storyboard',
  '5. Click Rewind Storyboard, then Play Storyboard to preview',
];

const CH4_TARGET_ORDER_MS = [
  '1. Buka Windows Movie Maker dan lihat panel Movie Tasks',
  '2. Import klip video, gambar dan audio ke dalam Collections berasingan',
  '3. Seret klip video ke atas Storyboard mengikut urutan cerita',
  '4. Letakkan gambar pegun di antara klip video pada Storyboard',
  '5. Klik Rewind Storyboard, kemudian Play Storyboard untuk pratonton',
];

export const HandsOnActivity: React.FC<HandsOnActivityProps> = ({
  lang = 'en',
  chapter,
  completed,
  onComplete,
}) => {
  const isMs = lang === 'ms';
  const isSequenceTask = chapter.id === 'ch4';
  const matchTask =
    chapter.id === 'ch4'
      ? null
      : (isMs ? MATCH_TASKS_MS : MATCH_TASKS_EN)[chapter.id];
  const targetOrder = isMs ? CH4_TARGET_ORDER_MS : CH4_TARGET_ORDER_EN;

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongMsg, setWrongMsg] = useState<string | null>(null);

  const shuffledRight: MatchPair[] = matchTask
    ? [matchTask.pairs[2], matchTask.pairs[0], matchTask.pairs[3], matchTask.pairs[1]]
    : [];

  const [stepsOrder, setStepsOrder] = useState<string[]>(() => [
    targetOrder[2],
    targetOrder[0],
    targetOrder[4],
    targetOrder[1],
    targetOrder[3],
  ]);
  const [sequenceFeedback, setSequenceFeedback] = useState<string | null>(null);

  useEffect(() => {
    setStepsOrder([
      targetOrder[2],
      targetOrder[0],
      targetOrder[4],
      targetOrder[1],
      targetOrder[3],
    ]);
    setSequenceFeedback(null);
  }, [lang, chapter.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleMatchRight = (rightPair: MatchPair) => {
    if (!selectedLeft) {
      setWrongMsg(isMs ? 'Pilih istilah di sebelah kiri dahulu!' : 'Select a term on the left first!');
      return;
    }
    if (selectedLeft === rightPair.id) {
      soundFX.playSuccess();
      const next = [...matchedIds, rightPair.id];
      setMatchedIds(next);
      setSelectedLeft(null);
      setWrongMsg(null);
      if (matchTask && next.length === matchTask.pairs.length) {
        onComplete(chapter.id);
      }
    } else {
      soundFX.playError();
      setWrongMsg(
        isMs
          ? 'Belum tepat—semak penerangan dengan teliti dan cuba lagi!'
          : 'Not quite—check the definition carefully and try again!',
      );
    }
  };

  const moveStep = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= stepsOrder.length) return;
    soundFX.playClick();
    const next = [...stepsOrder];
    const tmp = next[index];
    next[index] = next[target];
    next[target] = tmp;
    setStepsOrder(next);
    setSequenceFeedback(null);
  };

  const checkSequence = () => {
    const allMatch = stepsOrder.every((step, idx) => step === targetOrder[idx]);
    if (allMatch) {
      soundFX.playSuccess();
      setSequenceFeedback(
        isMs
          ? 'Susunan tepat! Anda berjaya menyusun aliran kerja penyuntingan video Bab 4.'
          : 'Perfect order! You arranged the exact video editing workflow from Chapter 4.',
      );
      onComplete(chapter.id);
    } else {
      soundFX.playError();
      const correctCount = stepsOrder.filter((s, i) => s === targetOrder[i]).length;
      setSequenceFeedback(
        isMs
          ? `${correctCount} daripada 5 langkah berada di kedudukan betul. Petunjuk: mulakan dengan membuka atur cara dan menyusun Collections!`
          : `${correctCount} of 5 steps are in the right spot. Hint: start by opening the program and organizing Collections!`,
      );
    }
  };

  const resetActivity = () => {
    soundFX.playClick();
    setSelectedLeft(null);
    setMatchedIds([]);
    setWrongMsg(null);
    setSequenceFeedback(null);
    setStepsOrder([
      targetOrder[2],
      targetOrder[0],
      targetOrder[4],
      targetOrder[1],
      targetOrder[3],
    ]);
  };

  const isDark = chapter.isDark;

  return (
    <div
      className={`rounded-2xl border p-5 shadow-sm ${
        isDark ? 'bg-[#171238]/95 border-indigo-400/30 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${chapter.softTintBg} ${chapter.accentText}`}>
            <Puzzle className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-heading font-bold text-lg">
                {isSequenceTask
                  ? isMs
                    ? 'Susun Aliran Kerja Penyuntingan Video'
                    : 'Arrange the Video Editing Workflow'
                  : matchTask?.title}
              </h3>
              {completed && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                  {isMs ? 'Selesai' : 'Completed'}
                </span>
              )}
            </div>
            <p className={`text-xs ${isDark ? 'text-indigo-200' : 'text-slate-500'}`}>
              {isSequenceTask
                ? isMs
                  ? 'Gunakan butang Atas/Bawah untuk menyusun lima langkah penyuntingan Bab 4 dari mula hingga akhir.'
                  : 'Use the Up/Down buttons to arrange the five Chapter 4 editing steps from first to last.'
                : matchTask?.instructions}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ReadAloudButton
            id={`activity-${chapter.id}-${lang}`}
            text={
              isSequenceTask
                ? isMs
                  ? 'Susun Aliran Kerja Penyuntingan Video. Gunakan butang Atas atau Bawah untuk menyusun lima langkah penyuntingan Bab 4 dari mula hingga akhir.'
                  : 'Arrange the Video Editing Workflow. Use the Up or Down buttons to arrange the five Chapter 4 editing steps from first to last.'
                : `${matchTask?.title || ''}. ${matchTask?.instructions || ''}`
            }
            lang={lang}
            variant={isDark ? 'dark' : 'light'}
          />
          <button
            type="button"
            onClick={resetActivity}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              isDark ? 'border-indigo-400/30 text-indigo-100 hover:bg-indigo-900' : 'border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {isMs ? 'Set Semula' : 'Reset'}
          </button>
        </div>
      </div>

      {!isSequenceTask && matchTask && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className={`text-xs font-semibold ${isDark ? 'text-indigo-200' : 'text-slate-600'}`}>
                {isMs ? '1. Pilih Konsep / Alat' : '1. Choose a Concept / Tool'}
              </div>
              {matchTask.pairs.map((pair) => {
                const isMatched = matchedIds.includes(pair.id);
                const isSelected = selectedLeft === pair.id;
                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => {
                      soundFX.playClick();
                      setSelectedLeft(pair.id);
                      setWrongMsg(null);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                      isMatched
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-600 line-through'
                        : isSelected
                          ? `${chapter.accentBg} text-white border-transparent shadow-sm`
                          : isDark
                            ? 'bg-slate-950/60 border-indigo-400/30 text-white hover:bg-indigo-900/60'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-white'
                    }`}
                  >
                    {pair.prompt}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              <div className={`text-xs font-semibold ${isDark ? 'text-indigo-200' : 'text-slate-600'}`}>
                {isMs ? '2. Klik Penerangan Padanan' : '2. Click Matching Explanation'}
              </div>
              {shuffledRight.map((pair) => {
                const isMatched = matchedIds.includes(pair.id);
                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleMatchRight(pair)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition-all ${
                      isMatched
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                        : isDark
                          ? 'bg-slate-950/60 border-indigo-400/30 text-slate-200 hover:border-cyan-400'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400 hover:bg-white'
                    }`}
                  >
                    {pair.answer}
                  </button>
                );
              })}
            </div>
          </div>

          {wrongMsg && (
            <div className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-800">
              {wrongMsg}
            </div>
          )}

          {matchedIds.length === matchTask.pairs.length && (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                {isMs
                  ? `Syabas! Semua ${matchTask.pairs.length} pasangan dipadankan dengan tepat.`
                  : `Great job! All ${matchTask.pairs.length} pairs matched accurately.`}
              </span>
            </div>
          )}
        </div>
      )}

      {isSequenceTask && (
        <div className="space-y-3">
          {stepsOrder.map((step, idx) => (
            <div
              key={step}
              className="flex items-center justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50/70 px-3.5 py-2.5"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-6 h-6 rounded-full bg-sky-700 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                  {idx + 1}
                </span>
                <span className="text-sm font-medium text-slate-800">{step}</span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => moveStep(idx, -1)}
                  disabled={idx === 0}
                  className="p-1.5 rounded-lg bg-white border border-sky-200 text-slate-700 disabled:opacity-35 hover:bg-sky-100"
                  aria-label={isMs ? 'Naikkan langkah' : 'Move step up'}
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveStep(idx, 1)}
                  disabled={idx === stepsOrder.length - 1}
                  className="p-1.5 rounded-lg bg-white border border-sky-200 text-slate-700 disabled:opacity-35 hover:bg-sky-100"
                  aria-label={isMs ? 'Turunkan langkah' : 'Move step down'}
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {sequenceFeedback ? (
              <p className="text-xs font-semibold text-sky-900">{sequenceFeedback}</p>
            ) : (
              <span className="text-xs text-slate-500">
                {isMs
                  ? 'Susun kesemua 5 langkah, kemudian semak jawapan anda.'
                  : 'Order all 5 steps, then verify your sequence.'}
              </span>
            )}
            <button
              type="button"
              onClick={checkSequence}
              className="px-4 py-2 rounded-lg text-xs font-bold bg-sky-600 text-white hover:bg-sky-700"
            >
              {isMs ? 'Semak Susunan Kerja' : 'Check Workflow Order'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

