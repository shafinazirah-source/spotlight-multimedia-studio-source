export type ChapterId = 'ch1' | 'ch2' | 'ch3' | 'ch4' | 'ch5';

export interface SoftwareRecommendation {
  id: string;
  name: string;
  category: string;
  usedFor: string;
  features: string[];
  relatedTopic: string;
  practicalExample: string;
  officialUrl: string;
  accentColor: string;
  badgeText: string;
}

export interface FlipCardTerm {
  id: string;
  chapterId: ChapterId;
  term: string;
  illustrationType: 'screen' | 'guide' | 'wordart' | 'shape' | 'crop' | 'card' | 'calendar' | 'web' | 'timeline' | 'audio' | 'effect' | 'credits';
  definition: string;
  simpleExplanation: string;
  practicalExample: string;
}

export interface KeyTerm {
  term: string;
  definition: string;
  source: 'textbook' | 'extended';
}

export interface TextbookCallout {
  type: string;
  text: string;
}

export interface LessonData {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  pdfPages: string;
  objectives: string[];
  keyTerms: KeyTerm[];
  originalTextbook: {
    summary: string;
    sections: {
      heading: string;
      bullets: string[];
    }[];
    callouts: TextbookCallout[];
  };
  simpleExplanation: string;
  additionalNotes: {
    whatItMeans: string;
    whyItMatters: string;
    howItWorks: string;
    purpose: string;
    whereItIsUsed: string;
    practicalApplications: string[];
  };
  realLifeExamples: {
    title: string;
    context: string;
    description: string;
  }[];
  recommendedAppIds: string[];
  bungaIntro: string;
}

export interface ChapterTheme {
  id: ChapterId;
  number: number;
  title: string;
  themeName: string;
  tagline: string;
  openingStory: string;
  paletteLabel: string;
  pageBg: string;
  heroGradient: string;
  cardSurface: string;
  cardBorder: string;
  accentBg: string;
  accentHoverBg: string;
  accentText: string;
  softTintBg: string;
  softTintBorder: string;
  softTintText: string;
  badgeGradient: string;
  isDark: boolean;
  bungaColor: string;
  bungaAccent: string;
  lessons: LessonData[];
}

export interface QuizQuestion {
  id: string;
  chapterId: ChapterId;
  question: string;
  options: string[];
  correctIndex: number;
  sourceLabel: string;
  explanation: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: 'trophy' | 'star' | 'compass' | 'award' | 'sparkles' | 'layers';
}

export interface StudentProgress {
  nickname: string;
  completedLessons: string[];
  exploredLabs: ChapterId[];
  completedActivities: ChapterId[];
  flippedCards: string[];
  quizScores: Partial<Record<ChapterId, { score: number; total: number; attempts: number; lastUpdated: string }>>;
  unlockedAchievements: string[];
}

export interface LeaderboardEntry {
  nickname: string;
  totalCorrect: number;
  totalAnswered: number;
  percentage: number;
  completedChapters: number;
  highestChapterScore: number;
  achievementsCount: number;
  updatedAt: string;
}
