import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Box,
  CheckCircle2,
  HelpCircle,
  Home,
  Layers,
  Mic,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CHAPTERS } from './data/chapters';
import { getLocalizedChapter } from './data/translationsMsLessons';
import type { ChapterId, LeaderboardEntry, StudentProgress } from './types/curriculum';
import {
  loadAppLanguage,
  saveAppLanguage,
  UI_COPY,
  type AppLanguage,
} from './utils/i18n';
import {
  ACHIEVEMENTS,
  computeProgressStats,
  evaluateAchievements,
  getLocalizedAchievement,
  loadLocalLeaderboard,
  loadStudentProgress,
  saveStudentProgress,
  upsertLocalLeaderboard,
} from './utils/storage';
import { soundFX } from './utils/soundEffects';
import { AudioSettingsProvider } from './utils/audioContext';
import { stopVoicePlayback, unlockAudioPlayback } from './utils/voiceAssistant';
import { ReadAloudButton } from './components/ReadAloudButton';
import type { VoiceNavAction } from './utils/voiceCommands';
import { LoadingScreen } from './components/LoadingScreen';
import { CoverPage } from './components/CoverPage';
import { HomepageView } from './components/HomepageView';
import { ChapterBackground } from './components/ChapterBackground';
import {
  LessonContentCard,
  RecommendedSoftwareSection,
} from './components/LessonContentCard';
import { FlipCardsSection } from './components/FlipCardsSection';
import { Chapter1Lab } from './components/labs/Chapter1Lab';
import { Chapter2Lab } from './components/labs/Chapter2Lab';
import { Chapter3Lab } from './components/labs/Chapter3Lab';
import { Chapter4Lab } from './components/labs/Chapter4Lab';
import { Chapter5Lab } from './components/labs/Chapter5Lab';
import { HandsOnActivity } from './components/HandsOnActivity';
import { SeparateQuizWidget } from './components/SeparateQuizWidget';
import { ScoreboardPanel } from './components/ScoreboardPanel';
import { BungaFloatingWidget } from './components/BungaFloatingWidget';
import { PdfReferenceModal } from './components/PdfReferenceModal';
import { FlyingRobots } from './components/FlyingRobots';
import { ThreeDLearningStudio } from './components/ThreeDLearningStudio';

type AppScreen = 'loading' | 'cover' | 'studio';
type StudioView = 'home' | 'chapter' | 'quiz' | 'scoreboard' | 'studio3d';

const CHAPTER_NAV_STYLE: Record<
  ChapterId,
  {
    idleBg: string;
    idleBorder: string;
    idleText: string;
    activeBg: string;
    activeBorder: string;
    activeText: string;
    dot: string;
  }
> = {
  ch1: {
    idleBg: '#F5F3FF',
    idleBorder: '#C4B5FD',
    idleText: '#4C1D95',
    activeBg: '#EDE9FE',
    activeBorder: '#7C3AED',
    activeText: '#3B0764',
    dot: '#8B5CF6',
  },
  ch2: {
    idleBg: '#FFF1E6',
    idleBorder: '#FDBA74',
    idleText: '#7C2D12',
    activeBg: '#FFE4D6',
    activeBorder: '#EA580C',
    activeText: '#6C220A',
    dot: '#F97316',
  },
  ch3: {
    idleBg: '#FFEBF0',
    idleBorder: '#F9A8D4',
    idleText: '#831843',
    activeBg: '#FFD1DC',
    activeBorder: '#DB2777',
    activeText: '#6B0F35',
    dot: '#EC4899',
  },
  ch4: {
    idleBg: '#ECF8FF',
    idleBorder: '#7DD3FC',
    idleText: '#0C4A6E',
    activeBg: '#D8F1FF',
    activeBorder: '#0284C7',
    activeText: '#082F49',
    dot: '#0EA5E9',
  },
  ch5: {
    idleBg: '#F8EDFF',
    idleBorder: '#D8B4FE',
    idleText: '#581C87',
    activeBg: '#F3E8FF',
    activeBorder: '#9333EA',
    activeText: '#3B0764',
    dot: '#A855F7',
  },
};

