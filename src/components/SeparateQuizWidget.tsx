import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Camera,
  CheckCircle2,
  Film,
  Flame,
  Gamepad2,
  Headphones,
  MonitorPlay,
  Palette,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { CHAPTER_QUIZZES } from '../data/quizzes';
import { getLocalizedChapter } from '../data/translationsMsLessons';
import { getLocalizedQuizQuestion } from '../data/translationsMsExtras';
import type { ChapterId, StudentProgress } from '../types/curriculum';
import type { AppLanguage } from '../utils/i18n';
import { soundFX } from '../utils/soundEffects';
import { ReadAloudButton } from './ReadAloudButton';

interface SeparateQuizWidgetProps {
  lang?: AppLanguage;
  initialChapterId?: ChapterId | null;
  progress: StudentProgress;
  onSetNickname: (name: string) => void;
  onCompleteQuiz: (chapterId: ChapterId, score: number, total: number) => void;
  onOpenScoreboard: () => void;
  onBungaFeedback: (mood: 'thinking' | 'encouraging' | 'celebrating', text: string) => void;
}

const QUIZ_CARD_ACCENTS: Record<
  ChapterId,
  {
    bg: string;
    btn: string;
    border: string;
    ink: string;
    headerGrad: string;
    glow: string;
    chip: string;
  }
> = {
  ch1: {
    bg: '#F3EEFF',
    btn: 'bg-gradient-to-r from-[#7C3AED] to-[#6366F1] hover:brightness-105',
    border: '#C4B5FD',
    ink: '#4C1D95',
    headerGrad: 'from-[#6D28D9] via-[#7C3AED] to-[#4F46E5]',
    glow: 'shadow-purple-300/45',
    chip: 'bg-purple-100 text-purple-900',
  },
  ch2: {
    bg: '#FFF0E6',
    btn: 'bg-gradient-to-r from-[#EA580C] to-[#DB2777] hover:brightness-105',
    border: '#FDBA74',
    ink: '#7C2D12',
    headerGrad: 'from-[#C2410C] via-[#EA580C] to-[#E11D48]',
    glow: 'shadow-orange-300/45',
    chip: 'bg-orange-100 text-orange-900',
  },
  ch3: {
    bg: '#FFE4EC',
    btn: 'bg-gradient-to-r from-[#DB2777] to-[#9333EA] hover:brightness-105',
    border: '#F9A8D4',
    ink: '#831843',
    headerGrad: 'from-[#9D174D] via-[#DB2777] to-[#9333EA]',
    glow: 'shadow-pink-300/45',
    chip: 'bg-pink-100 text-pink-900',
  },
  ch4: {
    bg: '#E0F7FA',
    btn: 'bg-gradient-to-r from-[#0284C7] to-[#0D9488] hover:brightness-105',
    border: '#7DD3FC',
    ink: '#0C4A6E',
    headerGrad: 'from-[#0E7490] via-[#0284C7] to-[#0D9488]',
    glow: 'shadow-cyan-300/45',
    chip: 'bg-cyan-100 text-cyan-900',
  },
  ch5: {
    bg: '#F5E8FF',
    btn: 'bg-gradient-to-r from-[#9333EA] to-[#EC4899] hover:brightness-105',
    border: '#F0ABFC',
    ink: '#581C87',
    headerGrad: 'from-[#7E22CE] via-[#A855F7] to-[#DB2777]',
    glow: 'shadow-fuchsia-300/45',
    chip: 'bg-fuchsia-100 text-fuchsia-900',
  },
};

const CHAPTER_ICONS: Record<ChapterId, React.ReactNode> = {
  ch1: <MonitorPlay className="w-5 h-5" />,
  ch2: <Palette className="w-5 h-5" />,
  ch3: <Camera className="w-5 h-5" />,
  ch4: <Headphones className="w-5 h-5" />,
  ch5: <Film className="w-5 h-5" />,
};

const SELECT_BURST_EMOJIS = ['✨', '🎬', '🎧', '⭐', '🎨', '💫'];
const CORRECT_BURST_EMOJIS = ['🎉', '⭐', '✨', '🏆', '💫', '🎊', '👏', '🔥'];

