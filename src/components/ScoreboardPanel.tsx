import React, { useState } from 'react';
import { Award, Compass, Edit3, Layers, Medal, Sparkles, Star, Trophy } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { getLocalizedChapter } from '../data/translationsMsLessons';
import type { ChapterId, ChapterTheme, LeaderboardEntry, StudentProgress } from '../types/curriculum';
import type { AppLanguage } from '../utils/i18n';
import { ACHIEVEMENTS, computeProgressStats, getLocalizedAchievement } from '../utils/storage';
import { soundFX } from '../utils/soundEffects';
import { ReadAloudButton } from './ReadAloudButton';

interface ScoreboardPanelProps {
  lang?: AppLanguage;
  chapter: ChapterTheme;
  progress: StudentProgress;
  leaderboard: LeaderboardEntry[];
  onUpdateNickname: (name: string) => void;
  onTakeQuizForChapter: (chapterId: ChapterTheme['id']) => void;
}

const CHAPTER_BAR_GRADIENTS: Record<ChapterId, string> = {
  ch1: 'from-[#6D28D9] to-[#4F46E5]',
  ch2: 'from-[#EA580C] to-[#DB2777]',
  ch3: 'from-[#9D174D] to-[#9333EA]',
  ch4: 'from-[#0284C7] to-[#0D9488]',
  ch5: 'from-[#7E22CE] to-[#EC4899]',
};

const BadgeIcon: React.FC<{ name: string; unlocked: boolean }> = ({ name, unlocked }) => {
  const cls = `w-5 h-5 ${unlocked ? 'text-amber-500' : 'text-slate-400'}`;
  if (name === 'trophy') return <Trophy className={cls} />;
  if (name === 'star') return <Star className={cls} />;
  if (name === 'compass') return <Compass className={cls} />;
  if (name === 'sparkles') return <Sparkles className={cls} />;
  if (name === 'layers') return <Layers className={cls} />;
  return <Award className={cls} />;
};