export default function App() {
  const [appScreen, setAppScreen] = useState<AppScreen>('loading');
  const [studioView, setStudioView] = useState<StudioView>('home');
  const [lang, setLang] = useState<AppLanguage>(() => loadAppLanguage());
  const [activeChapterId, setActiveChapterId] = useState<ChapterId>('ch1');
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [quizTargetChapterId, setQuizTargetChapterId] = useState<ChapterId | null>(null);

  const [progress, setProgress] = useState<StudentProgress>(() => loadStudentProgress());
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => loadLocalLeaderboard());

  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.75);
  const [bungaWidgetOpen, setBungaWidgetOpen] = useState(false);
  const [pdfOpen, setPdfOpen] = useState(false);
  const [newlyUnlockedId, setNewlyUnlockedId] = useState<string | null>(null);

  const rawActiveChapter = CHAPTERS.find((c) => c.id === activeChapterId) || CHAPTERS[0];
  const activeChapter = getLocalizedChapter(rawActiveChapter, lang);
  const activeChapterIndex = CHAPTERS.findIndex((c) => c.id === activeChapter.id);
  const rawPrevChapter = activeChapterIndex > 0 ? CHAPTERS[activeChapterIndex - 1] : null;
  const rawNextChapter =
    activeChapterIndex >= 0 && activeChapterIndex < CHAPTERS.length - 1
      ? CHAPTERS[activeChapterIndex + 1]
      : null;
  const prevChapter = rawPrevChapter ? getLocalizedChapter(rawPrevChapter, lang) : null;
  const nextChapter = rawNextChapter ? getLocalizedChapter(rawNextChapter, lang) : null;
  const activeLesson = activeChapter.lessons[activeLessonIndex] || activeChapter.lessons[0];
  const stats = computeProgressStats(progress);
  const totalLessonsCount = CHAPTERS.reduce((sum, c) => sum + c.lessons.length, 0);
  const completedLessonsCount = progress.completedLessons.length;
  const t = UI_COPY[lang];

  const unlockedBadgeObj = newlyUnlockedId
    ? ACHIEVEMENTS.find((a) => a.id === newlyUnlockedId)
    : undefined;
  const unlockedBadgeTitle = unlockedBadgeObj
    ? getLocalizedAchievement(unlockedBadgeObj, lang).title
    : null;

  useEffect(() => {
    saveStudentProgress(progress);
  }, [progress]);

  // Unlock audio playback once on the very first user gesture so iPad, mobile, and desktop
  // browsers allow instant explanation audio and automatic BUNGA spoken replies without prompts.
  useEffect(() => {
    const unlockOnce = () => {
      unlockAudioPlayback();
    };
    window.addEventListener('pointerdown', unlockOnce, { once: true, passive: true });
    window.addEventListener('touchstart', unlockOnce, { once: true, passive: true });
    window.addEventListener('keydown', unlockOnce, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('touchstart', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
  }, []);

  // Global debounced click SFX so every button, card, and nav control produces crisp click audio
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('button, a, [role="button"], select');
      if (!interactive) return;
      if ((interactive as HTMLButtonElement).disabled) return;
      soundFX.playClick({ fromGlobal: true });
    };
    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  const handleChangeLang = (nextLang: AppLanguage) => {
    soundFX.playClick();
    stopVoicePlayback();
    setLang(nextLang);
    saveAppLanguage(nextLang);
  };

  const applyProgressUpdate = (updater: (prev: StudentProgress) => StudentProgress) => {
    setProgress((prev) => {
      const updated = updater(prev);
      const nextAchievements = evaluateAchievements(updated);
      const added = nextAchievements.filter((id) => !prev.unlockedAchievements.includes(id));

      const finalProgress: StudentProgress = {
        ...updated,
        unlockedAchievements: nextAchievements,
      };

      if (added.length > 0) {
        const badge = ACHIEVEMENTS.find((a) => a.id === added[0]);
        if (badge) {
          if (studioView === 'quiz') {
            window.setTimeout(() => soundFX.playAchievement(), 950);
          } else {
            soundFX.playAchievement();
          }
          setNewlyUnlockedId(badge.id);
        }
      }

      if (Object.keys(finalProgress.quizScores).length > 0 && finalProgress.nickname.trim()) {
        setLeaderboard(upsertLocalLeaderboard(finalProgress));
      }

      return finalProgress;
    });
  };

  const handleEnterWebsite = () => {
    unlockAudioPlayback();
    setAppScreen('studio');
    setStudioView('home');
  };

  const handleSelectChapter = (chapterId: ChapterId) => {
    soundFX.playPop();
    stopVoicePlayback();
    setActiveChapterId(chapterId);
    setActiveLessonIndex(0);
    setStudioView('chapter');
    setAppScreen('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLesson = (idx: number) => {
    soundFX.playClick();
    stopVoicePlayback();
    setActiveLessonIndex(idx);
  };

  const handleOpenQuizHub = (chapterId?: ChapterId) => {
    soundFX.playPop();
    stopVoicePlayback();
    setQuizTargetChapterId(chapterId ?? null);
    setStudioView('quiz');
    setAppScreen('studio');
  };

  const handleMarkLessonComplete = (lessonId: string) => {
    applyProgressUpdate((prev) => ({
      ...prev,
      completedLessons: prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId],
    }));
  };

  const handleFlipCard = (cardId: string) => {
    if (progress.flippedCards.includes(cardId)) return;
    applyProgressUpdate((prev) => ({
      ...prev,
      flippedCards: prev.flippedCards.includes(cardId)
        ? prev.flippedCards
        : [...prev.flippedCards, cardId],
    }));
  };

  const handleExploreLab = (chapterId: ChapterId) => {
    if (progress.exploredLabs.includes(chapterId)) return;
    applyProgressUpdate((prev) => ({
      ...prev,
      exploredLabs: prev.exploredLabs.includes(chapterId)
        ? prev.exploredLabs
        : [...prev.exploredLabs, chapterId],
    }));
  };

  const handleCompleteActivity = (chapterId: ChapterId) => {
    applyProgressUpdate((prev) => ({
      ...prev,
      completedActivities: prev.completedActivities.includes(chapterId)
        ? prev.completedActivities
        : [...prev.completedActivities, chapterId],
    }));
  };

  const handleCompleteQuiz = (chapterId: ChapterId, score: number, total: number) => {
    applyProgressUpdate((prev) => {
      const existing = prev.quizScores[chapterId];
      const bestScore = existing ? Math.max(existing.score, score) : score;
      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [chapterId]: {
            score: bestScore,
            total,
            attempts: (existing?.attempts || 0) + 1,
            lastUpdated: new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleSetNickname = (name: string) => {
    applyProgressUpdate((prev) => ({
      ...prev,
      nickname: name,
    }));
  };

  const toggleSound = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    soundFX.setMuted(nextMuted);
    if (nextMuted) {
      stopVoicePlayback();
    } else {
      soundFX.playPop();
    }
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    soundFX.setVolume(nextVol);
    if (nextVol > 0 && muted) {
      setMuted(false);
      soundFX.setMuted(false);
    }
  };

  const scrollToInteractiveLab = () => {
    window.setTimeout(() => {
      const el = document.getElementById('interactive-lab');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
  };

  const handleExecuteVoiceAction = (action: VoiceNavAction) => {
    if (action.type === 'home') {
      stopVoicePlayback();
      setAppScreen('studio');
      setStudioView('home');
    } else if (action.type === 'cover') {
      stopVoicePlayback();
      setBungaWidgetOpen(false);
      setAppScreen('cover');
    } else if (action.type === 'scoreboard') {
      stopVoicePlayback();
      setAppScreen('studio');
      setStudioView('scoreboard');
    } else if (action.type === 'studio3d') {
      stopVoicePlayback();
      setAppScreen('studio');
      setStudioView('studio3d');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action.type === 'quiz') {
      handleOpenQuizHub(action.chapterId);
    } else if (action.type === 'chapter') {
      handleSelectChapter(action.chapterId);
    } else if (action.type === 'lab') {
      if (action.chapterId && action.chapterId !== activeChapterId) {
        handleSelectChapter(action.chapterId);
      } else {
        stopVoicePlayback();
        setAppScreen('studio');
        setStudioView('chapter');
      }
      scrollToInteractiveLab();
    } else if (action.type === 'next_chapter') {
      const curIdx = CHAPTERS.findIndex((c) => c.id === activeChapterId);
      const nextCh = CHAPTERS[(curIdx + 1) % CHAPTERS.length];
      handleSelectChapter(nextCh.id);
    } else if (action.type === 'prev_chapter') {
      const curIdx = CHAPTERS.findIndex((c) => c.id === activeChapterId);
      const prevCh = CHAPTERS[(curIdx - 1 + CHAPTERS.length) % CHAPTERS.length];
      handleSelectChapter(prevCh.id);
    } else if (action.type === 'next_lesson') {
      stopVoicePlayback();
      setAppScreen('studio');
      setStudioView('chapter');
      if (activeLessonIndex + 1 < activeChapter.lessons.length) {
        setActiveLessonIndex((i) => i + 1);
      } else {
        const curIdx = CHAPTERS.findIndex((c) => c.id === activeChapterId);
        const nextCh = CHAPTERS[(curIdx + 1) % CHAPTERS.length];
        setActiveChapterId(nextCh.id);
        setActiveLessonIndex(0);
      }
    } else if (action.type === 'prev_lesson') {
      stopVoicePlayback();
      setAppScreen('studio');
      setStudioView('chapter');
      if (activeLessonIndex > 0) {
        setActiveLessonIndex((i) => i - 1);
      } else {
        const curIdx = CHAPTERS.findIndex((c) => c.id === activeChapterId);
        const prevCh = CHAPTERS[(curIdx - 1 + CHAPTERS.length) % CHAPTERS.length];
        setActiveChapterId(prevCh.id);
        setActiveLessonIndex(Math.max(0, prevCh.lessons.length - 1));
      }
    }
  };

  if (appScreen === 'loading') {
    return (
      <LoadingScreen
        lang={lang}
        onChangeLang={handleChangeLang}
        onFinished={() => setAppScreen('cover')}
      />
    );
  }

  if (appScreen === 'cover') {
    return (
      <AudioSettingsProvider value={{ audioEnabled: !muted, volume: muted ? 0 : volume, lang }}>
        <CoverPage
          lang={lang}
          onChangeLang={handleChangeLang}
          onEnterWebsite={handleEnterWebsite}
        />
      </AudioSettingsProvider>
    );
  }

  const pageShellBg = 'bg-[#E8DEF1]';

  const pastelNavButtons = [
    {
      id: 'cover' as const,
      label: t.navCover,
      Icon: BookOpen,
      onClick: () => {
        soundFX.playClick();
        stopVoicePlayback();
        setAppScreen('cover');
      },
      isActive: false,
      styleClass:
        'bg-[#FFD1DC] hover:bg-[#FFC2D1] border-[#F472B6]/80 text-[#831843] focus-visible:ring-pink-400',
      activeRingClass: 'ring-2 ring-[#DB2777] ring-offset-1',
      iconColor: 'text-[#BE185D]',
    },
    {
      id: 'home' as const,
      label: t.navHome,
      Icon: Home,
      onClick: () => {
        soundFX.playClick();
        stopVoicePlayback();
        setStudioView('home');
      },
      isActive: studioView === 'home',
      styleClass:
        'bg-[#FFE4D6] hover:bg-[#FFD6C2] border-[#FB923C]/80 text-[#7C2D12] focus-visible:ring-orange-400',
      activeRingClass: 'ring-2 ring-[#EA580C] ring-offset-1',
      iconColor: 'text-[#C2410C]',
    },
    {
      id: 'chapter' as const,
      label: t.navChapters,
      Icon: Layers,
      onClick: () => {
        soundFX.playClick();
        stopVoicePlayback();
        setStudioView('chapter');
      },
      isActive: studioView === 'chapter',
      styleClass:
        'bg-[#EDE9FE] hover:bg-[#DDD6FE] border-[#A78BFA]/85 text-[#4C1D95] focus-visible:ring-violet-400',
      activeRingClass: 'ring-2 ring-[#7C3AED] ring-offset-1',
      iconColor: 'text-[#6D28D9]',
    },
    {
      id: 'quiz' as const,
      label: t.navQuiz,
      Icon: HelpCircle,
      onClick: () => handleOpenQuizHub(),
      isActive: studioView === 'quiz',
      styleClass:
        'bg-[#E0F2FE] hover:bg-[#BAE6FD] border-[#38BDF8]/85 text-[#0C4A6E] focus-visible:ring-sky-400',
      activeRingClass: 'ring-2 ring-[#0284C7] ring-offset-1',
      iconColor: 'text-[#0369A1]',
    },
    {
      id: 'scoreboard' as const,
      label: t.navScoreboard,
      Icon: Trophy,
      onClick: () => {
        soundFX.playClick();
        stopVoicePlayback();
        setStudioView('scoreboard');
      },
      isActive: studioView === 'scoreboard',
      styleClass:
        'bg-gradient-to-r from-[#F3E8FF] to-[#FEF3C7] hover:from-[#E9D5FF] hover:to-[#FDE68A] border-[#C084FC]/85 text-[#581C87] focus-visible:ring-purple-400',
      activeRingClass: 'ring-2 ring-[#9333EA] ring-offset-1',
      iconColor: 'text-[#7E22CE]',
    },
    {
      id: 'studio3d' as const,
      label: t.navStudio3D,
      Icon: Box,
      onClick: () => {
        soundFX.playPop();
        stopVoicePlayback();
        setStudioView('studio3d');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      isActive: studioView === 'studio3d',
      styleClass:
        'bg-gradient-to-r from-[#E0F2FE] via-[#EDE9FE] to-[#FCE7F3] hover:from-[#BAE6FD] hover:via-[#DDD6FE] hover:to-[#FBCFE8] border-[#8B5CF6]/85 text-[#4C1D95] focus-visible:ring-purple-400',
      activeRingClass: 'ring-2 ring-[#7C3AED] ring-offset-1',
      iconColor: 'text-[#6D28D9]',
    },
  ];

  return (
    <AudioSettingsProvider value={{ audioEnabled: !muted, volume: muted ? 0 : volume, lang }}>
    <div className={`min-h-screen relative transition-colors duration-500 ${pageShellBg}`}>
      {/* Pastel Multimedia Decorative Background Across Studio */}
      <ChapterBackground chapter={activeChapter} isHomeView={studioView !== 'chapter'} />

      {/* Clearly Visible Colourful Flying Robots */}
      <FlyingRobots variant="studio" />

      {/* Colourful Pastel Top Navigation Bar */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-gradient-to-r from-[#FFF5F8]/95 via-[#FFFDF7]/95 to-[#EEF9FF]/95 border-b border-purple-200/80 shadow-xs text-slate-900">
        <div className="max-w-[1380px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Zone 1: Colourful Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              stopVoicePlayback();
              setStudioView('home');
            }}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 group hover:opacity-90 transition-opacity"
          >
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F472B6] via-[#A855F7] to-[#38BDF8] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="font-heading font-extrabold text-base sm:text-lg tracking-tight bg-gradient-to-r from-[#7E22CE] via-[#BE185D] to-[#0369A1] bg-clip-text text-transparent">
              {t.brand}
            </span>
          </button>

          {/* Zone 2: Colourful Pastel Navigation Widgets (Cover Page first before Home) */}
          <nav
            className="hidden md:flex items-center gap-1.5 lg:gap-2 min-w-0 overflow-x-auto py-1"
            aria-label={lang === 'ms' ? 'Navigasi utama laman web' : 'Main website navigation'}
          >
            {pastelNavButtons.map(({ id, label, Icon, onClick, isActive, styleClass, activeRingClass, iconColor }) => (
              <button
                key={id}
                type="button"
                onClick={onClick}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs lg:text-[13px] font-bold whitespace-nowrap shrink-0 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${styleClass} ${
                  isActive ? `${activeRingClass} shadow-md -translate-y-0.5` : ''
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${iconColor}`} />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          {/* Zone 3: Colourful Bilingual EN / BM Button + Talk to BUNGA */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className="inline-flex items-center rounded-xl border border-purple-200 bg-gradient-to-r from-[#FEF3C7] via-[#FCE7F3] to-[#E0F2FE] p-1 shadow-xs"
              role="group"
              aria-label={lang === 'ms' ? 'Penukar bahasa EN / BM' : 'Language switcher EN / BM'}
            >
              {(['en', 'ms'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleChangeLang(code)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-extrabold transition-all whitespace-nowrap ${
                    lang === code
                      ? 'bg-gradient-to-r from-[#7E22CE] to-[#DB2777] text-white shadow-xs'
                      : 'text-slate-800 hover:bg-white/70'
                  }`}
                >
                  {code === 'en' ? 'EN' : 'BM'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                soundFX.playBungaChirp();
                setBungaWidgetOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
              style={{
                background: `linear-gradient(135deg, ${activeChapter.bungaColor}, #DB2777)`,
              }}
            >
              <Mic className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.talkToBunga}</span>
              <span className="sm:hidden">BUNGA</span>
            </button>
          </div>
        </div>

        {/* Mobile Colourful Quick Nav Row */}
        <div className="md:hidden border-t border-purple-100 bg-white/70 px-3 py-2 flex items-center gap-2 overflow-x-auto">
          {pastelNavButtons.map(({ id, label, Icon, onClick, isActive, styleClass, activeRingClass, iconColor }) => (
            <button
              key={id}
              type="button"
              onClick={onClick}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 shadow-2xs transition-all ${styleClass} ${
                isActive ? `${activeRingClass} shadow-sm` : ''
              }`}
            >
              <Icon className={`w-3.5 h-3.5 shrink-0 ${iconColor}`} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </header>

      {/* Top Strip: Colourful Chapter 1-5 Switcher on Chapter Pages; Pastel Learning Progress on Other Views */}
      <div className="relative z-20 max-w-[1380px] mx-auto px-4 sm:px-6 pt-4 space-y-3">
        {studioView === 'chapter' ? (
          <nav
            aria-label={lang === 'ms' ? 'Tukar antara Bab 1 hingga 5' : 'Switch between Chapters 1 to 5'}
            className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-purple-200/80 bg-gradient-to-r from-[#FFFDF7]/90 via-white/90 to-[#F3E8FF]/60 backdrop-blur-sm px-3.5 py-2.5 shadow-xs"
          >
            <div className="flex flex-wrap items-center gap-2">
              {CHAPTERS.map((ch) => {
                const isSelected = ch.id === activeChapterId;
                const style = CHAPTER_NAV_STYLE[ch.id];
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleSelectChapter(ch.id)}
                    style={{
                      backgroundColor: isSelected ? style.activeBg : style.idleBg,
                      borderColor: isSelected ? style.activeBorder : style.idleBorder,
                      color: isSelected ? style.activeText : style.idleText,
                    }}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-bold transition-all whitespace-nowrap shrink-0 hover:-translate-y-0.5 hover:shadow-sm ${
                      isSelected ? 'shadow-sm ring-2 ring-offset-1 ring-purple-300' : ''
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: style.dot }}
                    />
                    {t.chapterWord} {ch.number}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={toggleSound}
              className={`inline-flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-bold border shadow-2xs transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0 ${
                muted
                  ? 'bg-[#FFE4E6] border-rose-300 text-rose-900'
                  : 'bg-[#DCFCE7] border-emerald-300 text-emerald-900'
              }`}
            >
              {muted ? <VolumeX className="w-3.5 h-3.5 text-rose-700" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-700" />}
              {muted ? t.audioOff : t.audioOn}
            </button>
          </nav>
        ) : (
          <section
            aria-label={t.learningProgress}
            className="rounded-2xl border border-purple-200/80 bg-gradient-to-r from-[#FFFDF7]/95 via-[#FDF4FF]/95 to-[#ECFEFF]/95 backdrop-blur-sm px-4 py-3 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3"
          >
            <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-3 min-w-0">
              <div className="flex items-center gap-2 shrink-0">
                <span className="w-7 h-7 rounded-lg bg-[#EDE9FE] text-[#6D28D9] flex items-center justify-center border border-[#C4B5FD]">
                  <Award className="w-4 h-4" />
                </span>
                <span className="font-heading font-bold text-sm text-slate-900 whitespace-nowrap">
                  {t.learningProgress}
                </span>
                <span className="px-2 py-0.5 rounded-lg bg-[#FEF3C7] border border-[#FCD34D] font-mono font-extrabold text-xs text-amber-900 tabular-nums">
                  {stats.textbookCompletionPct}%
                </span>
              </div>

              <div className="flex-1 h-2.5 rounded-full bg-purple-100 overflow-hidden min-w-[120px] border border-purple-200/60">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${activeChapter.badgeGradient} transition-all duration-300`}
                  style={{ width: `${stats.textbookCompletionPct}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-bold shrink-0">
                <span className="px-2.5 py-1 rounded-lg bg-[#EDE9FE] border border-[#C4B5FD] text-[#4C1D95] whitespace-nowrap">
                  {t.lessonsStat}: {completedLessonsCount}/{totalLessonsCount}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#E0F2FE] border border-[#7DD3FC] text-[#0C4A6E] whitespace-nowrap">
                  {t.quizzesStat}: {stats.completedChapters}/5
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#FFE4D6] border border-[#FDBA74] text-[#7C2D12] whitespace-nowrap">
                  {t.badgesStat}: {progress.unlockedAchievements.length}/{ACHIEVEMENTS.length}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-2 lg:pt-0 border-t lg:border-t-0 lg:border-l border-purple-200/70 lg:pl-4 shrink-0">
              <button
                type="button"
                onClick={toggleSound}
                className={`inline-flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-bold border shadow-2xs transition-colors whitespace-nowrap shrink-0 ${
                  muted
                    ? 'bg-[#FFE4E6] border-rose-300 text-rose-900'
                    : 'bg-[#DCFCE7] border-emerald-300 text-emerald-900'
                }`}
              >
                {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                {muted ? t.soundOff : t.soundOn}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                aria-label={lang === 'ms' ? 'Kelantangan bunyi dan suara' : 'Sound and voice volume'}
                className="w-20 accent-purple-600 h-1.5 cursor-pointer"
              />
              <span className="text-xs font-mono font-bold tabular-nums text-purple-900 w-9 text-right">
                {muted ? '0%' : `${Math.round(volume * 100)}%`}
              </span>
            </div>
          </section>
        )}

        {/* Achievement Celebration Banner */}
        {unlockedBadgeTitle && (
          <div className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-amber-950 shadow-md flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-sm font-semibold">
              <Sparkles className="w-5 h-5 text-amber-600 shrink-0" />
              <span>
                {lang === 'ms'
                  ? `Lencana Pencapaian Dibuka: ${unlockedBadgeTitle}! Lihat di Papan Skor.`
                  : `Achievement Badge Unlocked: ${unlockedBadgeTitle}! View it in the Scoreboard.`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setNewlyUnlockedId(null)}
              className="text-xs font-bold underline shrink-0"
            >
              {lang === 'ms' ? 'Tutup' : 'Close'}
            </button>
          </div>
        )}
      </div>

      {/* Main Studio Content */}
      <main className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 py-5 pb-24">
        {studioView === 'home' && (
          <div key="view-home" className="view-enter">
            <HomepageView
              lang={lang}
              progress={progress}
              onUpdateNickname={handleSetNickname}
              onSelectChapter={(chId) => handleSelectChapter(chId)}
              onOpenQuizHub={handleOpenQuizHub}
              onOpenScoreboard={() => {
                soundFX.playClick();
                setStudioView('scoreboard');
              }}
              onOpenBunga={() => setBungaWidgetOpen(true)}
              onOpenPdf={() => setPdfOpen(true)}
            />
          </div>
        )}

        {studioView === 'quiz' && (
          <div key={`view-quiz-${quizTargetChapterId || 'menu'}`} className="view-enter">
            <SeparateQuizWidget
              key={quizTargetChapterId || 'menu'}
              lang={lang}
              initialChapterId={quizTargetChapterId}
              progress={progress}
              onSetNickname={handleSetNickname}
              onCompleteQuiz={handleCompleteQuiz}
              onOpenScoreboard={() => setStudioView('scoreboard')}
              onBungaFeedback={() => {}}
            />
          </div>
        )}

        {studioView === 'scoreboard' && (
          <div key="view-scoreboard" className="view-enter">
            <ScoreboardPanel
              lang={lang}
              chapter={activeChapter}
              progress={progress}
              leaderboard={leaderboard}
              onUpdateNickname={handleSetNickname}
              onTakeQuizForChapter={(id) => handleOpenQuizHub(id)}
            />
          </div>
        )}

        {studioView === 'studio3d' && (
          <div key="view-studio3d" className="view-enter">
            <ThreeDLearningStudio lang={lang} />
          </div>
        )}

        {/* CLEAN SEQUENTIAL CHAPTER PAGE LAYOUT */}
        {studioView === 'chapter' && (
          <div key={`view-ch-${activeChapter.id}`} className="view-enter max-w-5xl mx-auto space-y-6">
            {/* 1. Large Chapter Title & 2. Short Chapter Introduction */}
            <section
              className={`rounded-3xl bg-gradient-to-r ${activeChapter.heroGradient} text-white px-6 py-7 sm:px-9 sm:py-9 shadow-md`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm sm:text-base font-bold tracking-wide text-white/90">
                  {t.chapterWord} {activeChapter.number}
                </div>
                <ReadAloudButton
                  id={`ch-hero-${activeChapter.id}-${lang}`}
                  text={`${t.chapterWord} ${activeChapter.number}: ${activeChapter.title}. ${activeChapter.openingStory}`}
                  variant="hero"
                  size="sm"
                  label={lang === 'ms' ? 'Dengar Pengenalan' : 'Listen Intro'}
                />
              </div>
              <h1 className="font-chapter-display text-3xl sm:text-4xl lg:text-5xl mt-1.5 drop-shadow-xs">
                {activeChapter.title}
              </h1>
              <p className="mt-3.5 text-sm sm:text-base text-white/95 leading-relaxed max-w-3xl">
                {activeChapter.openingStory}
              </p>
            </section>

            {/* 3. Lesson Navigation */}
            <nav
              aria-label={
                lang === 'ms'
                  ? `Pelajaran dalam Bab ${activeChapter.number}`
                  : `Lessons in Chapter ${activeChapter.number}`
              }
              className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xs space-y-2.5"
            >
              <div className="text-xs font-bold text-slate-600">
                {t.selectLessonPrefix} {activeChapter.number}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {activeChapter.lessons.map((l, idx) => {
                  const selected = idx === activeLessonIndex;
                  const done = progress.completedLessons.includes(l.id);
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => handleSelectLesson(idx)}
                      className={`text-left px-4 py-3 rounded-xl border transition-all flex items-start justify-between gap-2 ${
                        selected
                          ? `${activeChapter.accentBg} text-white border-transparent shadow-xs`
                          : 'bg-slate-50/80 border-slate-200 text-slate-800 hover:bg-white'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold opacity-90">{l.number}</div>
                        <div className="font-heading font-bold text-sm leading-snug mt-0.5">
                          {l.title}
                        </div>
                        <div className={`text-[11px] mt-1 line-clamp-1 ${selected ? 'text-white/85' : 'text-slate-500'}`}>
                          {l.subtitle}
                        </div>
                      </div>
                      {done && (
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            selected ? 'text-white' : 'text-emerald-600'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* 4. Lesson Content, 5. Original Textbook Notes, 6. Additional Learning Notes */}
            <div key={`lesson-${activeLesson.id}`} className="lesson-enter">
              <LessonContentCard
                lang={lang}
                chapter={activeChapter}
                lesson={activeLesson}
                isCompleted={progress.completedLessons.includes(activeLesson.id)}
                audioEnabled={!muted}
                soundVolume={muted ? 0 : volume}
                onMarkComplete={handleMarkLessonComplete}
                onOpenPdf={() => setPdfOpen(true)}
              />
            </div>

            {/* 7. Interactive Flip Cards */}
            <FlipCardsSection
              lang={lang}
              chapter={activeChapter}
              flippedCardIds={progress.flippedCards}
              audioEnabled={!muted}
              soundVolume={muted ? 0 : volume}
              onToggleAudioEnabled={toggleSound}
              onFlipCard={handleFlipCard}
            />

            {/* 8. Multimedia Demonstrations */}
            <section id="interactive-lab" aria-label={t.multimediaDemos} className="space-y-4 scroll-mt-24">
              <div className="rounded-2xl border border-slate-200 bg-white/95 p-5 sm:p-6 shadow-sm space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900">
                      {t.multimediaDemos}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {t.multimediaDemosSub} {activeChapter.number}.
                    </p>
                  </div>
                  <ReadAloudButton
                    id={`ch-demos-${activeChapter.id}-${lang}`}
                    text={`${t.multimediaDemos}. ${t.multimediaDemosSub} ${activeChapter.number}.`}
                    size="sm"
                  />
                </div>

                {activeChapter.id === 'ch1' && (
                  <Chapter1Lab lang={lang} onExplore={() => handleExploreLab('ch1')} />
                )}
                {activeChapter.id === 'ch2' && (
                  <Chapter2Lab lang={lang} onExplore={() => handleExploreLab('ch2')} />
                )}
                {activeChapter.id === 'ch3' && (
                  <Chapter3Lab lang={lang} onExplore={() => handleExploreLab('ch3')} />
                )}
                {activeChapter.id === 'ch4' && (
                  <Chapter4Lab lang={lang} onExplore={() => handleExploreLab('ch4')} />
                )}
                {activeChapter.id === 'ch5' && (
                  <Chapter5Lab lang={lang} onExplore={() => handleExploreLab('ch5')} />
                )}

                <HandsOnActivity
                  key={`${activeChapter.id}-${lang}`}
                  lang={lang}
                  chapter={activeChapter}
                  completed={progress.completedActivities.includes(activeChapter.id)}
                  onComplete={handleCompleteActivity}
                />
              </div>
            </section>

            {/* 9. Applications and Software Recommendations */}
            <RecommendedSoftwareSection
              lang={lang}
              chapter={activeChapter}
              lesson={activeLesson}
            />

            {/* Previous / Next Chapter Navigation */}
            <nav
              aria-label={lang === 'ms' ? 'Navigasi Bab' : 'Chapter Navigation'}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"
            >
              {prevChapter ? (
                <button
                  type="button"
                  onClick={() => handleSelectChapter(prevChapter.id)}
                  className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3.5 text-left shadow-xs hover:shadow-md hover:border-slate-300 transition-all"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {t.previousChapter}
                    </div>
                    <div className="font-heading font-bold text-sm text-slate-900 truncate mt-0.5">
                      {t.chapterWord} {prevChapter.number}: {prevChapter.title}
                    </div>
                  </div>
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white/50 px-4 py-3.5 text-left opacity-50 cursor-not-allowed"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                    <ArrowLeft className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {t.previousChapter}
                    </div>
                    <div className="font-heading font-semibold text-sm text-slate-400 mt-0.5">
                      —
                    </div>
                  </div>
                </button>
              )}

              {nextChapter ? (
                <button
                  type="button"
                  onClick={() => handleSelectChapter(nextChapter.id)}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3.5 text-right shadow-xs hover:shadow-md hover:border-slate-300 transition-all"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {t.nextChapter}
                    </div>
                    <div className="font-heading font-bold text-sm text-slate-900 truncate mt-0.5">
                      {t.chapterWord} {nextChapter.number}: {nextChapter.title}
                    </div>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/70 bg-white/50 px-4 py-3.5 text-right opacity-50 cursor-not-allowed"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {t.nextChapter}
                    </div>
                    <div className="font-heading font-semibold text-sm text-slate-400 mt-0.5">
                      —
                    </div>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              )}
            </nav>

            {/* Clean Bottom Quiz Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setStudioView('home');
                }}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-300 bg-white/90 text-slate-800 hover:bg-white transition-colors"
              >
                {t.backToAllChapters}
              </button>

              <button
                type="button"
                onClick={() => handleOpenQuizHub(activeChapter.id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white ${activeChapter.accentBg} ${activeChapter.accentHoverBg}`}
              >
                {t.takeChapterQuiz} {activeChapter.number}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Small Floating Bottom-Corner Two-Way Voice Assistant BUNGA */}
      <BungaFloatingWidget
        lang={lang}
        open={bungaWidgetOpen}
        onOpenChange={setBungaWidgetOpen}
        chapter={activeChapter}
        lesson={activeLesson}
        soundVolume={muted ? 0 : volume}
        onEnsureAudioUnmuted={() => {
          if (muted) {
            setMuted(false);
            soundFX.setMuted(false);
          }
        }}
        onExecuteVoiceAction={handleExecuteVoiceAction}
      />

      <PdfReferenceModal
        lang={lang}
        open={pdfOpen}
        onClose={() => setPdfOpen(false)}
        lessonTitle={
          studioView === 'chapter'
            ? `${activeLesson.number}: ${activeLesson.title}`
            : lang === 'ms'
              ? 'PDF Buku Teks Lengkap'
              : 'Complete Textbook PDF'
        }
        pdfPages={
          studioView === 'chapter'
            ? activeLesson.pdfPages
            : lang === 'ms'
              ? 'Halaman 1–80'
              : 'Pages 1–80'
        }
      />
    </div>
    </AudioSettingsProvider>
  );
}
