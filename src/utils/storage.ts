import type { Achievement, ChapterId, LeaderboardEntry, StudentProgress } from '../types/curriculum';

const PROGRESS_STORAGE_KEY = 'spotlight_multimedia_progress_v3';
const LEADERBOARD_STORAGE_KEY = 'spotlight_multimedia_local_leaderboard_v3';

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_quiz',
    title: 'First Quiz Completed',
    description: 'Completed your first 5-question chapter quiz!',
    iconName: 'award',
  },
  {
    id: 'multimedia_explorer',
    title: 'Multimedia Explorer',
    description: 'Explored interactive studio labs across all 5 chapters.',
    iconName: 'compass',
  },
  {
    id: 'perfect_score',
    title: 'Perfect Score',
    description: 'Achieved 5 out of 5 (100%) on any chapter quiz.',
    iconName: 'sparkles',
  },
  {
    id: 'chapter_master',
    title: 'Chapter Master',
    description: 'Scored 80% or higher overall accuracy across 3 or more chapters.',
    iconName: 'star',
  },
  {
    id: 'hands_on_creator',
    title: 'Flip Card & Activity Pro',
    description: 'Flipped 8+ term cards and completed 3+ chapter hands-on activities.',
    iconName: 'layers',
  },
  {
    id: 'all_chapters',
    title: 'All Chapters Completed',
    description: 'Completed quizzes for all five chapters of Spotlight On Multimedia!',
    iconName: 'trophy',
  },
];

export const ACHIEVEMENTS_MS: Record<string, { title: string; description: string }> = {
  first_quiz: {
    title: 'Kuiz Pertama Selesai',
    description: 'Berjaya melengkapkan kuiz bab 5-soalan pertama anda!',
  },
  multimedia_explorer: {
    title: 'Penjelajah Multimedia',
    description: 'Meneroka demonstrasi studio interaktif merentasi kesemua 5 bab.',
  },
  perfect_score: {
    title: 'Skor Sempurna',
    description: 'Mencapai 5 daripada 5 (100%) dalam mana-mana kuiz bab.',
  },
  chapter_master: {
    title: 'Pakar Bab',
    description: 'Mencapai ketepatan keseluruhan 80% ke atas merentasi 3 atau lebih bab.',
  },
  hands_on_creator: {
    title: 'Pro Kad Imbas & Aktiviti',
    description: 'Membalikkan 8+ kad istilah dan melengkapkan 3+ aktiviti amali bab.',
  },
  all_chapters: {
    title: 'Semua Bab Selesai',
    description: 'Melengkapkan kuiz untuk kesemua lima bab Spotlight On Multimedia!',
  },
};

export function getLocalizedAchievement(ach: Achievement, lang: 'en' | 'ms'): Achievement {
  if (lang !== 'ms') return ach;
  const ms = ACHIEVEMENTS_MS[ach.id];
  if (!ms) return ach;
  return { ...ach, title: ms.title, description: ms.description };
}

export const DEFAULT_PROGRESS: StudentProgress = {
  nickname: '',
  completedLessons: [],
  exploredLabs: [],
  completedActivities: [],
  flippedCards: [],
  quizScores: {},
  unlockedAchievements: [],
};

export function loadStudentProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      nickname: typeof parsed.nickname === 'string' ? parsed.nickname : '',
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      exploredLabs: Array.isArray(parsed.exploredLabs) ? parsed.exploredLabs : [],
      completedActivities: Array.isArray(parsed.completedActivities) ? parsed.completedActivities : [],
      flippedCards: Array.isArray(parsed.flippedCards) ? parsed.flippedCards : [],
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveStudentProgress(progress: StudentProgress): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadLocalLeaderboard(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(LEADERBOARD_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.sort((a: LeaderboardEntry, b: LeaderboardEntry) => {
      if (b.percentage !== a.percentage) return b.percentage - a.percentage;
      if (b.totalCorrect !== a.totalCorrect) return b.totalCorrect - a.totalCorrect;
      return b.completedChapters - a.completedChapters;
    });
  } catch {
    return [];
  }
}

export function computeProgressStats(progress: StudentProgress) {
  const chapterIds: ChapterId[] = ['ch1', 'ch2', 'ch3', 'ch4', 'ch5'];
  let totalCorrect = 0;
  let totalAnswered = 0;
  let completedChapters = 0;
  let highestScore = 0;

  for (const id of chapterIds) {
    const entry = progress.quizScores[id];
    if (entry) {
      totalCorrect += entry.score;
      totalAnswered += entry.total;
      completedChapters += 1;
      if (entry.score > highestScore) {
        highestScore = entry.score;
      }
    }
  }

  const overallPercentage = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const totalMilestones = 12 + 5 + 5 + 5;
  const completedMilestones =
    progress.completedLessons.length +
    progress.exploredLabs.length +
    progress.completedActivities.length +
    completedChapters;

  const textbookCompletionPct = Math.min(100, Math.round((completedMilestones / totalMilestones) * 100));

  return {
    totalCorrect,
    totalAnswered,
    completedChapters,
    highestScore,
    overallPercentage,
    textbookCompletionPct,
  };
}

export function evaluateAchievements(progress: StudentProgress): string[] {
  const stats = computeProgressStats(progress);
  const unlocked = new Set(progress.unlockedAchievements);

  if (stats.completedChapters >= 1) unlocked.add('first_quiz');
  if (progress.exploredLabs.length >= 5) unlocked.add('multimedia_explorer');
  if (stats.highestScore === 5) unlocked.add('perfect_score');
  if (stats.completedChapters >= 3 && stats.overallPercentage >= 80) unlocked.add('chapter_master');
  if (progress.flippedCards.length >= 8 && progress.completedActivities.length >= 3) unlocked.add('hands_on_creator');
  if (stats.completedChapters >= 5) unlocked.add('all_chapters');

  return Array.from(unlocked);
}

export function upsertLocalLeaderboard(progress: StudentProgress): LeaderboardEntry[] {
  const cleanName = progress.nickname.trim();
  if (!cleanName) return loadLocalLeaderboard();

  const stats = computeProgressStats(progress);
  if (stats.totalAnswered === 0) return loadLocalLeaderboard();

  const existing = loadLocalLeaderboard();
  const entry: LeaderboardEntry = {
    nickname: cleanName,
    totalCorrect: stats.totalCorrect,
    totalAnswered: stats.totalAnswered,
    percentage: stats.overallPercentage,
    completedChapters: stats.completedChapters,
    highestChapterScore: stats.highestScore,
    achievementsCount: progress.unlockedAchievements.length,
    updatedAt: new Date().toISOString(),
  };

  const idx = existing.findIndex((item) => item.nickname.toLowerCase() === cleanName.toLowerCase());
  const next = [...existing];
  if (idx >= 0) {
    next[idx] = entry;
  } else {
    next.push(entry);
  }

  next.sort((a, b) => {
    if (b.percentage !== a.percentage) return b.percentage - a.percentage;
    if (b.totalCorrect !== a.totalCorrect) return b.totalCorrect - a.totalCorrect;
    return b.completedChapters - a.completedChapters;
  });

  try {
    localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(next.slice(0, 20)));
  } catch {
    // ignore storage errors
  }

  return next.slice(0, 20);
}
