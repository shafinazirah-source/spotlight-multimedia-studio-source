import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Camera,
  Compass,
  ExternalLink,
  Film,
  Layers,
  Layout,
  Monitor,
  Palette,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { getLocalizedChapter } from '../data/translationsMsLessons';
import type { ChapterId, StudentProgress } from '../types/curriculum';
import { UI_COPY, type AppLanguage } from '../utils/i18n';
import { ACHIEVEMENTS, computeProgressStats } from '../utils/storage';
import { soundFX } from '../utils/soundEffects';
import { BungaDigitalPathway } from './BungaMascot';
import { MiniDroneBot } from './FlyingRobots';
import { ReadAloudButton } from './ReadAloudButton';

interface HomepageViewProps {
  lang: AppLanguage;
  progress: StudentProgress;
  onUpdateNickname: (name: string) => void;
  onSelectChapter: (chapterId: ChapterId) => void;
  onOpenQuizHub: (chapterId?: ChapterId) => void;
  onOpenScoreboard: () => void;
  onOpenBunga: () => void;
  onOpenPdf: () => void;
}

const CHAPTER_CARD_STYLE: Record<
  ChapterId,
  { bg: string; ink: string; border: string; iconBg: string }
> = {
  ch1: { bg: 'linear-gradient(145deg, #EDE9FE 0%, #F5F3FF 100%)', ink: '#4C1D95', border: '#C4B5FD', iconBg: '#DDD6FE' },
  ch2: { bg: 'linear-gradient(145deg, #FFE4D6 0%, #FFD1DC 100%)', ink: '#7C2D12', border: '#FDBA74', iconBg: '#FDBA74' },
  ch3: { bg: 'linear-gradient(145deg, #FFD1DC 0%, #FFFBEB 100%)', ink: '#831843', border: '#F9A8D4', iconBg: '#FBCFE8' },
  ch4: { bg: 'linear-gradient(145deg, #E0F2FE 0%, #CCFBF1 100%)', ink: '#0C4A6E', border: '#7DD3FC', iconBg: '#BAE6FD' },
  ch5: { bg: 'linear-gradient(145deg, #F3E8FF 0%, #FFE4EC 100%)', ink: '#581C87', border: '#D8B4FE', iconBg: '#E9D5FF' },
};

const ChapterCardIcon: React.FC<{ id: ChapterId }> = ({ id }) => {
  if (id === 'ch1') return <Monitor className="w-5 h-5" />;
  if (id === 'ch2') return <Palette className="w-5 h-5" />;
  if (id === 'ch3') return <Layout className="w-5 h-5" />;
  if (id === 'ch4') return <Camera className="w-5 h-5" />;
  return <Film className="w-5 h-5" />;
};

