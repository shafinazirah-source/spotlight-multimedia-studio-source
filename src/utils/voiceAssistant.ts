import {
  getLockedBrowserVoice,
  getVoiceCacheKey,
  OLD_TTS_CACHE_NAMES,
  PERSISTENT_TTS_CACHE_NAME,
  saveLockedBrowserVoice,
  VOICE_PROFILES,
  type VoiceLangKey,
} from './voiceConfig';

export type VoiceStatus = 'idle' | 'loading' | 'playing' | 'paused';

export type VoiceNotice = 'rateLimited' | 'noMalayVoice' | 'autoplayBlocked' | 'playbackFailed' | null;

export interface VoiceSnapshot {
  activeKey: string | null;
  status: VoiceStatus;
  mode: 'gemini' | 'browser' | null;
  notice?: VoiceNotice;
  noticeKey?: string | null;
}

type VoiceListener = (snapshot: VoiceSnapshot) => void;

// Single reusable pre-unlocked <audio> element so iPad / iPhone / Android Safari/Chrome
// allow automatic BUNGA voice replies after the user's first gesture.
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
let sharedAudioEl: HTMLAudioElement | null = null;
let audioUnlocked = false;

let currentAudioEl: HTMLAudioElement | null = null;
let currentBlobUrl: string | null = null;
let currentMode: 'gemini' | 'browser' | null = null;
let currentStatus: VoiceStatus = 'idle';
let currentActiveKey: string | null = null;
let currentOnEnd: (() => void) | null = null;
let activeSessionId = 0;

// Chunked Web Speech API state so long texts never freeze and respect natural punctuation pauses
interface SpeechSegment {
  text: string;
  pauseAfterMs: number;
  isQuestion: boolean;
}
let browserChunks: SpeechSegment[] = [];
let browserChunkIndex = 0;
let browserUtterancePaused = false;
let browserSpeakTimer: number | null = null;
let browserKeepAliveTimer: number | null = null;
let browserWatchdogTimer: number | null = null;
let browserIsMalay = false;
let browserBungaSlowMode = false;
let browserVolume = 0.9;
let browserVoicesSnapshot: SpeechSynthesisVoice[] = [];

let currentNotice: VoiceNotice = null;
let currentNoticeKey: string | null = null;
let noticeTimer: number | null = null;

// Client-side TTS cache & per-language cooldown so replays are instant and one language never disrupts the other
const CLIENT_TTS_CACHE_LIMIT = 180;
const clientTtsCache = new Map<string, { audioBase64: string; mimeType: string }>();
const inFlightTts = new Map<
  string,
  Promise<{ audioBase64: string; mimeType: string } | { rateLimited?: boolean; retryAfterSec?: number } | null>
>();
const clientTtsCooldownUntil: Record<VoiceLangKey, number> = {
  ms: 0,
  en: 0,
};

let staleCacheCleaned = false;
function cleanupOldPersistentCaches(): void {
  if (staleCacheCleaned || typeof window === 'undefined' || !('caches' in window)) return;
  staleCacheCleaned = true;
  for (const oldName of OLD_TTS_CACHE_NAMES) {
    void window.caches.delete(oldName).catch(() => {
      // Ignore cleanup errors in private mode
    });
  }
}
cleanupOldPersistentCaches();

function makePersistentCacheUrl(cacheKey: string): string {
  // Safe synthetic URL scoped to current origin for browser Cache API lookup
  return `${window.location.origin}/__tts_cache__/${encodeURIComponent(cacheKey.slice(0, 220))}_${cacheKey.length}`;
}

async function readPersistentTtsCache(
  cacheKey: string,
): Promise<{ audioBase64: string; mimeType: string } | null> {
  if (typeof window === 'undefined' || !('caches' in window)) return null;
  try {
    const cache = await window.caches.open(PERSISTENT_TTS_CACHE_NAME);
    const hit = await cache.match(makePersistentCacheUrl(cacheKey));
    if (!hit) return null;
    const json = (await hit.json()) as { audioBase64?: string; mimeType?: string };
    if (json?.audioBase64) {
      return { audioBase64: json.audioBase64, mimeType: json.mimeType || 'audio/wav' };
    }
  } catch {
    // Ignore storage errors (private mode, restricted iframes)
  }
  return null;
}

function writePersistentTtsCache(
  cacheKey: string,
  payload: { audioBase64: string; mimeType: string },
): void {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  void window.caches
    .open(PERSISTENT_TTS_CACHE_NAME)
    .then((cache) =>
      cache.put(
        makePersistentCacheUrl(cacheKey),
        new Response(JSON.stringify(payload), {
          headers: { 'Content-Type': 'application/json' },
        }),
      ),
    )
    .catch(() => {
      // Ignore quota/private-mode errors
    });
}