interface BurstParticle {
  id: number;
  emoji: string;
  qx: number;
  qy: number;
  delay: number;
}

function makeBurst(kind: 'select' | 'correct'): BurstParticle[] {
  const pool = kind === 'correct' ? CORRECT_BURST_EMOJIS : SELECT_BURST_EMOJIS;
  const count = kind === 'correct' ? 8 : 5;
  return Array.from({ length: count }, (_, i) => {
    const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
    const dist = kind === 'correct' ? 68 + (i % 2) * 28 : 42 + (i % 2) * 18;
    return {
      id: Date.now() + i,
      emoji: pool[i % pool.length],
      qx: Math.round(Math.cos(angle) * dist),
      qy: Math.round(Math.sin(angle) * dist - 14),
      delay: i * 30,
    };
  });
}

export const SeparateQuizWidget: React.FC<SeparateQuizWidgetProps> = ({
  lang = 'en',
  initialChapterId = null,
  progress,
  onSetNickname,
  onCompleteQuiz,
  onOpenScoreboard,
  onBungaFeedback,
}) => {
  const isMs = lang === 'ms';
  const [selectedChapterId, setSelectedChapterId] = useState<ChapterId | null>(initialChapterId);
  const [nameInput, setNameInput] = useState(progress.nickname);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [chosenOption, setChosenOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);
  const [optionBurst, setOptionBurst] = useState<{ idx: number; items: BurstParticle[] } | null>(null);
  const [submitBurst, setSubmitBurst] = useState<BurstParticle[] | null>(null);

  const rawSelectedChapter = CHAPTERS.find((c) => c.id === selectedChapterId) || null;
  const selectedChapter = rawSelectedChapter ? getLocalizedChapter(rawSelectedChapter, lang) : null;
  const questions = selectedChapterId
    ? (CHAPTER_QUIZZES[selectedChapterId] || []).map((q) => getLocalizedQuizQuestion(q, lang))
    : [];
  const activeQ = questions[currentIdx];

  // Live run stats derived strictly from actual user answers
  const { runScore, runStreak } = useMemo(() => {
    let score = 0;
    let streak = 0;
    for (const q of questions) {
      if (answers[q.id] === undefined) continue;
      if (answers[q.id] === q.correctIndex) {
        score += 1;
        streak += 1;
      } else {
        streak = 0;
      }
    }
    return { runScore: score, runStreak: streak };
  }, [answers, questions]);

  // Menu summary derived from saved quiz scores
  const totalSavedChapters = Object.keys(progress.quizScores).length;
  const totalSavedScore = Object.values(progress.quizScores).reduce((sum, item) => sum + item.score, 0);

  const startQuizForChapter = (chapterId: ChapterId) => {
    soundFX.playPop();
    const ch = CHAPTERS.find((c) => c.id === chapterId);
    setSelectedChapterId(chapterId);
    setCurrentIdx(0);
    setChosenOption(null);
    setSubmitted(false);
    setAnswers({});
    setFinished(false);
    setOptionBurst(null);
    setSubmitBurst(null);
    if (ch) {
      onBungaFeedback(
        'encouraging',
        isMs
          ? `Mari mulakan Kuiz Bab ${ch.number}! Pilih satu jawapan dan tekan Hantar Jawapan.`
          : `Let's start the Chapter ${ch.number} Quiz! Choose an option and click Submit Answer.`,
      );
    }
  };

  const handleSaveNameAndContinue = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) return;
    soundFX.playSuccess();
    onSetNickname(cleaned);
  };

  const handleSelectOption = (idx: number) => {
    if (submitted) return;
    soundFX.playClick();
    setChosenOption(idx);
    setOptionBurst({ idx, items: makeBurst('select') });
  };

  const handleSubmitAnswer = () => {
    if (chosenOption === null || submitted || !activeQ) return;
    setSubmitted(true);
    setAnswers((prev) => ({ ...prev, [activeQ.id]: chosenOption }));

    if (chosenOption === activeQ.correctIndex) {
      soundFX.playSuccess();
      setSubmitBurst(makeBurst('correct'));
      onBungaFeedback(
        'celebrating',
        isMs
          ? `Bagus! Jawapan itu tepat — dirujuk daripada ${activeQ.sourceLabel}.`
          : `Awesome! That answer is correct—sourced from ${activeQ.sourceLabel}.`,
      );
    } else {
      soundFX.playError();
      setSubmitBurst(null);
      onBungaFeedback(
        'encouraging',
        isMs
          ? 'Cubaan yang baik! Semak penerangan di bawah dan teruskan ke soalan seterusnya.'
          : 'Nice try! Check the explanation below and continue to the next question.',
      );
    }
  };

  const handleNextQuestion = () => {
    if (!selectedChapter) return;
    setOptionBurst(null);
    setSubmitBurst(null);
    if (currentIdx + 1 < questions.length) {
      soundFX.playClick();
      setCurrentIdx((i) => i + 1);
      setChosenOption(null);
      setSubmitted(false);
      onBungaFeedback(
        'thinking',
        isMs
          ? `Soalan ${currentIdx + 2} daripada ${questions.length} — teruskan usaha anda!`
          : `Question ${currentIdx + 2} of ${questions.length}—you are doing great!`,
      );
    } else {
      const score = questions.reduce((acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0), 0);
      setFinished(true);
      onCompleteQuiz(selectedChapter.id, score, questions.length);
      soundFX.playQuizCelebration();
      if (score >= 4) {
        onBungaFeedback(
          'celebrating',
          isMs
            ? `Syabas, ${progress.nickname || 'Pelajar'}! Anda mendapat ${score}/5 untuk Bab ${selectedChapter.number}!`
            : `Bravo, ${progress.nickname || 'Creator'}! You scored ${score}/5 on Chapter ${selectedChapter.number}!`,
        );
      } else {
        onBungaFeedback(
          'encouraging',
          isMs
            ? `Anda mendapat ${score}/5 untuk Bab ${selectedChapter.number}. Cuba lagi bila-bila masa untuk capai 5/5!`
            : `You scored ${score}/5 on Chapter ${selectedChapter.number}. Retry anytime to aim for 5/5!`,
        );
      }
    }
  };

  // Menu View: Exciting Multimedia Game-Style Chapter Arena
  if (!selectedChapter) {
    return (
      <div className="space-y-6 animate-quiz-card-enter">
        <div className="rounded-3xl bg-white/95 backdrop-blur-md border border-purple-200/80 overflow-hidden shadow-xl">
          {/* Radiant Game Challenge Banner */}
          <div className="bg-gradient-to-r from-[#5B21B6] via-[#9D174D] to-[#0E7490] text-white px-6 py-7 sm:px-8 sm:py-8 relative overflow-hidden">
            <div
              className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.22) 0%, transparent 70%)' }}
              aria-hidden="true"
            />
            <div className="relative flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-white/90">
                  <span className="inline-flex items-center gap-1.5">
                    <Gamepad2 className="w-4 h-4 text-amber-300" />
                    {isMs
                      ? 'Hab Kuiz Berasingan · 5 Soalan Setiap Bab (25 Keseluruhan)'
                      : 'Separate Quiz Hub · 5 Questions Per Chapter (25 Total)'}
                  </span>
                  <ReadAloudButton
                    id={`quiz-menu-${lang}`}
                    text={
                      isMs
                        ? 'Kuiz Penguasaan Multimedia. Pilih mana-mana bab di bawah untuk memulakan kuiz 5 soalannya. Skor disimpan terus di Papan Skor anda.'
                        : 'Multimedia Mastery Quizzes. Select any chapter below to start its 5-question quiz. Scores save locally to your Scoreboard.'
                    }
                    lang={lang}
                    variant="hero"
                  />
                </div>
                <h1 className="font-heading font-extrabold text-2xl sm:text-4xl tracking-tight">
                  {isMs ? 'Kuiz Penguasaan Multimedia' : 'Multimedia Mastery Quizzes'}
                </h1>
                <p className="text-sm text-white/90">
                  {isMs
                    ? 'Pilih mana-mana bab di bawah untuk memulakan kuiz 5 soalannya. Skor disimpan terus di Papan Skor anda.'
                    : 'Select any chapter below to start its 5-question quiz. Scores save locally to your Scoreboard.'}
                </p>
              </div>

              {/* Compact Player Progress + Nickname Card */}
              <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl p-4 min-w-[240px] space-y-2.5">
                <div className="flex items-center justify-between gap-3 text-xs font-bold text-white/95">
                  <span className="inline-flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-amber-300" />
                    {isMs ? 'Kemajuan Arena' : 'Challenge Progress'}
                  </span>
                  <span className="font-mono tabular-nums text-amber-200">
                    {totalSavedChapters}/5 · {totalSavedScore}/25
                  </span>
                </div>
                {!progress.nickname.trim() ? (
                  <form onSubmit={handleSaveNameAndContinue} className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-white/80 shrink-0" />
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder={isMs ? 'Masukkan nama pemain' : 'Enter player nickname'}
                      maxLength={24}
                      required
                      className="flex-1 min-w-0 rounded-xl border border-white/30 bg-white/90 px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-500"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-300 text-slate-950 hover:bg-amber-200 whitespace-nowrap"
                    >
                      {isMs ? 'Simpan Nama' : 'Save Name'}
                    </button>
                  </form>
                ) : (
                  <div className="text-xs font-semibold text-white/95 truncate">
                    {isMs ? 'Pemain: ' : 'Player: '}
                    <strong className="text-amber-200">{progress.nickname}</strong>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 5 Interactive Challenge Stage Cards */}
          <div className="p-5 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CHAPTERS.map((rawCh) => {
              const ch = getLocalizedChapter(rawCh, lang);
              const saved = progress.quizScores[ch.id];
              const accent = QUIZ_CARD_ACCENTS[ch.id];
              const savedPct = saved ? Math.round((saved.score / saved.total) * 100) : 0;
              return (
                <div
                  key={ch.id}
                  style={{ backgroundColor: accent.bg, borderColor: accent.border, color: accent.ink }}
                  className={`group rounded-3xl border-2 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl ${accent.glow}`}
                >
                  <div>
                    <div
                      className={`bg-gradient-to-r ${accent.headerGrad} text-white px-5 py-3.5 flex items-center justify-between gap-2`}
                    >
                      <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-wide">
                        <span className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                          {CHAPTER_ICONS[ch.id]}
                        </span>
                        {isMs ? `BAB ${ch.number}` : `CHAPTER ${ch.number}`}
                      </span>
                      <span className="flex items-center gap-0.5" aria-label={saved ? `${saved.score} / 5 stars` : '0 / 5 stars'}>
                        {[1, 2, 3, 4, 5].map((starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-3.5 h-3.5 ${
                              saved && starIdx <= saved.score
                                ? 'fill-amber-300 text-amber-300'
                                : 'text-white/35'
                            }`}
                          />
                        ))}
                      </span>
                    </div>

                    <div className="p-5 space-y-2">
                      <h2 className="font-heading font-extrabold text-lg leading-snug">{ch.title}</h2>
                      <p className="text-xs opacity-85 leading-relaxed">{ch.tagline}</p>

                      <div className="pt-2 space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-bold font-mono tabular-nums">
                          <span>
                            {saved
                              ? `${isMs ? 'Terbaik' : 'Best'}: ${saved.score}/5`
                              : isMs
                                ? '5 Soalan'
                                : '5 Questions'}
                          </span>
                          <span>{saved ? `${savedPct}%` : '—'}</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/75 overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${accent.headerGrad} transition-all duration-500`}
                            style={{ width: `${saved ? savedPct : 0}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => startQuizForChapter(ch.id)}
                      className={`w-full py-3 px-4 rounded-2xl text-xs sm:text-sm font-extrabold text-white shadow-md transition-transform group-hover:scale-[1.02] active:scale-[0.98] inline-flex items-center justify-center gap-2 ${accent.btn}`}
                    >
                      <Sparkles className="w-4 h-4" />
                      {saved
                        ? isMs
                          ? `Ulang Kuiz Bab ${ch.number}`
                          : `Retry Chapter ${ch.number} Quiz`
                        : isMs
                          ? `Mula Kuiz Bab ${ch.number}`
                          : `Start Chapter ${ch.number} Quiz`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const accent = QUIZ_CARD_ACCENTS[selectedChapter.id];

  // Final Colourful Multimedia Results Card
  if (finished) {
    const finalScore = questions.reduce((acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0), 0);
    const incorrectCount = questions.length - finalScore;
    const pct = Math.round((finalScore / questions.length) * 100);
    const ringRadius = 54;
    const ringCircumference = 2 * Math.PI * ringRadius;
    const ringOffset = ringCircumference * (1 - pct / 100);

    return (
      <div
        className="rounded-3xl border-2 shadow-2xl relative overflow-hidden bg-white/95 backdrop-blur-md text-slate-900 animate-quiz-card-enter"
        style={{ borderColor: accent.border }}
      >
        {/* Top Radiant Banner */}
        <div className={`bg-gradient-to-r ${accent.headerGrad} text-white px-6 py-7 sm:px-9 text-center relative overflow-hidden`}>
          {finalScore >= 4 && (
            <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-around" aria-hidden="true">
              {['bg-amber-300', 'bg-cyan-300', 'bg-pink-300', 'bg-white', 'bg-emerald-300', 'bg-yellow-200', 'bg-fuchsia-300'].map((c, idx) => (
                <span
                  key={idx}
                  className={`w-3 h-3 rounded-sm ${c} animate-confetti`}
                  style={{ animationDelay: `${idx * 100}ms` }}
                />
              ))}
            </div>
          )}

          <div className="text-xs font-extrabold uppercase tracking-wider text-white/90">
            {isMs ? 'BAB' : 'CHAPTER'} {selectedChapter.number} · {selectedChapter.title}
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl mt-1.5">
            {isMs
              ? `SKOR: ${finalScore}/${questions.length} · PERATUS: ${pct}%`
              : `SCORE: ${finalScore}/${questions.length} · PERCENTAGE: ${pct}%`}
          </h2>

          {/* Star Mastery Row */}
          <div className="mt-3 flex items-center justify-center gap-1.5">
            {Array.from({ length: questions.length }, (_, idx) => (
              <Star
                key={idx}
                className={`w-7 h-7 transition-transform duration-300 ${
                  idx < finalScore
                    ? 'fill-amber-300 text-amber-300 scale-110 drop-shadow-[0_2px_6px_rgba(251,191,36,0.65)]'
                    : 'text-white/30'
                }`}
              />
            ))}
          </div>

          <p className="text-sm text-white/90 mt-2">
            {isMs ? 'Pemain: ' : 'Player: '}
            <strong className="text-amber-200">{progress.nickname || (isMs ? 'Pelajar Tetamu' : 'Guest Learner')}</strong>
          </p>
        </div>

        <div className="p-6 sm:p-9 max-w-2xl mx-auto space-y-6 text-center">
          {/* Animated Circular Score Ring */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
              <svg className="w-32 h-32 -rotate-90" viewBox="0 0 128 128" aria-hidden="true">
                <circle cx="64" cy="64" r={ringRadius} fill="none" stroke="#E2E8F0" strokeWidth="11" />
                <circle
                  cx="64"
                  cy="64"
                  r={ringRadius}
                  fill="none"
                  stroke={finalScore >= 4 ? '#10B981' : finalScore >= 2 ? '#7C3AED' : '#F43F5E'}
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-heading font-extrabold text-3xl tabular-nums leading-none">{pct}%</span>
                <span className="text-[11px] font-bold text-slate-500 mt-0.5 tabular-nums">
                  {finalScore}/{questions.length}
                </span>
              </div>
            </div>

            <div className="space-y-3 text-center sm:text-left">
              <div className="inline-flex items-center gap-2 font-heading font-extrabold text-lg text-slate-900">
                <Award className="w-6 h-6 text-amber-500" />
                {finalScore === 5
                  ? isMs
                    ? 'Cemerlang! Penguasaan Sempurna!'
                    : 'Perfect Score! Multimedia Master!'
                  : finalScore >= 4
                    ? isMs
                      ? 'Hebat! Hampir Sempurna!'
                      : 'Awesome Job! So Close to Perfect!'
                    : finalScore >= 2
                      ? isMs
                        ? 'Usaha Yang Baik! Cuba Lagi!'
                        : 'Nice Progress! Keep Practicing!'
                      : isMs
                        ? 'Teruskan Semangat! Ulang Semula!'
                        : 'Great Start! Give It Another Try!'}
              </div>
              <div className="flex justify-center sm:justify-start">
                <ReadAloudButton
                  id={`quiz-result-${selectedChapter.id}-${lang}`}
                  text={
                    isMs
                      ? `Keputusan Kuiz Bab ${selectedChapter.number}, ${selectedChapter.title}. Skor anda ialah ${finalScore} daripada ${questions.length}, iaitu ${pct} peratus. ${finalScore} betul dan ${incorrectCount} salah.`
                      : `Chapter ${selectedChapter.number} quiz results for ${selectedChapter.title}. Your score is ${finalScore} out of ${questions.length}, which is ${pct} percent. ${finalScore} correct and ${incorrectCount} incorrect.`
                  }
                  lang={lang}
                  size="sm"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div
              className="rounded-2xl p-4 border-2 shadow-xs"
              style={{ backgroundColor: accent.bg, borderColor: accent.border, color: accent.ink }}
            >
              <div className="text-xs font-bold opacity-80">{isMs ? 'Skor' : 'Score'}</div>
              <div className="font-heading font-extrabold text-2xl tabular-nums mt-0.5">{finalScore}/{questions.length}</div>
            </div>
            <div className="rounded-2xl p-4 border-2 border-purple-200 bg-purple-50 text-purple-950 shadow-xs">
              <div className="text-xs font-bold opacity-80">{isMs ? 'Peratus' : 'Percentage'}</div>
              <div className="font-heading font-extrabold text-2xl tabular-nums mt-0.5">{pct}%</div>
            </div>
            <div className="rounded-2xl p-4 border-2 border-emerald-200 bg-emerald-50 text-emerald-900 shadow-xs">
              <div className="text-xs font-bold opacity-80">{isMs ? 'Betul' : 'Correct'}</div>
              <div className="font-heading font-extrabold text-2xl tabular-nums mt-0.5">{finalScore}</div>
            </div>
            <div className="rounded-2xl p-4 border-2 border-rose-200 bg-rose-50 text-rose-900 shadow-xs">
              <div className="text-xs font-bold opacity-80">{isMs ? 'Salah' : 'Incorrect'}</div>
              <div className="font-heading font-extrabold text-2xl tabular-nums mt-0.5">{incorrectCount}</div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => startQuizForChapter(selectedChapter.id)}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-extrabold text-white shadow-md hover:-translate-y-0.5 active:scale-[0.98] ${accent.btn}`}
            >
              <RotateCcw className="w-4 h-4" />
              {isMs ? 'Cuba Lagi' : 'Retry Quiz'}
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setSelectedChapterId(null);
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold border-2 border-slate-300 bg-white hover:bg-slate-50 text-slate-800 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <ArrowLeft className="w-4 h-4" />
              {isMs ? 'Kembali ke Menu Kuiz' : 'Return to Quiz Menu'}
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playPop();
                onOpenScoreboard();
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-extrabold bg-slate-900 hover:bg-slate-800 text-white shadow-md hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <Trophy className="w-4 h-4 text-amber-300" />
              {isMs ? 'Lihat Papan Skor' : 'View Scoreboard'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Active Single-Question Multimedia Game Arena
  const isCurrentCorrect = submitted && chosenOption === activeQ.correctIndex;
  const isCurrentWrong = submitted && chosenOption !== null && chosenOption !== activeQ.correctIndex;

  return (
    <div
      key={activeQ.id}
      className="rounded-3xl bg-white/95 backdrop-blur-md border-2 overflow-hidden shadow-xl text-slate-900 animate-quiz-card-enter relative"
      style={{ borderColor: accent.border }}
    >
      {/* Colourful Game HUD Header */}
      <div className={`bg-gradient-to-r ${accent.headerGrad} text-white px-5 py-5 sm:px-8 sm:py-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setSelectedChapterId(null);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-xl border border-white/25 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {isMs ? 'Semua Kuiz Bab' : 'All Chapter Quizzes'}
          </button>

          <div className="flex items-center gap-2.5 text-xs font-extrabold tabular-nums">
            {runStreak >= 2 && (
              <span className="inline-flex items-center gap-1 bg-amber-300 text-slate-950 px-2.5 py-1 rounded-xl shadow-xs">
                <Flame className="w-3.5 h-3.5" />
                {runStreak}x
              </span>
            )}
            <span className="inline-flex items-center gap-1 bg-white/20 px-3 py-1 rounded-xl border border-white/25">
              <Trophy className="w-3.5 h-3.5 text-amber-300" />
              {runScore}/{questions.length}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="text-xs font-bold text-white/90">
              {isMs
                ? `BAB ${selectedChapter.number} · Soalan ${currentIdx + 1} daripada ${questions.length} · ${activeQ.sourceLabel}`
                : `CHAPTER ${selectedChapter.number} · Question ${currentIdx + 1} of ${questions.length} · ${activeQ.sourceLabel}`}
            </div>
            <h2 className="font-heading font-extrabold text-xl sm:text-2xl lg:text-[1.65rem] mt-1.5 leading-snug">
              {activeQ.question}
            </h2>
          </div>

          <ReadAloudButton
            id={`quiz-q-${activeQ.id}-${lang}`}
            text={`${isMs ? 'Soalan' : 'Question'} ${currentIdx + 1}. ${activeQ.question} ${activeQ.options
              .map((opt, idx) => `${String.fromCharCode(65 + idx)}: ${opt}`)
              .join('. ')}`}
            lang={lang}
            variant="hero"
            size="sm"
            label={isMs ? 'Dengar Soalan' : 'Listen Question'}
          />
        </div>

        {/* Segmented Progress Track */}
        <div className="flex gap-2 mt-5">
          {questions.map((q, idx) => {
            const ans = answers[q.id];
            const barClass =
              ans !== undefined
                ? ans === q.correctIndex
                  ? 'bg-emerald-300'
                  : 'bg-rose-300'
                : idx === currentIdx
                  ? 'bg-white shadow-[0_0_10px_rgba(255,255,255,0.75)]'
                  : 'bg-white/25';
            return <div key={q.id} className={`h-2.5 flex-1 rounded-full transition-all duration-300 ${barClass}`} />;
          })}
        </div>
      </div>

      {/* Options Arena */}
      <div className="p-5 sm:p-8 space-y-5 relative">
        {submitBurst && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden z-20" aria-hidden="true">
            {submitBurst.map((item) => (
              <span
                key={item.id}
                className="quiz-burst-item text-2xl sm:text-3xl"
                style={
                  {
                    '--qx': `${item.qx * 1.4}px`,
                    '--qy': `${item.qy * 1.2}px`,
                    animationDelay: `${item.delay}ms`,
                  } as React.CSSProperties
                }
              >
                {item.emoji}
              </span>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 gap-3">
          {activeQ.options.map((opt, idx) => {
            const isSelected = chosenOption === idx;
            const isCorrect = idx === activeQ.correctIndex;
            const keyLetter = String.fromCharCode(65 + idx);

            let btnStyle =
              'bg-slate-50/90 border-slate-200 text-slate-800 hover:bg-white hover:border-purple-400 hover:-translate-y-0.5 hover:shadow-md';
            let keycapStyle = 'bg-white text-slate-700 border border-slate-200 shadow-2xs';
            let animClass = '';

            if (!submitted && isSelected) {
              btnStyle =
                'bg-gradient-to-r from-purple-50 to-pink-50 border-purple-600 text-purple-950 font-semibold ring-2 ring-purple-200 shadow-md';
              keycapStyle = 'bg-purple-700 text-white border-transparent shadow-xs';
              animClass = 'animate-quiz-option-pop';
            } else if (submitted) {
              if (isCorrect) {
                btnStyle =
                  'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold ring-2 ring-emerald-200 shadow-sm';
                keycapStyle = 'bg-emerald-600 text-white border-transparent';
                if (chosenOption === idx) animClass = 'animate-quiz-option-pop';
              } else if (isSelected) {
                btnStyle = 'bg-rose-50 border-rose-500 text-rose-950 ring-2 ring-rose-200';
                keycapStyle = 'bg-rose-600 text-white border-transparent';
                animClass = 'animate-quiz-wrong-shake';
              } else {
                btnStyle = 'bg-slate-50/60 border-slate-200 text-slate-400';
                keycapStyle = 'bg-slate-100 text-slate-400 border border-slate-200';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={submitted}
                onClick={() => handleSelectOption(idx)}
                className={`relative w-full text-left px-4 py-4 rounded-2xl border-2 text-sm sm:text-[15px] transition-all flex items-center justify-between gap-3 ${btnStyle} ${animClass}`}
              >
                {optionBurst?.idx === idx && !submitted && (
                  <span className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
                    {optionBurst.items.map((p) => (
                      <span
                        key={p.id}
                        className="quiz-burst-item text-base"
                        style={
                          {
                            '--qx': `${p.qx}px`,
                            '--qy': `${p.qy}px`,
                            animationDelay: `${p.delay}ms`,
                          } as React.CSSProperties
                        }
                      >
                        {p.emoji}
                      </span>
                    ))}
                  </span>
                )}
                <span className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-9 h-9 rounded-xl font-mono text-sm font-extrabold flex items-center justify-center shrink-0 transition-colors ${keycapStyle}`}
                  >
                    {keyLetter}
                  </span>
                  <span className="leading-snug">{opt}</span>
                </span>
                {submitted && isCorrect && (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                )}
                {submitted && isSelected && !isCorrect && (
                  <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Submit Answer OR Animated Feedback + Next Question */}
        {!submitted ? (
          <div className="flex justify-end pt-1">
            <button
              type="button"
              disabled={chosenOption === null}
              onClick={handleSubmitAnswer}
              className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-extrabold text-white shadow-lg transition-all hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-40 disabled:hover:translate-y-0 ${accent.btn}`}
            >
              <Sparkles className="w-4 h-4" />
              {isMs ? 'Hantar Jawapan' : 'Submit Answer'}
            </button>
          </div>
        ) : (
          <div
            className={`rounded-2xl border-2 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-quiz-card-enter ${
              isCurrentCorrect
                ? 'border-emerald-300 bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-950'
                : isCurrentWrong
                  ? 'border-amber-300 bg-gradient-to-r from-amber-50 to-orange-50 text-amber-950'
                  : 'border-slate-200 bg-slate-50 text-slate-900'
            }`}
          >
            <div className="text-xs sm:text-sm leading-relaxed flex-1">
              <div className="font-heading font-extrabold flex flex-wrap items-center gap-2 mb-1">
                <span className="inline-flex items-center gap-1.5 text-sm sm:text-base">
                  <Sparkles className="w-4 h-4" />
                  {isCurrentCorrect
                    ? isMs
                      ? 'Jawapan Betul!'
                      : 'Correct Answer!'
                    : isMs
                      ? 'Semak & Pelajari:'
                      : 'Review & Learn:'}
                </span>
                <ReadAloudButton
                  id={`quiz-exp-${activeQ.id}-${lang}`}
                  text={`${
                    isCurrentCorrect
                      ? isMs
                        ? 'Jawapan Betul!'
                        : 'Correct Answer!'
                      : isMs
                        ? 'Semak dan Pelajari.'
                        : 'Review and Learn.'
                  } ${activeQ.explanation}`}
                  lang={lang}
                  variant="subtle"
                />
              </div>
              <p>{activeQ.explanation}</p>
            </div>
            <button
              type="button"
              onClick={handleNextQuestion}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-xs sm:text-sm font-extrabold text-white shrink-0 shadow-md hover:-translate-y-0.5 active:scale-[0.98] ${accent.btn}`}
            >
              {currentIdx + 1 < questions.length
                ? isMs
                  ? 'Soalan Seterusnya'
                  : 'Next Question'
                : isMs
                  ? 'Lihat Keputusan Akhir'
                  : 'View Final Results'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