export const HomepageView: React.FC<HomepageViewProps> = ({
  lang,
  progress,
  onUpdateNickname,
  onSelectChapter,
  onOpenQuizHub,
  onOpenScoreboard,
  onOpenBunga,
  onOpenPdf,
}) => {
  const [nameInput, setNameInput] = useState(progress.nickname);
  const stats = computeProgressStats(progress);
  const t = UI_COPY[lang];

  const handleSaveNickname = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    soundFX.playSuccess();
    onUpdateNickname(nameInput.trim());
  };

  return (
    <div className="relative space-y-6">
      {/* Welcome & Textbook Introduction Card with Rich Multimedia Artwork */}
      <section className="relative z-10 rounded-3xl bg-white/95 border border-purple-200/80 p-6 sm:p-8 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-purple-800">
                {t.homeSubHeader}
              </div>
              <ReadAloudButton
                id={`home-welcome-${lang}`}
                text={`${t.homeTitle}. ${t.homeBody}`}
                size="sm"
                label={lang === 'ms' ? 'Dengar Pengenalan' : 'Listen'}
              />
            </div>
            <h1 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              {t.homeTitle}
            </h1>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
              {t.homeBody}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  soundFX.playPop();
                  onSelectChapter('ch1');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-[#6D28D9] hover:bg-[#5B21B6] text-white transition-colors"
              >
                {t.startCh1}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onOpenPdf();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                {t.viewPdf}
              </button>
            </div>
          </div>

          {/* Colourful Multimedia Studio Collage & Player Nickname */}
          <div className="lg:col-span-4 rounded-2xl border border-pink-200/80 bg-gradient-to-br from-[#FAF5FF] via-[#FFE4E1]/70 to-[#E0F7FA]/85 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-800">{t.studioSnapshot}</span>
              <span className="text-xs font-mono font-bold text-purple-800 tabular-nums">
                {progress.unlockedAchievements.length}/{ACHIEVEMENTS.length} {t.badgesStat}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 py-1" aria-hidden="true">
              <div className="rounded-xl bg-white/90 border border-purple-200 p-2.5 flex flex-col items-center gap-1 text-purple-700">
                <Monitor className="w-6 h-6" />
                <span className="text-[10px] font-bold">{lang === 'ms' ? 'Penerbitan' : 'Publishing'}</span>
              </div>
              <div className="rounded-xl bg-white/90 border border-rose-200 p-2.5 flex flex-col items-center gap-1 text-rose-700">
                <Palette className="w-6 h-6" />
                <span className="text-[10px] font-bold">{lang === 'ms' ? 'Grafik' : 'Graphics'}</span>
              </div>
              <div className="rounded-xl bg-white/90 border border-cyan-200 p-2.5 flex flex-col items-center gap-1 text-cyan-800">
                <Film className="w-6 h-6" />
                <span className="text-[10px] font-bold">{lang === 'ms' ? 'Sunting Video' : 'Video Edit'}</span>
              </div>
            </div>

            <form onSubmit={handleSaveNickname} className="flex gap-1.5 pt-1">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder={t.nicknamePlaceholder}
                maxLength={24}
                aria-label="Student nickname"
                className="flex-1 min-w-0 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 shrink-0"
              >
                {t.saveNickname}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* All Five Chapters Displayed Together on One Page */}
      <section className="relative z-10 space-y-3" aria-label="Five textbook chapters">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading font-extrabold text-xl text-slate-900 flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-2xl shadow-sm">
            <Compass className="w-5 h-5 text-purple-700" />
            {t.allChaptersHeading}
          </h2>
          <div className="pointer-events-none flex items-center gap-2 pr-2">
            <div className="animate-fly-c">
              <MiniDroneBot bodyColor="#7C3AED" shellFill="#EDE9FE" visorAccent="#38BDF8" wingFill="#BAE6FD" size={48} />
            </div>
            <div className="animate-fly-d hidden sm:block">
              <MiniDroneBot bodyColor="#EC4899" shellFill="#FFE4EC" visorAccent="#FDE047" wingFill="#FFD1DC" size={46} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CHAPTERS.map((rawCh) => {
            const ch = getLocalizedChapter(rawCh, lang);
            const palette = CHAPTER_CARD_STYLE[ch.id];
            const quizScore = progress.quizScores[ch.id];
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  soundFX.playPop();
                  onSelectChapter(ch.id);
                }}
                style={{
                  background: palette.bg,
                  color: palette.ink,
                  borderColor: palette.border,
                }}
                className="text-left rounded-2xl border p-4 transition-transform hover:-translate-y-1 shadow-xs flex flex-col justify-between min-h-[215px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center border border-black/10"
                      style={{ backgroundColor: palette.iconBg }}
                    >
                      <ChapterCardIcon id={ch.id} />
                    </div>
                    {quizScore && (
                      <span className="text-xs font-mono font-bold tabular-nums">{quizScore.score}/5</span>
                    )}
                  </div>
                  <div className="text-xs font-bold opacity-85">{t.chapterWord} {ch.number}</div>
                  <h3 className="font-heading font-extrabold text-base mt-1 leading-snug">
                    {ch.title}
                  </h3>
                  <p className="text-xs opacity-85 mt-2 line-clamp-3 leading-relaxed">
                    {ch.tagline}
                  </p>
                </div>

                <div className="mt-4 pt-2.5 border-t border-black/10 flex items-center justify-between text-xs font-bold">
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" />
                    {ch.lessons.length} {t.lessonsWord}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* BUNGA Animated Digital Pathway Banner */}
      <section className="relative z-10">
        <BungaDigitalPathway lang={lang} onOpenBunga={onOpenBunga} />
      </section>

      {/* Separate Quiz Widget & Separate Scoreboard Widget */}
      <section className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="relative overflow-hidden rounded-2xl border border-pink-200 bg-gradient-to-br from-[#FFF1F2] to-[#FFE4E1]/80 p-6 flex flex-col justify-between gap-4">
          <div className="pointer-events-none absolute bottom-3 right-4 z-20 animate-fly-a">
            <MiniDroneBot bodyColor="#EA580C" shellFill="#FFEDD5" visorAccent="#FBBF24" wingFill="#FDE68A" size={50} />
          </div>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-800">
                <Award className="w-4 h-4" />
                {lang === 'ms' ? 'Hab Kuiz Berasingan · 5 Soalan Setiap Bab' : 'Separate Quiz Hub · 5 Questions Per Chapter'}
              </div>
              <ReadAloudButton
                id={`home-quiz-card-${lang}`}
                text={`${t.quizCardTitle}. ${t.quizCardBody}`}
                variant="subtle"
              />
            </div>
            <h3 className="font-heading font-extrabold text-xl text-slate-900 mt-1.5">
              {t.quizCardTitle}
            </h3>
            <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
              {t.quizCardBody}
            </p>
          </div>
          <div className="pr-14 sm:pr-16">
            <button
              type="button"
              onClick={() => {
                soundFX.playPop();
                onOpenQuizHub();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-[#9D174D] hover:bg-[#831843] text-white transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              {t.openQuizBtn}
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-cyan-200 bg-gradient-to-br from-[#E0F7FA] to-[#EDE9FE]/70 p-6 flex flex-col justify-between gap-4">
          <div className="pointer-events-none absolute bottom-3 right-4 z-20 animate-fly-b">
            <MiniDroneBot bodyColor="#0284C7" shellFill="#E0F2FE" visorAccent="#34D399" wingFill="#A7F3D0" size={50} />
          </div>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-900">
                <Trophy className="w-4 h-4" />
                {lang === 'ms' ? 'Papan Skor Berasingan · Lencana & Kedudukan' : 'Separate Scoreboard · Badges & Rankings'}
              </div>
              <ReadAloudButton
                id={`home-scoreboard-card-${lang}`}
                text={`${t.scoreboardCardTitle}. ${t.scoreboardCardBodyPrefix} ${stats.overallPercentage}% ${t.scoreboardCardBodySuffix}`}
                variant="subtle"
              />
            </div>
            <h3 className="font-heading font-extrabold text-xl text-slate-900 mt-1.5">
              {t.scoreboardCardTitle}
            </h3>
            <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
              {t.scoreboardCardBodyPrefix} ({stats.overallPercentage}% {t.scoreboardCardBodySuffix})
            </p>
          </div>
          <div className="pr-14 sm:pr-16">
            <button
              type="button"
              onClick={() => {
                soundFX.playPop();
                onOpenScoreboard();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-[#0E7490] hover:bg-[#155E75] text-white transition-colors"
            >
              <Layers className="w-4 h-4" />
              {t.openScoreboardBtn}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