function isIosLikeBrowser(): boolean {
  if (typeof navigator === 'undefined') return false;
  return (
    /iPad|iPhone|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

// Shared state pub/sub so every audio button stays in sync
const listeners = new Set<VoiceListener>();

export function getVoiceSnapshot(): VoiceSnapshot {
  return {
    activeKey: currentActiveKey,
    status: currentStatus,
    mode: currentMode,
    notice: currentNotice,
    noticeKey: currentNoticeKey,
  };
}

export function subscribeVoiceState(listener: VoiceListener): () => void {
  listeners.add(listener);
  listener(getVoiceSnapshot());
  return () => {
    listeners.delete(listener);
  };
}

function emitVoiceState() {
  const snap = getVoiceSnapshot();
  listeners.forEach((fn) => fn(snap));
}

function clearVoiceNotice() {
  if (noticeTimer !== null) {
    window.clearTimeout(noticeTimer);
    noticeTimer = null;
  }
  currentNotice = null;
  currentNoticeKey = null;
}

function setVoiceNotice(notice: VoiceNotice, key: string | null) {
  if (noticeTimer !== null) {
    window.clearTimeout(noticeTimer);
    noticeTimer = null;
  }
  currentNotice = notice;
  currentNoticeKey = notice ? key : null;
  emitVoiceState();
  if (notice && typeof window !== 'undefined') {
    noticeTimer = window.setTimeout(() => {
      noticeTimer = null;
      currentNotice = null;
      currentNoticeKey = null;
      emitVoiceState();
    }, 5000);
  }
}

function setVoiceState(
  nextStatus: VoiceStatus,
  nextKey: string | null = currentActiveKey,
  nextMode: 'gemini' | 'browser' | null = currentMode,
) {
  currentStatus = nextStatus;
  currentActiveKey = nextStatus === 'idle' ? null : nextKey;
  currentMode = nextStatus === 'idle' ? null : nextMode;
  if (nextStatus === 'loading' || nextStatus === 'playing') {
    if (noticeTimer !== null) {
      window.clearTimeout(noticeTimer);
      noticeTimer = null;
    }
    currentNotice = null;
    currentNoticeKey = null;
  }
  emitVoiceState();
}

function getSharedAudioEl(): HTMLAudioElement {
  if (!sharedAudioEl) {
    const el = new Audio();
    el.preload = 'auto';
    (el as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
    el.setAttribute('playsinline', 'true');
    el.setAttribute('webkit-playsinline', 'true');
    sharedAudioEl = el;
  }
  return sharedAudioEl;
}

/**
 * Call synchronously inside any user click/tap handler (especially first tap on iPad/mobile)
 * to unlock both HTMLAudioElement and Web SpeechSynthesis for automatic future playback.
 */
export function unlockAudioPlayback(): void {
  if (typeof window === 'undefined') return;
  if (!audioUnlocked) {
    try {
      const el = getSharedAudioEl();
      // Only play silent unlock blip if nothing real is currently playing
      if (currentStatus === 'idle' && el.paused) {
        const prevVol = el.volume;
        el.volume = 0;
        el.src = SILENT_WAV_DATA_URI;
        const p = el.play();
        if (p && typeof p.then === 'function') {
          void p
            .then(() => {
              if (currentStatus === 'idle') {
                el.pause();
                el.volume = prevVol || 0.9;
              }
              audioUnlocked = true;
            })
            .catch(() => {
              el.volume = prevVol || 0.9;
            });
        } else {
          el.volume = prevVol || 0.9;
          audioUnlocked = true;
        }
      }
    } catch {
      // ignore unlock errors
    }
  }
  // Prime speechSynthesis voices list on iPad / Safari / Chrome
  if ('speechSynthesis' in window) {
    try {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) cachedBrowserVoices = list;
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {
      // ignore synth unlock errors
    }
  }
}

function cleanupAudioElement() {
  if (currentAudioEl) {
    currentAudioEl.onended = null;
    currentAudioEl.onerror = null;
    currentAudioEl.onplaying = null;
    try {
      currentAudioEl.pause();
      if (currentAudioEl !== sharedAudioEl) {
        currentAudioEl.removeAttribute('src');
        currentAudioEl.load();
      } else {
        currentAudioEl.currentTime = 0;
      }
    } catch {
      // ignore element teardown errors
    }
    currentAudioEl = null;
  }
  if (currentBlobUrl) {
    try {
      URL.revokeObjectURL(currentBlobUrl);
    } catch {
      // ignore revoke errors
    }
    currentBlobUrl = null;
  }
}

function clearBrowserTimers() {
  if (browserSpeakTimer !== null) {
    window.clearTimeout(browserSpeakTimer);
    browserSpeakTimer = null;
  }
  if (browserKeepAliveTimer !== null) {
    window.clearInterval(browserKeepAliveTimer);
    browserKeepAliveTimer = null;
  }
  if (browserWatchdogTimer !== null) {
    window.clearTimeout(browserWatchdogTimer);
    browserWatchdogTimer = null;
  }
}

function startBrowserKeepAlive(sessionId: number) {
  if (browserKeepAliveTimer !== null) {
    window.clearInterval(browserKeepAliveTimer);
    browserKeepAliveTimer = null;
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || isIosLikeBrowser()) {
    return;
  }
  // Prevents Chromium from silently freezing speechSynthesis after ~14 seconds
  browserKeepAliveTimer = window.setInterval(() => {
    if (sessionId !== activeSessionId || browserUtterancePaused) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      try {
        window.speechSynthesis.pause();
        window.speechSynthesis.resume();
      } catch {
        // ignore keepalive errors
      }
    }
  }, 8500);
}

export function stopVoicePlayback() {
  activeSessionId += 1;
  currentOnEnd = null;
  browserChunks = [];
  browserChunkIndex = 0;
  browserUtterancePaused = false;
  clearBrowserTimers();
  cleanupAudioElement();

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending || window.speechSynthesis.paused) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignore synth cancel errors
    }
  }

  clearVoiceNotice();
  if (currentStatus !== 'idle' || currentActiveKey !== null || currentMode !== null) {
    setVoiceState('idle', null, null);
  }
}

