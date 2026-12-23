import type { ChapterId } from '../types/curriculum';

export type VoiceNavAction =
  | { type: 'home' }
  | { type: 'cover' }
  | { type: 'quiz'; chapterId?: ChapterId }
  | { type: 'scoreboard' }
  | { type: 'studio3d' }
  | { type: 'chapter'; chapterId: ChapterId }
  | { type: 'lab'; chapterId?: ChapterId }
  | { type: 'next_chapter' }
  | { type: 'prev_chapter' }
  | { type: 'next_lesson' }
  | { type: 'prev_lesson' };

export interface VoiceCommandMatch {
  handled: boolean;
  instant?: boolean;
  action?: VoiceNavAction;
  reply?: string;
}

const NUMBER_WORD_MAP: Record<string, '1' | '2' | '3' | '4' | '5'> = {
  '1': '1',
  one: '1',
  first: '1',
  satu: '1',
  pertama: '1',
  '2': '2',
  two: '2',
  second: '2',
  dua: '2',
  kedua: '2',
  '3': '3',
  three: '3',
  third: '3',
  tiga: '3',
  ketiga: '3',
  '4': '4',
  four: '4',
  fourth: '4',
  empat: '4',
  keempat: '4',
  '5': '5',
  five: '5',
  fifth: '5',
  lima: '5',
  kelima: '5',
};

const CHAPTER_NUMBER_PATTERN =
  '(1|2|3|4|5|one|two|three|four|five|first|second|third|fourth|fifth|satu|dua|tiga|empat|lima|pertama|kedua|ketiga|keempat|kelima)';

function extractChapterNum(text: string): '1' | '2' | '3' | '4' | '5' | null {
  const m = text.match(new RegExp(`(?:chapter|bab|ch)\\s*${CHAPTER_NUMBER_PATTERN}\\b`, 'i'));
  if (m?.[1]) {
    return NUMBER_WORD_MAP[m[1].toLowerCase()] ?? null;
  }
  const reverse = text.match(new RegExp(`\\b${CHAPTER_NUMBER_PATTERN}\\s*(?:chapter|bab)\\b`, 'i'));
  if (reverse?.[1]) {
    return NUMBER_WORD_MAP[reverse[1].toLowerCase()] ?? null;
  }
  return null;
}

