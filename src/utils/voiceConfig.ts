/**
 * Central global voice configuration for Spotlight Multimedia Studio.
 * Every audio feature (BUNGA AI, chapter explanations, ReadAloud buttons,
 * Flip Cards, Software Cards, Hands-On Activities, and 3D Learning Studio)
 * reads strictly from this single configuration so each language always
 * keeps one consistent voice identity, accent, tone, and speaking style.
 */

export type VoiceLangKey = 'ms' | 'en';

export interface LanguageVoiceProfile {
  /** Short language key used throughout the app. */
  key: VoiceLangKey;
  /** BCP-47 locale sent to studio TTS and browser fallback. */
  langCode: 'ms-MY' | 'en-US';
  /** Single locked Gemini studio TTS voice name for this language. */
  studioVoice: 'Zephyr' | 'Kore' | 'Aoede';
  /** Cache version bumped whenever speaking style instructions change. */
  cacheVersion: string;
  /** Relaxed, friendly conversational base speaking rate for fallback speech. */
  baseRate: number;
  /** Neutral natural pitch for confirmed female voices (no artificial chipmunk effect). */
  femalePitch: number;
  /** Slight natural lift when a voice name is not explicitly marked female. */
  neutralPitch: number;
  /** Gentle rising intonation delta for sentences ending in '?'. */
  questionPitchLift: number;
  /** Natural breathing pauses (ms) for punctuation and paragraph boundaries. */
  pauses: {
    paragraphMs: number;
    questionMs: number;
    sentenceMs: number;
    semicolonMs: number;
    commaMs: number;
    wordWrapMs: number;
  };
}

export const VOICE_PROFILES: Record<VoiceLangKey, LanguageVoiceProfile> = {
  ms: {
    key: 'ms',
    langCode: 'ms-MY',
    studioVoice: 'Aoede',
    cacheVersion: 'v6',
    baseRate: 0.88,
    femalePitch: 1.0,
    neutralPitch: 1.04,
    questionPitchLift: 0.035,
    pauses: {
      paragraphMs: 560,
      questionMs: 430,
      sentenceMs: 370,
      semicolonMs: 240,
      commaMs: 185,
      wordWrapMs: 110,
    },
  },
  en: {
    key: 'en',
    langCode: 'en-US',
    studioVoice: 'Aoede',
    cacheVersion: 'v5',
    baseRate: 0.89,
    femalePitch: 1.0,
    neutralPitch: 1.04,
    questionPitchLift: 0.035,
    pauses: {
      paragraphMs: 540,
      questionMs: 420,
      sentenceMs: 360,
      semicolonMs: 230,
      commaMs: 180,
      wordWrapMs: 110,
    },
  },
};

export const PERSISTENT_TTS_CACHE_NAME = 'spotlight-tts-v4';
export const OLD_TTS_CACHE_NAMES = ['spotlight-tts-v1', 'spotlight-tts-v2', 'spotlight-tts-v3'];

const VOICE_LOCK_STORAGE_KEY = 'spotlight_locked_voices_v1';

interface LockedBrowserVoices {
  ms?: { voiceURI: string; name: string };
  en?: { voiceURI: string; name: string };
}

let inMemoryLockedVoices: LockedBrowserVoices | null = null;

function readLockedVoices(): LockedBrowserVoices {
  if (inMemoryLockedVoices) return inMemoryLockedVoices;
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(VOICE_LOCK_STORAGE_KEY);
    if (!raw) {
      inMemoryLockedVoices = {};
      return inMemoryLockedVoices;
    }
    const parsed = JSON.parse(raw) as LockedBrowserVoices;
    inMemoryLockedVoices = {
      ...(parsed?.ms?.voiceURI ? { ms: parsed.ms } : {}),
      ...(parsed?.en?.voiceURI ? { en: parsed.en } : {}),
    };
    return inMemoryLockedVoices;
  } catch {
    inMemoryLockedVoices = {};
    return inMemoryLockedVoices;
  }
}

export function getLockedBrowserVoice(langKey: VoiceLangKey): { voiceURI: string; name: string } | null {
  const locked = readLockedVoices();
  return locked[langKey] ?? null;
}

export function saveLockedBrowserVoice(langKey: VoiceLangKey, voice: SpeechSynthesisVoice): void {
  const current = readLockedVoices();
  const next: LockedBrowserVoices = {
    ...current,
    [langKey]: {
      voiceURI: voice.voiceURI,
      name: voice.name,
    },
  };
  inMemoryLockedVoices = next;
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(VOICE_LOCK_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function getVoiceCacheKey(langKey: VoiceLangKey, cleanText: string): string {
  const profile = VOICE_PROFILES[langKey];
  return `${profile.langCode}|${profile.studioVoice}|${profile.cacheVersion}|${cleanText}`;
}