export function pauseVoicePlayback(): boolean {
  if (currentMode === 'gemini' && currentAudioEl && !currentAudioEl.paused) {
    currentAudioEl.pause();
    setVoiceState('paused', currentActiveKey, 'gemini');
    return true;
  }
  if (
    currentMode === 'browser' &&
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    (window.speechSynthesis.speaking || browserSpeakTimer !== null) &&
    !browserUtterancePaused
  ) {
    clearBrowserTimers();
    browserUtterancePaused = true;
    try {
      window.speechSynthesis.pause();
    } catch {
      // ignore
    }
    setVoiceState('paused', currentActiveKey, 'browser');
    return true;
  }
  return false;
}

export function resumeVoicePlayback(): boolean {
  if (currentMode === 'gemini' && currentAudioEl && currentAudioEl.paused) {
    setVoiceState('playing', currentActiveKey, 'gemini');
    void currentAudioEl.play().catch(() => {
      stopVoicePlayback();
    });
    return true;
  }
  if (
    currentMode === 'browser' &&
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    (window.speechSynthesis.paused || browserUtterancePaused)
  ) {
    browserUtterancePaused = false;
    setVoiceState('playing', currentActiveKey, 'browser');
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      } else if (browserChunkIndex < browserChunks.length) {
        speakNextBrowserChunk(activeSessionId);
      }
    } catch {
      if (browserChunkIndex < browserChunks.length) {
        speakNextBrowserChunk(activeSessionId);
      }
    }
    return true;
  }
  return false;
}

// Preload Web Speech API voices as soon as the browser populates them
let cachedBrowserVoices: SpeechSynthesisVoice[] = [];
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const refreshVoices = () => {
    const list = window.speechSynthesis.getVoices();
    if (list.length > 0) {
      cachedBrowserVoices = list;
    }
  };
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
}

const DISTINCTIVE_MALAY_WORDS = new Set([
  'yang', 'dan', 'dengan', 'untuk', 'adalah', 'ialah', 'merupakan', 'sebagai', 'boleh',
  'saya', 'anda', 'kita', 'kami', 'mereka', 'ini', 'itu', 'dalam', 'pada', 'akan', 'juga',
  'tidak', 'tak', 'bukan', 'belum', 'sudah', 'telah', 'sedang', 'kerana', 'supaya', 'lebih',
  'mudah', 'antara', 'seperti', 'oleh', 'daripada', 'kepada', 'atau', 'tetapi', 'tapi',
  'semua', 'setiap', 'apa', 'bagaimana', 'mengapa', 'kenapa', 'bila', 'siapa', 'mana',
  'sila', 'mari', 'jom', 'terangkan', 'buka', 'bab', 'pelajaran', 'kembali', 'halaman',
  'laman', 'utama', 'kuiz', 'papan', 'skor', 'pengguna', 'perisian', 'reka', 'bentuk',
  'imej', 'teks', 'suara', 'penerangan', 'terima', 'kasih', 'selamat', 'datang', 'hari',
  'mari', 'cuba', 'lihat', 'belajar', 'tentang', 'bersama', 'sebelum', 'selepas', 'maksud',
  'contoh', 'langkah', 'penting', 'cara', 'fungsi', 'tujuan', 'boleh', 'perlu', 'hendak',
  'supaya', 'bahawa', 'hanya', 'sahaja', 'lagi', 'pula', 'sekali', 'bagus', 'hebat', 'tepat',
  'betul', 'salah', 'soalan', 'jawapan', 'nota', 'buku', 'teks', 'aktiviti', 'latihan',
]);

const DISTINCTIVE_ENGLISH_WORDS = new Set([
  'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'this', 'that', 'these', 'those',
  'with', 'from', 'for', 'and', 'but', 'not', 'you', 'your', 'we', 'our', 'they', 'their',
  'can', 'will', 'would', 'should', 'could', 'have', 'has', 'had', 'do', 'does', 'did',
  'how', 'what', 'why', 'when', 'where', 'which', 'who', 'into', 'about', 'together',
  'welcome', 'today', 'learn', 'learning', 'going', 'explore', 'chapter', 'lesson', 'page',
  'click', 'use', 'using', 'helps', 'help', 'shows', 'show', 'makes', 'make', 'let', 'lets',
  'here', 'there', 'now', 'next', 'first', 'then', 'also', 'very', 'good', 'great', 'easy',
  'simple', 'important', 'example', 'software', 'text', 'image', 'audio', 'video', 'sound',
  'design', 'layout', 'create', 'editing', 'publication', 'quiz', 'answer', 'question',
  'please', 'thank', 'thanks', 'hello', 'hi', 'hey', 'because', 'while', 'between', 'under',
]);