export function parseBungaVoiceCommand(
  rawInput: string,
  lang: 'en' | 'ms' | 'auto' = 'auto',
): VoiceCommandMatch {
  const text = rawInput
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:"'()[\]]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!text) return { handled: false };

  const isBmInput =
    lang === 'ms' ||
    (lang === 'auto' &&
      /\b(hai|buka|bab|halaman|laman|utama|kuiz|papan|skor|markah|muka|depan|kulit|pelajaran|makmal|interaktif|pergi|seterusnya|sebelumnya)\b/i.test(
        text,
      ));

  // Greeting (keep short and conversational)
  if (/^(hi|hello|hey|hai)\s*(bunga)?$/i.test(text)) {
    return {
      handled: true,
      instant: false,
      reply: isBmInput
        ? 'Hai! Saya BUNGA. Sebut "Buka Bab 1", "Makmal Interaktif", "Buka Kuiz", atau tanya soalan.'
        : 'Hi! I am BUNGA. Say "Open Chapter 1", "Open Interactive Lab", "Open Quiz", or ask a question.',
    };
  }

  // 3D Learning Studio
  if (
    /\b(3d learning studio|3d studio|open 3d|studio 3d|buka studio 3d|pembelajaran 3d|makmal 3d|3d lab|3d mode)\b/i.test(
      text,
    )
  ) {
    return {
      handled: true,
      instant: true,
      action: { type: 'studio3d' },
      reply: isBmInput ? 'Membuka Studio Pembelajaran 3D.' : 'Opening 3D Learning Studio.',
    };
  }

  // Interactive Lab / Multimedia Demo (check before plain chapter command!)
  if (
    /\b(interactive lab|multimedia lab|open lab|go to lab|show lab|start lab|the lab|multimedia demo|demonstration|demonstrations|makmal interaktif|buka makmal|pergi ke makmal|makmal multimedia|makmal|demo multimedia)\b/i.test(
      text,
    ) ||
    /^(lab|demo|demos)$/i.test(text)
  ) {
    const chNum = extractChapterNum(text);
    const chId = chNum ? (`ch${chNum}` as ChapterId) : undefined;
    return {
      handled: true,
      instant: true,
      action: { type: 'lab', chapterId: chId },
      reply: chNum
        ? isBmInput
          ? `Membuka Makmal Interaktif Bab ${chNum}.`
          : `Opening Chapter ${chNum} Interactive Lab.`
        : isBmInput
          ? 'Membuka Makmal Interaktif.'
          : 'Opening Interactive Lab.',
    };
  }

  // Quiz (check before plain chapter command so "Open Chapter 2 Quiz" goes to Quiz!)
  if (
    /\b(open|go to|go|start|take|show|buka|pergi ke|mula|ambil)?\s*(the\s*)?(chapter\s*\S+\s*|bab\s*\S+\s*)?(quiz|quizzes|kuiz)\b/i.test(
      text,
    ) &&
    !/\b(what is|how|why|explain|apa itu|terangkan|kenapa|bagaimana)\b/i.test(text)
  ) {
    const chNum = extractChapterNum(text);
    const chId = chNum ? (`ch${chNum}` as ChapterId) : undefined;
    return {
      handled: true,
      instant: true,
      action: { type: 'quiz', chapterId: chId },
      reply: chNum
        ? isBmInput
          ? `Membuka Kuiz Bab ${chNum}.`
          : `Opening Chapter ${chNum} Quiz.`
        : isBmInput
          ? 'Membuka Kuiz.'
          : 'Opening Quiz.',
    };
  }

  // Homepage
  if (
    /\b(homepage|home page|main page|halaman utama|laman utama|buka utama|pergi ke utama|ke utama)\b/i.test(
      text,
    ) ||
    /\b(go|back|take me|navigate|return)?\s*(back\s*)?(to\s*)?home\b/i.test(text) ||
    /^(home|utama)$/i.test(text)
  ) {
    return {
      handled: true,
      instant: true,
      action: { type: 'home' },
      reply: isBmInput ? 'Membuka Halaman Utama.' : 'Going to Home.',
    };
  }

  // Cover Page
  if (
    /\b(cover page|book cover|open cover|go to cover|halaman kulit|muka depan|buka muka depan|ke muka depan)\b/i.test(
      text,
    ) ||
    /^cover$/i.test(text)
  ) {
    return {
      handled: true,
      instant: true,
      action: { type: 'cover' },
      reply: isBmInput ? 'Membuka Muka Depan.' : 'Opening Cover Page.',
    };
  }

  // Scoreboard
  if (
    /\b(scoreboard|score board|leaderboard|my score|my scores|scores|badges|papan skor|markah saya|skor saya|markah|skor|lencana)\b/i.test(
      text,
    ) &&
    !/\b(what is|how|explain|apa|bagaimana|terangkan)\b/i.test(text)
  ) {
    return {
      handled: true,
      instant: true,
      action: { type: 'scoreboard' },
      reply: isBmInput ? 'Membuka Papan Skor.' : 'Opening Scoreboard.',
    };
  }

  // Next / Previous Chapter
  if (/\b(next chapter|bab seterusnya|bab berikutnya)\b/i.test(text)) {
    return {
      handled: true,
      instant: true,
      action: { type: 'next_chapter' },
      reply: isBmInput ? 'Ke bab seterusnya.' : 'Opening next chapter.',
    };
  }
  if (/\b(previous chapter|prev chapter|last chapter|bab sebelumnya)\b/i.test(text)) {
    return {
      handled: true,
      instant: true,
      action: { type: 'prev_chapter' },
      reply: isBmInput ? 'Ke bab sebelumnya.' : 'Opening previous chapter.',
    };
  }

  // Next / Previous Lesson
  if (/\b(next lesson|next topic|pelajaran seterusnya|pelajaran berikutnya)\b/i.test(text)) {
    return {
      handled: true,
      instant: true,
      action: { type: 'next_lesson' },
      reply: isBmInput ? 'Ke pelajaran seterusnya.' : 'Opening next lesson.',
    };
  }
  if (/\b(previous lesson|prev lesson|pelajaran sebelumnya)\b/i.test(text)) {
    return {
      handled: true,
      instant: true,
      action: { type: 'prev_lesson' },
      reply: isBmInput ? 'Ke pelajaran sebelumnya.' : 'Opening previous lesson.',
    };
  }

  // Open Chapter 1–5 (digits or spoken words, flexible command verbs, or bare "Chapter 1" / "Bab 1")
  const directChapterIntent =
    /\b(?:open|go to|go|show|switch to|take me to|navigate to|view|buka|pergi ke|tunjuk|masuk|ke)\s*(?:the\s*)?(?:chapter|bab|ch)\b/i.test(
      text,
    ) ||
    new RegExp(`^(?:chapter|bab|ch)\\s*${CHAPTER_NUMBER_PATTERN}$`, 'i').test(text);

  if (directChapterIntent) {
    const chNum = extractChapterNum(text);
    if (chNum) {
      return {
        handled: true,
        instant: true,
        action: { type: 'chapter', chapterId: `ch${chNum}` as ChapterId },
        reply: isBmInput ? `Membuka Bab ${chNum}.` : `Opening Chapter ${chNum}.`,
      };
    }
  }

  return { handled: false };
}