const RankBadge: React.FC<{ rank: number }> = ({ rank }) => {
  if (rank === 1) {
    return (
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-amber-300 to-yellow-500 text-amber-950 font-extrabold text-xs shadow-xs">
        <Medal className="w-4 h-4" />
      </span>
    );
  }
  if (rank === 2) {
    return (
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-slate-200 to-slate-400 text-slate-900 font-extrabold text-xs shadow-xs">
        2
      </span>
    );
  }
  if (rank === 3) {
    return (
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-orange-200 to-amber-500 text-amber-950 font-extrabold text-xs shadow-xs">
        3
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-100 text-slate-700 font-mono font-bold text-xs tabular-nums">
      {rank}
    </span>
  );
};

export const ScoreboardPanel: React.FC<ScoreboardPanelProps> = ({
  lang = 'en',
  chapter,
  progress,
  leaderboard,
  onUpdateNickname,
  onTakeQuizForChapter,
}) => {
  const isMs = lang === 'ms';
  const stats = computeProgressStats(progress);
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(progress.nickname);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftName.trim()) return;
    soundFX.playSuccess();
    onUpdateNickname(draftName.trim());
    setEditingName(false);
  };

  return (
    <div className="space-y-6 animate-quiz-card-enter">
      {/* Top Radiant Scoreboard Summary */}
      <div className="rounded-3xl border-2 border-purple-200/80 bg-white/95 backdrop-blur-md shadow-xl overflow-hidden text-slate-900">
        <div className="bg-gradient-to-r from-[#5B21B6] via-[#9D174D] to-[#0E7490] text-white px-5 py-6 sm:px-8 sm:py-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0 shadow-sm">
                <Trophy className="w-8 h-8 text-amber-300" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold text-white/90">
                  {isMs
                    ? 'Papan Skor Berasingan · Disimpan pada Peranti Ini'
                    : 'Separate Scoreboard · Saved on This Device'}
                </span>
                <div className="flex items-center gap-2.5 mt-1">
                  {editingName ? (
                    <form onSubmit={handleSaveName} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={draftName}
                        onChange={(e) => setDraftName(e.target.value)}
                        placeholder={isMs ? 'Masukkan nama samaran' : 'Enter nickname'}
                        maxLength={24}
                        className="rounded-xl border border-white/40 bg-white px-3 py-1.5 text-sm text-slate-900"
                      />
                      <button
                        type="submit"
                        className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-950 bg-amber-300 hover:bg-amber-200"
                      >
                        {isMs ? 'Simpan' : 'Save'}
                      </button>
                    </form>
                  ) : (
                    <>
                      <h2 className="font-heading font-extrabold text-2xl sm:text-3xl truncate">
                        {progress.nickname || (isMs ? 'Pelajar Tetamu' : 'Guest Learner')}
                      </h2>
                      <button
                        type="button"
                        onClick={() => {
                          setDraftName(progress.nickname);
                          setEditingName(true);
                        }}
                        className="p-1.5 rounded-xl border border-white/30 bg-white/15 hover:bg-white/25 text-white shrink-0"
                        aria-label={isMs ? 'Sunting nama pemain' : 'Edit player nickname'}
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="min-w-[230px] bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs font-bold">
                <span>{isMs ? 'Kemajuan Pembelajaran Keseluruhan' : 'Overall Learning Progress'}</span>
                <span className="inline-flex items-center gap-2">
                  <span className="font-mono tabular-nums text-amber-200">{stats.textbookCompletionPct}%</span>
                  <ReadAloudButton
                    id={`scoreboard-summary-${lang}`}
                    text={
                      isMs
                        ? `Papan Skor untuk ${progress.nickname || 'Pelajar Tetamu'}. Kemajuan pembelajaran keseluruhan ${stats.textbookCompletionPct} peratus. Jumlah betul ${stats.totalCorrect} daripada ${stats.totalAnswered} soalan. Skor keseluruhan ${stats.overallPercentage} peratus. Kuiz selesai ${stats.completedChapters} daripada 5. Kad imbas dilihat ${progress.flippedCards.length} daripada 20.`
                        : `Scoreboard for ${progress.nickname || 'Guest Learner'}. Overall learning progress is ${stats.textbookCompletionPct} percent. Total correct ${stats.totalCorrect} out of ${stats.totalAnswered} questions. Overall score ${stats.overallPercentage} percent. Quizzes done ${stats.completedChapters} of 5. Flip cards seen ${progress.flippedCards.length} of 20.`
                    }
                    lang={lang}
                    iconOnly
                    variant="hero"
                  />
                </span>
              </div>
              <div className="h-3 rounded-full overflow-hidden bg-white/25">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-300 via-pink-300 to-cyan-300 transition-all duration-500"
                  style={{ width: `${stats.textbookCompletionPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          {/* Colourful Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              {
                label: isMs ? 'Jumlah Betul' : 'Total Correct',
                value: `${stats.totalCorrect}`,
                tone: 'bg-emerald-50 border-emerald-200 text-emerald-950',
              },
              {
                label: isMs ? 'Soalan Dijawab' : 'Questions Answered',
                value: `${stats.totalAnswered}`,
                tone: 'bg-sky-50 border-sky-200 text-sky-950',
              },
              {
                label: isMs ? 'Skor Keseluruhan' : 'Overall Score',
                value: `${stats.overallPercentage}%`,
                tone: 'bg-purple-50 border-purple-200 text-purple-950',
              },
              {
                label: isMs ? 'Kuiz Selesai' : 'Quizzes Done',
                value: `${stats.completedChapters}/5`,
                tone: 'bg-pink-50 border-pink-200 text-pink-950',
              },
              {
                label: isMs ? 'Kad Imbas Dilihat' : 'Flip Cards Seen',
                value: `${progress.flippedCards.length}/20`,
                tone: 'bg-amber-50 border-amber-200 text-amber-950',
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className={`rounded-2xl border-2 p-3.5 transition-transform hover:-translate-y-0.5 ${stat.tone}`}
              >
                <div className="text-[11px] font-bold opacity-80">{stat.label}</div>
                <div className="font-heading font-extrabold text-2xl mt-0.5 tabular-nums">{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Per-Chapter Mastery Cards */}
          <div>
            <h3 className="font-heading font-extrabold text-lg mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              {isMs ? 'Skor Kuiz Mengikut Bab' : 'Chapter Quiz Scores'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {CHAPTERS.map((rawCh) => {
                const ch = getLocalizedChapter(rawCh, lang);
                const q = progress.quizScores[ch.id];
                const pct = q ? Math.round((q.score / q.total) * 100) : 0;
                const barGrad = CHAPTER_BAR_GRADIENTS[ch.id] || chapter.badgeGradient;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      onTakeQuizForChapter(ch.id);
                    }}
                    className="group text-left rounded-2xl border-2 border-slate-200 bg-slate-50/90 hover:bg-white hover:border-purple-300 p-3.5 transition-all hover:-translate-y-1 hover:shadow-md flex flex-col justify-between gap-2.5"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                        <span>{isMs ? `Bab ${ch.number}` : `Chapter ${ch.number}`}</span>
                        {q && (
                          <span className="inline-flex items-center gap-0.5 text-amber-500">
                            <Star className="w-3.5 h-3.5 fill-amber-400" />
                            <span className="font-mono tabular-nums text-[11px]">{q.score}</span>
                          </span>
                        )}
                      </div>
                      <div className="font-heading font-extrabold text-sm truncate mt-0.5 text-slate-900">
                        {ch.title}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="font-mono text-xs font-extrabold tabular-nums text-purple-800">
                        {q
                          ? `${q.score}/${q.total} (${pct}%)`
                          : isMs
                            ? 'Jawab Kuiz →'
                            : 'Take Quiz →'}
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${barGrad} transition-all duration-500`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Achievement Badges + Local Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-3xl border-2 border-purple-200/70 bg-white/95 backdrop-blur-md p-5 sm:p-6 shadow-lg text-slate-900">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-heading font-extrabold text-lg flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              {isMs ? 'Lencana Pencapaian' : 'Achievement Badges'}
            </h3>
            <ReadAloudButton
              id={`scoreboard-badges-${lang}`}
              text={
                isMs
                  ? `Lencana Pencapaian. Dibuka ${progress.unlockedAchievements.length} daripada ${ACHIEVEMENTS.length} lencana melalui kuiz, kad imbas, demonstrasi, dan aktiviti.`
                  : `Achievement Badges. Unlocked ${progress.unlockedAchievements.length} of ${ACHIEVEMENTS.length} badges through quizzes, flip cards, labs, and activities.`
              }
              lang={lang}
              variant="subtle"
            />
          </div>
          <p className="text-xs text-slate-500 mb-4">
            {isMs
              ? `Dibuka ${progress.unlockedAchievements.length} daripada ${ACHIEVEMENTS.length} lencana melalui kuiz, kad imbas, demonstrasi, dan aktiviti.`
              : `Unlocked ${progress.unlockedAchievements.length} of ${ACHIEVEMENTS.length} badges through quizzes, flip cards, labs, and activities.`}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ACHIEVEMENTS.map((rawAch) => {
              const ach = getLocalizedAchievement(rawAch, lang);
              const unlocked = progress.unlockedAchievements.includes(ach.id);
              return (
                <div
                  key={ach.id}
                  className={`rounded-2xl border-2 p-3.5 transition-all ${
                    unlocked
                      ? 'border-amber-300 bg-gradient-to-br from-amber-50 to-yellow-50 shadow-xs'
                      : 'border-slate-200 bg-slate-50 opacity-65'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        unlocked ? 'bg-amber-200/70' : 'bg-slate-200/70'
                      }`}
                    >
                      <BadgeIcon name={ach.iconName} unlocked={unlocked} />
                    </div>
                    <div>
                      <div className="font-heading font-bold text-sm leading-snug">{ach.title}</div>
                      <p className="text-xs mt-1 leading-relaxed text-slate-600">{ach.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-3xl border-2 border-cyan-200/70 bg-white/95 backdrop-blur-md p-5 sm:p-6 shadow-lg text-slate-900">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="font-heading font-extrabold text-lg flex items-center gap-2">
              <Trophy className="w-5 h-5 text-cyan-600" />
              {isMs ? 'Papan Kedudukan Peranti' : 'Local Device Leaderboard'}
            </h3>
            <span className="text-xs font-semibold text-cyan-800">
              {isMs ? 'Disimpan secara tempatan' : 'Stored via localStorage'}
            </span>
          </div>
          <p className="text-xs text-slate-500 mb-4">
            {isMs
              ? 'Menjejak skor kuiz tertinggi yang disimpan pada peranti dan pelayar web ini.'
              : 'Tracks highest quiz scores saved on this device/browser (local to this browser).'}
          </p>

          {leaderboard.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-8 text-center text-sm text-slate-500">
              {isMs
                ? 'Lengkapkan mana-mana kuiz bab bersama nama samaran anda di Widget Kuiz untuk merekodkan skor di sini!'
                : 'Complete any chapter quiz with your nickname in the Separate Quiz Widget to record your score here!'}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-slate-200 text-xs text-slate-500">
                    <th className="py-2 pr-3 font-bold">#</th>
                    <th className="py-2 pr-3 font-bold">{isMs ? 'Pemain' : 'Player'}</th>
                    <th className="py-2 pr-3 font-bold text-right">{isMs ? 'Skor' : 'Score'}</th>
                    <th className="py-2 pr-3 font-bold text-right">{isMs ? 'Bab' : 'Chapters'}</th>
                    <th className="py-2 font-bold text-right">{isMs ? 'Ketepatan' : 'Accuracy'}</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((entry, idx) => {
                    const isYou = entry.nickname.toLowerCase() === progress.nickname.toLowerCase();
                    return (
                      <tr
                        key={entry.nickname}
                        className={`border-b last:border-b-0 border-slate-100 transition-colors ${
                          isYou ? 'bg-purple-50/80' : ''
                        }`}
                      >
                        <td className="py-3 pr-3">
                          <RankBadge rank={idx + 1} />
                        </td>
                        <td className="py-3 pr-3 font-bold">
                          {entry.nickname}
                          {isYou && (
                            <span className="ml-2 text-xs font-semibold text-purple-700">
                              {isMs ? '(Anda)' : '(You)'}
                            </span>
                          )}
                        </td>
                        <td className="py-3 pr-3 text-right font-mono font-bold tabular-nums">
                          {entry.totalCorrect}/{entry.totalAnswered}
                        </td>
                        <td className="py-3 pr-3 text-right font-mono tabular-nums">
                          {entry.completedChapters}/5
                        </td>
                        <td className="py-3 text-right">
                          <div className="inline-flex items-center justify-end gap-2">
                            <span className="hidden sm:block w-14 h-2 rounded-full bg-slate-200 overflow-hidden">
                              <span
                                className="block h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-500"
                                style={{ width: `${entry.percentage}%` }}
                              />
                            </span>
                            <span className="font-mono font-extrabold tabular-nums text-purple-900">
                              {entry.percentage}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