export function detectTextLanguage(text: string): 'ms' | 'en' {
  const words = text
    .toLowerCase()
    .replace(/['’]/g, '')
    .match(/[a-z]+/g);
  if (!words || words.length === 0) return 'en';

  let msScore = 0;
  let enScore = 0;
  for (const w of words) {
    if (DISTINCTIVE_MALAY_WORDS.has(w)) msScore += 1;
    if (DISTINCTIVE_ENGLISH_WORDS.has(w)) enScore += 1;
  }

  if (msScore === 0 && enScore === 0) return 'en';
  if (msScore > enScore) return 'ms';
  return 'en';
}

export function detectMalayText(text: string): boolean {
  return detectTextLanguage(text) === 'ms';
}

const MALE_OR_ROBOT_VOICE_PATTERN =
  /(?:^|[^a-z])(osman|male|man|boy|guy|father|grandpa|david|mark|daniel|george|james|ryan|christopher|andrew|eric|roger|steffan|alex|fred|aaron|thomas|arthur|oliver|william|rishi|albert|ralph|jorge|diego|carlos|bruce|junior|eddy|reed|rocko|jacques|tom|nathan|evan|lee|liam|noah|brian|matthew|joey|justin|russell|peter|paul|john|luke|ben|bob|rich|davis|tony|jason|jacob|brandon|connor|wayne|mitchell|ravi|prabhat|shaun|richard|sean|henry|sam|hazim|farid|aiman|msd|espeak|compact|festival|robot|eloquence|speech-dispatcher)(?:$|[^a-z])/i;

const FEMALE_VOICE_PATTERN =
  /(?:^|[^a-z])(yasmin|amira|siti|hana|nur|aisyah|farah|puteri|wanita|perempuan|female|woman|mse|msc|aria|jenny|sonia|libby|maisie|natasha|clara|molly|neerja|ava|emma|michelle|ana|steffi|zira|hazel|susan|catherine|linda|heather|heera|samantha|victoria|karen|fiona|moira|tessa|veena|allison|serena|kate|nicky|kathy|shelley|sandy|flo|grandma|sara|sarah|olivia|chloe|emily|joanna|kendra|kimberly|salli|ivy|amy|nicole|zoe|nora|maya|elena|sophia|bella|claire)(?:$|[^a-z])|google us english|google uk english female|google bahasa melayu/i;

function isMalaysianVoiceLang(langRaw: string): boolean {
  const lang = langRaw.toLowerCase().replace('_', '-');
  return lang === 'ms-my' || lang === 'ms' || lang.startsWith('ms-');
}

function isMaleOrRobotVoice(voice: SpeechSynthesisVoice): boolean {
  return MALE_OR_ROBOT_VOICE_PATTERN.test(voice.name.toLowerCase());
}

function isConfirmedFemaleVoice(voice: SpeechSynthesisVoice): boolean {
  return !isMaleOrRobotVoice(voice) && FEMALE_VOICE_PATTERN.test(voice.name.toLowerCase());
}

function scoreNaturalVoice(voice: SpeechSynthesisVoice, isMalay: boolean): number {
  const name = voice.name.toLowerCase();
  const lang = voice.lang.toLowerCase().replace('_', '-');
  let score = 0;

  if (isMaleOrRobotVoice(voice)) {
    return -500;
  }

  if (isMalay) {
    // Strictly accept Malaysian Bahasa Melayu (ms-MY / ms). NEVER accept Indonesian (id / id-ID)
    if (lang.startsWith('id')) return -500;
    if (lang === 'ms-my') score += 220;
    else if (lang === 'ms' || lang.startsWith('ms-')) score += 150;
    else return -500;

    if (isConfirmedFemaleVoice(voice)) score += 190;
    if (name.includes('malaysia') || name.includes('bahasa melayu')) score += 50;
  } else {
    if (!lang.startsWith('en')) return -500;
    if (lang === 'en-us') score += 95;
    else if (lang === 'en-gb') score += 90;
    else if (lang === 'en-au') score += 75;
    else score += 55;

    if (isConfirmedFemaleVoice(voice)) score += 230;
  }

  // Strongly prefer modern neural/enhanced human voices over legacy robotic voices
  if (name.includes('neural')) score += 95;
  if (name.includes('natural')) score += 85;
  if (name.includes('premium')) score += 80;
  if (name.includes('enhanced')) score += 70;
  if (name.includes('online')) score += 50;
  if (name.includes('google')) score += 45;
  if (name.includes('microsoft')) score += 18;
  // Slightly deprioritize older flat compact voices if better options exist
  if (name.includes('zira') || name.includes('hazel')) score -= 12;

  return score;
}

function getAvailableVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const live = window.speechSynthesis.getVoices();
  if (live.length > 0) {
    cachedBrowserVoices = live;
    return live;
  }
  return cachedBrowserVoices;
}

async function waitForBrowserVoices(timeoutMs = 200): Promise<SpeechSynthesisVoice[]> {
  const existing = getAvailableVoices();
  if (existing.length > 0) return existing;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];

  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.speechSynthesis.removeEventListener?.('voiceschanged', onVoices);
      resolve(getAvailableVoices());
    };
    const onVoices = () => finish();
    window.speechSynthesis.addEventListener?.('voiceschanged', onVoices);
    window.setTimeout(finish, timeoutMs);
  });
}

function pickNaturalHumanVoice(
  voices: SpeechSynthesisVoice[],
  isMalay: boolean,
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const langKey: VoiceLangKey = isMalay ? 'ms' : 'en';

  // 1. Always reuse the globally locked voice for this language if still available on this device.
  //    This prevents randomly switching voices when navigating between chapters, pages, or widgets.
  const locked = getLockedBrowserVoice(langKey);
  if (locked) {
    const exactMatch = voices.find(
      (v) =>
        v.voiceURI === locked.voiceURI &&
        !isMaleOrRobotVoice(v) &&
        (isMalay ? isMalaysianVoiceLang(v.lang) && !v.lang.toLowerCase().startsWith('id') : v.lang.toLowerCase().startsWith('en')),
    );
    if (exactMatch) return exactMatch;

    const nameMatch = voices.find(
      (v) =>
        v.name === locked.name &&
        !isMaleOrRobotVoice(v) &&
        (isMalay ? isMalaysianVoiceLang(v.lang) && !v.lang.toLowerCase().startsWith('id') : v.lang.toLowerCase().startsWith('en')),
    );
    if (nameMatch) {
      saveLockedBrowserVoice(langKey, nameMatch);
      return nameMatch;
    }
  }

  // 2. First-time selection: rank available natural female voices for this language and lock the winner globally.
  const ranked = voices
    .map((voice) => ({ voice, score: scoreNaturalVoice(voice, isMalay) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (ranked.length > 0) {
    saveLockedBrowserVoice(langKey, ranked[0].voice);
    return ranked[0].voice;
  }

  if (isMalay) {
    // STRICTLY require a genuine Malaysian Bahasa Melayu (ms-MY / ms) non-male voice.
    // NEVER fall back to an English or Indonesian voice to read Bahasa Melayu text.
    const femaleMalay = voices.find(
      (v) =>
        isMalaysianVoiceLang(v.lang) &&
        !v.lang.toLowerCase().startsWith('id') &&
        isConfirmedFemaleVoice(v),
    );
    if (femaleMalay) {
      saveLockedBrowserVoice('ms', femaleMalay);
      return femaleMalay;
    }

    const nonMaleMalay = voices.find(
      (v) =>
        isMalaysianVoiceLang(v.lang) &&
        !v.lang.toLowerCase().startsWith('id') &&
        !isMaleOrRobotVoice(v),
    );
    if (nonMaleMalay) {
      saveLockedBrowserVoice('ms', nonMaleMalay);
      return nonMaleMalay;
    }
    return null;
  }

  const fallbackEn =
    voices.find((v) => v.lang.toLowerCase().startsWith('en') && isConfirmedFemaleVoice(v)) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en') && !isMaleOrRobotVoice(v)) ||
    voices.find((v) => isConfirmedFemaleVoice(v)) ||
    null;

  if (fallbackEn) {
    saveLockedBrowserVoice('en', fallbackEn);
  }
  return fallbackEn;
}

function base64ToBlobUrl(base64: string, mimeType: string): string | null {
  try {
    const binary = window.atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: mimeType || 'audio/wav' });
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

function cleanSpeechText(raw: string): string {
  return raw
    .replace(/\r\n/g, '\n')
    .replace(/[*#_`~]/g, '')
    // Convert visual separators into clear sentence breaks
    .replace(/\s*[·•|]\s*/g, '. ')
    // Remove stray duplicate dots before punctuation
    .replace(/\.\s*\./g, '.')
    // Ensure a space after sentence punctuation when stuck to next word (without breaking decimals or URLs)
    .replace(/([.!?])([A-Za-z])/g, '$1 $2')
    .replace(/,([A-Za-z])/g, ', $1')
    // Preserve paragraph breaks for real breathing pauses between sections
    .replace(/[ \t]+/g, ' ')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function splitLongClauseAtCommas(
  clause: string,
  maxLen: number,
  pauses: typeof VOICE_PROFILES.en.pauses,
): SpeechSegment[] {
  const parts = clause.split(/,\s+/);
  const out: SpeechSegment[] = [];
  let buf = '';

  const flush = (pauseAfterMs: number) => {
    const t = buf.trim();
    if (t) {
      out.push({
        text: t,
        pauseAfterMs,
        isQuestion: t.endsWith('?'),
      });
    }
    buf = '';
  };

  for (let i = 0; i < parts.length; i += 1) {
    const part = parts[i].trim();
    if (!part) continue;
    const isLast = i === parts.length - 1;
    const candidate = buf ? `${buf}, ${part}` : part;
    if (candidate.length <= maxLen) {
      buf = candidate;
    } else {
      if (buf) {
        // Brief natural comma breath pause from central profile
        flush(pauses.commaMs);
      }
      if (part.length > maxLen) {
        const words = part.split(/\s+/);
        let wBuf = '';
        for (const w of words) {
          const wCand = wBuf ? `${wBuf} ${w}` : w;
          if (wCand.length <= maxLen) {
            wBuf = wCand;
          } else {
            if (wBuf) out.push({ text: wBuf, pauseAfterMs: pauses.wordWrapMs, isQuestion: false });
            wBuf = w;
          }
        }
        buf = wBuf;
      } else {
        buf = part;
      }
    }
    if (isLast && buf) {
      const endsQuestion = buf.endsWith('?');
      flush(endsQuestion ? pauses.questionMs : pauses.sentenceMs);
    }
  }
  return out;
}

/**
 * Splits text strictly along paragraph breaks and sentence punctuation so every
 * full stop, question mark, semicolon, comma (on long lines), and paragraph break
 * receives an authentic, relaxed, human-like speaking pause from the central voice profile.
 */
function splitIntoSpeechSegments(text: string, isMalay: boolean, maxLen = 145): SpeechSegment[] {
  const { pauses } = VOICE_PROFILES[isMalay ? 'ms' : 'en'];
  const paragraphs = text.split(/\n+/).map((p) => p.trim()).filter(Boolean);
  const segments: SpeechSegment[] = [];

  for (let pIdx = 0; pIdx < paragraphs.length; pIdx += 1) {
    const para = paragraphs[pIdx];
    const isLastParagraph = pIdx === paragraphs.length - 1;
    const sentences = para.match(/[^.!?;]+[.!?;]*/g) || [para];

    for (let sIdx = 0; sIdx < sentences.length; sIdx += 1) {
      const sentence = sentences[sIdx].trim();
      if (!sentence) continue;
      const isLastInPara = sIdx === sentences.length - 1;
      const lastChar = sentence.slice(-1);
      const isQuestion = lastChar === '?';

      const basePause =
        isLastInPara && !isLastParagraph
          ? pauses.paragraphMs
          : isQuestion
            ? pauses.questionMs
            : lastChar === ';'
              ? pauses.semicolonMs
              : pauses.sentenceMs;

      if (sentence.length > maxLen && sentence.includes(', ')) {
        const subSegs = splitLongClauseAtCommas(sentence, maxLen, pauses);
        if (subSegs.length > 0) {
          subSegs[subSegs.length - 1].pauseAfterMs = basePause;
          subSegs[subSegs.length - 1].isQuestion = isQuestion;
          segments.push(...subSegs);
          continue;
        }
      }

      segments.push({
        text: sentence,
        pauseAfterMs: isLastInPara && isLastParagraph ? 0 : basePause,
        isQuestion,
      });
    }
  }

  return segments.length > 0 ? segments : [{ text, pauseAfterMs: 0, isQuestion: text.endsWith('?') }];
}

function finishSession(sessionId: number) {
  if (sessionId !== activeSessionId) return;
  const cb = currentOnEnd;
  currentOnEnd = null;
  browserChunks = [];
  browserChunkIndex = 0;
  browserUtterancePaused = false;
  clearBrowserTimers();
  cleanupAudioElement();
  setVoiceState('idle', null, null);
  cb?.();
}

function playAudioPayload(
  payload: { audioBase64: string; mimeType: string },
  cleanText: string,
  isMalay: boolean,
  sessionId: number,
  options?: {
    key?: string;
    volume?: number;
    onFallbackNotice?: (
      mode: 'gemini' | 'browser' | 'unavailable',
      reason?: 'rateLimited' | 'noMalayVoice' | 'autoplayBlocked' | 'playbackFailed',
    ) => void;
    disableBrowserFallback?: boolean;
  },
  triedDataUri = false,
) {
  cleanupAudioElement();
  const mime = payload.mimeType || 'audio/wav';
  const blobUrl = triedDataUri ? null : base64ToBlobUrl(payload.audioBase64, mime);
  const src = blobUrl || `data:${mime};base64,${payload.audioBase64}`;
  if (blobUrl) currentBlobUrl = blobUrl;

  const audio = getSharedAudioEl();
  audio.preload = 'auto';
  audio.muted = false;
  audio.volume = Math.max(0.05, Math.min(1, options?.volume ?? 0.9));
  audio.src = src;
  audio.currentTime = 0;
  currentAudioEl = audio;
  setVoiceState('playing', options?.key ?? currentActiveKey, 'gemini');
  options?.onFallbackNotice?.('gemini');

  const retryWithDataOrFallback = () => {
    if (sessionId !== activeSessionId) return;
    if (!triedDataUri && blobUrl) {
      playAudioPayload(payload, cleanText, isMalay, sessionId, options, true);
      return;
    }
    cleanupAudioElement();
    if (options?.disableBrowserFallback) {
      const cb = currentOnEnd;
      currentOnEnd = null;
      setVoiceState('idle', null, null);
      setVoiceNotice('playbackFailed', options?.key ?? null);
      options?.onFallbackNotice?.('unavailable', 'playbackFailed');
      cb?.();
      return;
    }
    void speakWithBrowserFallback(cleanText, isMalay, sessionId, options, 'playbackFailed');
  };

  audio.onended = () => {
    finishSession(sessionId);
  };
  audio.onerror = () => {
    retryWithDataOrFallback();
  };
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise
      .then(() => {
        audioUnlocked = true;
      })
      .catch((err: unknown) => {
        if (sessionId !== activeSessionId) return;
        const errName = String((err as { name?: string })?.name || '');
        if (errName === 'NotAllowedError') {
          cleanupAudioElement();
          const cb = currentOnEnd;
          currentOnEnd = null;
          setVoiceState('idle', null, null);
          setVoiceNotice('autoplayBlocked', options?.key ?? null);
          options?.onFallbackNotice?.('unavailable', 'autoplayBlocked');
          cb?.();
          return;
        }
        retryWithDataOrFallback();
      });
  }
}

function speakNextBrowserChunk(sessionId: number) {
  if (sessionId !== activeSessionId || browserUtterancePaused) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    finishSession(sessionId);
    return;
  }

  if (browserChunkIndex >= browserChunks.length) {
    finishSession(sessionId);
    return;
  }

  const profile = VOICE_PROFILES[browserIsMalay ? 'ms' : 'en'];
  const segment = browserChunks[browserChunkIndex];
  const utterance = new SpeechSynthesisUtterance(segment.text);
  const naturalVoice = pickNaturalHumanVoice(browserVoicesSnapshot, browserIsMalay);

  if (naturalVoice) {
    utterance.voice = naturalVoice;
    utterance.lang =
      browserIsMalay && isMalaysianVoiceLang(naturalVoice.lang)
        ? 'ms-MY'
        : naturalVoice.lang || profile.langCode;
    // Keep the locked voice natural and conversational, lifting gently for questions
    const basePitch = isConfirmedFemaleVoice(naturalVoice)
      ? profile.femalePitch
      : profile.neutralPitch;
    utterance.pitch = segment.isQuestion ? basePitch + profile.questionPitchLift : basePitch;
  } else {
    utterance.lang = profile.langCode;
    utterance.pitch = segment.isQuestion
      ? profile.neutralPitch + profile.questionPitchLift
      : profile.neutralPitch;
  }

  // Gentle conversational cadence variation so sentences do not sound flat or monotonous.
  // When BUNGA mode is active, keep delivery slightly slower, clearer, and more patient.
  const isShortConversational = segment.text.length <= 36;
  const isLongExplanation = segment.text.length >= 115;
  const rateDelta = isShortConversational ? 0.015 : isLongExplanation ? -0.025 : 0;
  const baseRate = browserBungaSlowMode ? Math.min(profile.baseRate, 0.85) : profile.baseRate;
  utterance.rate = Math.max(0.78, Math.min(0.98, baseRate + rateDelta));
  utterance.volume = Math.max(0, Math.min(1, browserVolume));

  let handled = false;
  const advance = () => {
    if (handled || sessionId !== activeSessionId || browserUtterancePaused) return;
    handled = true;
    if (browserWatchdogTimer !== null) {
      window.clearTimeout(browserWatchdogTimer);
      browserWatchdogTimer = null;
    }
    browserChunkIndex += 1;
    if (browserChunkIndex < browserChunks.length) {
      const pauseExtra = browserBungaSlowMode ? 90 : 0;
      const pauseMs = Math.max(140, (segment.pauseAfterMs || 340) + pauseExtra);
      browserSpeakTimer = window.setTimeout(() => {
        browserSpeakTimer = null;
        speakNextBrowserChunk(sessionId);
      }, pauseMs);
    } else {
      finishSession(sessionId);
    }
  };

  utterance.onend = advance;
  utterance.onerror = (ev) => {
    // 'interrupted' or 'canceled' happens when user stops/switches — do not auto-advance
    if (ev?.error === 'interrupted' || ev?.error === 'canceled') return;
    advance();
  };

  // Safety watchdog so a silently dropped onend never leaves any button stuck playing/loading
  if (browserWatchdogTimer !== null) {
    window.clearTimeout(browserWatchdogTimer);
  }
  const maxChunkMs = Math.max(6500, segment.text.length * 165 + 4500);
  browserWatchdogTimer = window.setTimeout(() => {
    browserWatchdogTimer = null;
    if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
      advance();
    }
  }, maxChunkMs);

  try {
    window.speechSynthesis.speak(utterance);
  } catch {
    advance();
  }
}

async function speakWithBrowserFallback(
  text: string,
  isMalay: boolean,
  sessionId: number,
  options?: {
    key?: string;
    volume?: number;
    styleMode?: 'bunga';
    onFallbackNotice?: (
      mode: 'gemini' | 'browser' | 'unavailable',
      reason?: 'rateLimited' | 'noMalayVoice' | 'autoplayBlocked' | 'playbackFailed',
    ) => void;
  },
  fallbackReason: 'rateLimited' | 'noMalayVoice' | 'playbackFailed' = 'noMalayVoice',
) {
  if (sessionId !== activeSessionId) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    const cb = currentOnEnd;
    currentOnEnd = null;
    setVoiceState('idle', null, null);
    setVoiceNotice(fallbackReason, options?.key ?? null);
    options?.onFallbackNotice?.('unavailable', fallbackReason);
    cb?.();
    return;
  }

  const syncVoices = getAvailableVoices();
  const voices = syncVoices.length > 0 ? syncVoices : await waitForBrowserVoices(220);
  if (sessionId !== activeSessionId) return;

  // For Bahasa Melayu, NEVER play a fake English or Indonesian browser voice!
  // Only play browser speech if a genuine Malaysian (ms-MY / ms) non-male voice is actually installed.
  if (isMalay) {
    const malayVoice = pickNaturalHumanVoice(voices, true);
    if (!malayVoice) {
      const cb = currentOnEnd;
      currentOnEnd = null;
      cleanupAudioElement();
      setVoiceState('idle', null, null);
      setVoiceNotice(fallbackReason, options?.key ?? null);
      options?.onFallbackNotice?.('unavailable', fallbackReason);
      cb?.();
      return;
    }
  }

  browserVoicesSnapshot = voices;
  browserIsMalay = isMalay;
  browserBungaSlowMode = options?.styleMode === 'bunga';
  browserVolume = Math.max(0.05, Math.min(1, options?.volume ?? 0.9));
  browserChunks = splitIntoSpeechSegments(text, isMalay, browserBungaSlowMode ? 120 : 145);
  browserChunkIndex = 0;
  browserUtterancePaused = false;

  setVoiceState('playing', options?.key ?? currentActiveKey, 'browser');
  options?.onFallbackNotice?.('browser');
  startBrowserKeepAlive(sessionId);

  // Avoid Chromium bug where speaking on the same tick as cancel() silently drops audio
  if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
    window.speechSynthesis.cancel();
    browserSpeakTimer = window.setTimeout(() => {
      browserSpeakTimer = null;
      speakNextBrowserChunk(sessionId);
    }, 25);
  } else {
    speakNextBrowserChunk(sessionId);
  }
}

export interface SpeakOptions {
  key?: string;
  volume?: number;
  languageHint?: 'en' | 'ms' | 'auto';
  preferInstant?: boolean;
  voiceOverride?: 'Aoede';
  styleMode?: 'bunga';
  disableBrowserFallback?: boolean;
  onStart?: () => void;
  onEnd?: () => void;
  onFallbackNotice?: (
    mode: 'gemini' | 'browser' | 'unavailable',
    reason?: 'rateLimited' | 'noMalayVoice' | 'autoplayBlocked' | 'playbackFailed',
  ) => void;
}

export async function speakTextWithBunga(
  text: string,
  options?: SpeakOptions,
): Promise<void> {
  stopVoicePlayback();
  const sessionId = activeSessionId;

  const cleanText = cleanSpeechText(text);
  if (!cleanText) {
    options?.onEnd?.();
    return;
  }

  const key = options?.key ?? cleanText.slice(0, 48);
  currentOnEnd = options?.onEnd ?? null;

  const langKey: VoiceLangKey =
    options?.languageHint === 'ms'
      ? 'ms'
      : options?.languageHint === 'en'
        ? 'en'
        : detectTextLanguage(cleanText);
  const isMalay = langKey === 'ms';
  const profile = VOICE_PROFILES[langKey];
  const targetVoice = options?.voiceOverride ?? profile.studioVoice;
  const styleMode = options?.styleMode;
  const cacheKey = styleMode
    ? `${profile.langCode}|${targetVoice}|${styleMode}-v8|${cleanText}`
    : getVoiceCacheKey(langKey, cleanText);

  options?.onStart?.();

  // 1. Play cached studio audio synchronously (0ms memory hit, exact same voice everywhere!)
  const cached = clientTtsCache.get(cacheKey);
  if (cached) {
    playAudioPayload(cached, cleanText, isMalay, sessionId, { ...options, key });
    return;
  }

  // 2. Check persistent browser Cache API (~2ms hit across page refreshes & chapters)
  const persisted = await readPersistentTtsCache(cacheKey);
  if (sessionId !== activeSessionId) return;
  if (persisted) {
    if (clientTtsCache.size >= CLIENT_TTS_CACHE_LIMIT) {
      const oldest = clientTtsCache.keys().next().value;
      if (oldest) clientTtsCache.delete(oldest);
    }
    clientTtsCache.set(cacheKey, persisted);
    playAudioPayload(persisted, cleanText, isMalay, sessionId, { ...options, key });
    return;
  }

  // 3. Only use the single globally locked local fallback voice for THIS language if its
  //    studio TTS endpoint is currently in rate-limit cooldown. Never randomly swap voices
  //    between pages, widgets, buttons, or long vs. short explanations.
  const inCooldown = Date.now() < clientTtsCooldownUntil[langKey];
  if (inCooldown) {
    if (options?.disableBrowserFallback) {
      const cb = currentOnEnd;
      currentOnEnd = null;
      cleanupAudioElement();
      setVoiceState('idle', null, null);
      setVoiceNotice('rateLimited', key);
      options?.onFallbackNotice?.('unavailable', 'rateLimited');
      cb?.();
      return;
    }
    await speakWithBrowserFallback(cleanText, isMalay, sessionId, { ...options, key }, 'rateLimited');
    return;
  }

  // 4. Call central studio TTS (/api/ai/tts) with its own independent timeout so shared
  //    in-flight fetches never get aborted out from under another button.
  setVoiceState('loading', key, null);

  let pendingPromise = inFlightTts.get(cacheKey);
  if (!pendingPromise) {
    const fetchTtsOnce = async (): Promise<
      { audioBase64: string; mimeType: string } | { rateLimited?: boolean; retryAfterSec?: number } | null
    > => {
      const reqController = new AbortController();
      const timeoutMs = isMalay ? 24000 : 22000;
      const reqTimer = window.setTimeout(() => reqController.abort(), timeoutMs);
      try {
        const res = await fetch('/api/ai/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: reqController.signal,
          body: JSON.stringify({
            text: cleanText,
            voice: targetVoice,
            language: profile.langCode,
            ...(styleMode ? { styleMode } : {}),
          }),
        });
        if (res.status === 429) {
          clientTtsCooldownUntil[langKey] = Date.now() + 25_000;
          return { rateLimited: true, retryAfterSec: 25 };
        }
        if (!res.ok) return null;
        const data = (await res.json()) as {
          audioBase64?: string;
          mimeType?: string;
          fallback?: string;
          rateLimited?: boolean;
          retryAfterSec?: number;
        };
        if (data.rateLimited) {
          const waitSec = Math.max(5, Math.min(60, data.retryAfterSec ?? 20));
          clientTtsCooldownUntil[langKey] = Date.now() + waitSec * 1000;
          return { rateLimited: true, retryAfterSec: waitSec };
        }
        if (data.audioBase64) {
          const payload = {
            audioBase64: data.audioBase64,
            mimeType: data.mimeType || 'audio/wav',
          };
          if (clientTtsCache.size >= CLIENT_TTS_CACHE_LIMIT) {
            const oldest = clientTtsCache.keys().next().value;
            if (oldest) clientTtsCache.delete(oldest);
          }
          clientTtsCache.set(cacheKey, payload);
          writePersistentTtsCache(cacheKey, payload);
          return payload;
        }
        if (data.fallback === 'browser') {
          return { rateLimited: false };
        }
        return null;
      } catch {
        return null;
      } finally {
        window.clearTimeout(reqTimer);
      }
    };

    // Automatic single retry for transient network/timeout failures (never retries on 429 or explicit fallback)
    pendingPromise = (async () => {
      const first = await fetchTtsOnce();
      if (first) return first;
      await new Promise((r) => window.setTimeout(r, 350));
      return fetchTtsOnce();
    })().finally(() => {
      inFlightTts.delete(cacheKey);
    });
    inFlightTts.set(cacheKey, pendingPromise);
  }

  const result = await pendingPromise;
  if (sessionId !== activeSessionId) return;

  if (result && 'audioBase64' in result && result.audioBase64) {
    playAudioPayload(result, cleanText, isMalay, sessionId, { ...options, key });
    return;
  }

  const fallbackReason: 'rateLimited' | 'noMalayVoice' | 'playbackFailed' =
    result && 'rateLimited' in result && result.rateLimited
      ? 'rateLimited'
      : isMalay
        ? 'noMalayVoice'
        : 'playbackFailed';

  if (options?.disableBrowserFallback) {
    const cb = currentOnEnd;
    currentOnEnd = null;
    cleanupAudioElement();
    setVoiceState('idle', null, null);
    setVoiceNotice(fallbackReason, key);
    options?.onFallbackNotice?.('unavailable', fallbackReason);
    cb?.();
    return;
  }

  await speakWithBrowserFallback(cleanText, isMalay, sessionId, { ...options, key }, fallbackReason);
}
