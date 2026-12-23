import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { FLIP_CARDS } from '../data/flipCards';
import { getLocalizedFlipCard } from '../data/translationsMsExtras';
import type { ChapterTheme, FlipCardTerm } from '../types/curriculum';
import { UI_COPY, type AppLanguage } from '../utils/i18n';
import { soundFX } from '../utils/soundEffects';
import {
  pauseVoicePlayback,
  resumeVoicePlayback,
  speakTextWithBunga,
  stopVoicePlayback,
  subscribeVoiceState,
} from '../utils/voiceAssistant';

interface FlipCardsSectionProps {
  lang: AppLanguage;
  chapter: ChapterTheme;
  flippedCardIds: string[];
  audioEnabled: boolean;
  soundVolume: number;
  onToggleAudioEnabled: () => void;
  onFlipCard: (cardId: string) => void;
}

const TermIllustration: React.FC<{ type: FlipCardTerm['illustrationType']; color: string; accent: string }> = ({
  type,
  color,
  accent,
}) => {
  return (
    <svg width="64" height="52" viewBox="0 0 64 52" fill="none" aria-hidden="true">
      {type === 'screen' && (
        <>
          <rect x="8" y="6" width="48" height="32" rx="6" fill={accent} fillOpacity="0.45" stroke={color} strokeWidth="2.2" />
          <polygon points="27,15 39,22 27,29" fill={color} />
          <path d="M24 44H40M32 38V44" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {type === 'guide' && (
        <>
          <rect x="10" y="6" width="44" height="40" rx="4" fill="#F1F5F9" stroke={color} strokeWidth="1.8" />
          <rect x="16" y="12" width="32" height="28" rx="2" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.8" strokeDasharray="4 2" />
          <line x1="21" y1="20" x2="43" y2="20" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="21" y1="27" x2="36" y2="27" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {type === 'wordart' && (
        <>
          <path d="M10 34C18 16 46 16 54 34" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <circle cx="14" cy="14" r="3" fill="#FFFFFF" stroke={color} strokeWidth="1.8" />
          <circle cx="50" cy="14" r="3" fill="#FFFFFF" stroke={color} strokeWidth="1.8" />
          <circle cx="32" cy="11" r="3.5" fill="#22C55E" />
        </>
      )}
      {type === 'shape' && (
        <>
          <rect x="10" y="10" width="24" height="32" rx="4" fill={accent} stroke={color} strokeWidth="2" />
          <rect x="30" y="16" width="24" height="18" rx="4" fill="#FFFFFF" stroke={color} strokeWidth="2" />
        </>
      )}
      {type === 'crop' && (
        <>
          <rect x="14" y="10" width="36" height="32" rx="4" fill={accent} fillOpacity="0.5" stroke={color} strokeWidth="2" />
          <path d="M10 16H18V8M54 36H46V44" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="32" cy="25" r="6" fill="#FFFFFF" stroke={color} strokeWidth="1.8" />
        </>
      )}
      {type === 'card' && (
        <>
          <rect x="10" y="10" width="22" height="32" rx="3" fill={accent} stroke={color} strokeWidth="2" />
          <rect x="32" y="10" width="22" height="32" rx="3" fill="#FFFFFF" stroke={color} strokeWidth="2" />
          <path d="M21 24C21 21.5 24 21.5 24 24C24 26.5 21 29 21 29C21 29 18 26.5 18 24C18 21.5 21 21.5 21 24Z" fill="#EC4899" />
        </>
      )}
      {type === 'calendar' && (
        <>
          <rect x="10" y="10" width="44" height="34" rx="5" fill="#FFFFFF" stroke={color} strokeWidth="2" />
          <rect x="10" y="10" width="44" height="10" rx="4" fill={color} />
          <circle cx="20" cy="28" r="2" fill={color} />
          <circle cx="32" cy="28" r="2" fill={color} />
          <circle cx="44" cy="28" r="2" fill={color} />
          <circle cx="20" cy="36" r="2" fill={color} />
          <circle cx="32" cy="36" r="2" fill="#EC4899" />
        </>
      )}
      {type === 'web' && (
        <>
          <rect x="8" y="8" width="48" height="36" rx="6" fill="#FFFFFF" stroke={color} strokeWidth="2" />
          <rect x="12" y="13" width="12" height="26" rx="3" fill={accent} />
          <rect x="28" y="14" width="24" height="8" rx="3" fill={color} fillOpacity="0.2" />
          <line x1="28" y1="29" x2="50" y2="29" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <line x1="28" y1="35" x2="44" y2="35" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {type === 'timeline' && (
        <>
          <rect x="8" y="10" width="14" height="16" rx="3" fill={accent} stroke={color} strokeWidth="1.8" />
          <rect x="26" y="10" width="14" height="16" rx="3" fill={accent} stroke={color} strokeWidth="1.8" />
          <rect x="44" y="10" width="12" height="16" rx="3" fill="#FFFFFF" stroke={color} strokeWidth="1.8" />
          <rect x="8" y="32" width="48" height="10" rx="4" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.6" />
        </>
      )}
      {type === 'audio' && (
        <path d="M10 28H18L22 14L28 38L34 18L40 34L44 24H54" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {type === 'effect' && (
        <>
          <rect x="10" y="12" width="44" height="28" rx="6" fill={accent} fillOpacity="0.45" stroke={color} strokeWidth="2" />
          <polygon points="22,29 24,23 26,29 31,29 27,32 28,37 24,34 20,37 21,32 17,29" fill="#2563EB" />
          <circle cx="42" cy="24" r="6" stroke={color} strokeWidth="2" strokeDasharray="3 2" />
        </>
      )}
      {type === 'credits' && (
        <>
          <rect x="10" y="8" width="44" height="36" rx="6" fill="#0F172A" stroke={color} strokeWidth="2" />
          <line x1="20" y1="18" x2="44" y2="18" stroke="#F472B6" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="16" y1="26" x2="48" y2="26" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <line x1="22" y1="33" x2="42" y2="33" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

function buildFlipCardSpeech(card: FlipCardTerm, lang: AppLanguage): string {
  if (lang === 'ms') {
    return `${card.term}. ${card.definition} Penerangan mudah: ${card.simpleExplanation} Contoh: ${card.practicalExample}`;
  }
  return `${card.term}. ${card.definition} Easy explanation: ${card.simpleExplanation} Example: ${card.practicalExample}`;
}

export const FlipCardsSection: React.FC<FlipCardsSectionProps> = ({
  lang,
  chapter,
  flippedCardIds,
  audioEnabled,
  soundVolume,
  onToggleAudioEnabled,
  onFlipCard,
}) => {
  const t = UI_COPY[lang];
  const cards = FLIP_CARDS.filter((c) => c.chapterId === chapter.id).map((c) =>
    getLocalizedFlipCard(c, lang),
  );
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const [selectedCardId, setSelectedCardId] = useState<string>(() => cards[0]?.id || '');
  const [activeAudioCardId, setActiveAudioCardId] = useState<string | null>(null);
  const [playbackState, setPlaybackState] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [audioNotice, setAudioNotice] = useState<string | null>(null);

  useEffect(() => {
    setSelectedCardId(cards[0]?.id || '');
    setActiveAudioCardId(null);
    setPlaybackState('idle');
    setAudioNotice(null);
    stopVoicePlayback();
  }, [chapter.id, lang]);

  useEffect(() => {
    if (!audioEnabled) {
      stopVoicePlayback();
      setPlaybackState('idle');
      setActiveAudioCardId(null);
    }
  }, [audioEnabled]);

  useEffect(() => {
    return subscribeVoiceState((snap) => {
      if (snap.status === 'idle' || !snap.activeKey?.startsWith('flipcard-')) {
        setPlaybackState('idle');
        setActiveAudioCardId(null);
      } else {
        const cardId = snap.activeKey.replace(/^flipcard-/, '');
        setActiveAudioCardId(cardId);
        setPlaybackState(snap.status === 'paused' ? 'paused' : 'playing');
      }
    });
  }, []);

  const activeCard =
    cards.find((c) => c.id === (activeAudioCardId || selectedCardId)) || cards[0];

  const playCardExplanation = (card: FlipCardTerm) => {
    if (!audioEnabled) {
      setAudioNotice(
        lang === 'ms'
          ? 'Audio dimatikan. Hidupkan Audio untuk mendengar penerangan BUNGA.'
          : 'Audio is turned OFF. Turn Audio ON to listen to BUNGA.',
      );
      return;
    }
    setAudioNotice(null);
    setSelectedCardId(card.id);
    setActiveAudioCardId(card.id);
    setPlaybackState('playing');

    void speakTextWithBunga(buildFlipCardSpeech(card, lang), {
      key: `flipcard-${card.id}`,
      volume: soundVolume > 0 ? soundVolume : 0.9,
      languageHint: lang === 'ms' ? 'ms' : 'en',
      onStart: () => {
        setPlaybackState('playing');
      },
      onEnd: () => {
        setPlaybackState('idle');
        setActiveAudioCardId(null);
      },
      onFallbackNotice: (mode, reason) => {
        if (mode === 'unavailable') {
          setAudioNotice(
            reason === 'rateLimited'
              ? lang === 'ms'
                ? 'Suara asli Bahasa Melayu sedang sibuk seketika. Sila tekan Dengar semula sebentar lagi.'
                : 'The Malaysian voice is busy for a moment. Please tap Listen again shortly.'
              : lang === 'ms'
                ? 'Suara asli Bahasa Melayu tidak tersedia buat masa ini. Sila cuba sebentar lagi.'
                : 'The authentic Malaysian voice is unavailable right now. Please try again soon.',
          );
        }
      },
    });
  };

  const handlePlayButton = () => {
    if (!activeCard) return;
    if (!audioEnabled) {
      setAudioNotice(
        lang === 'ms'
          ? 'Audio dimatikan. Hidupkan Audio untuk mendengar penerangan BUNGA.'
          : 'Audio is turned OFF. Turn Audio ON to listen to BUNGA.',
      );
      return;
    }
    soundFX.playClick();
    if (playbackState === 'paused') {
      const resumed = resumeVoicePlayback();
      if (resumed) {
        setPlaybackState('playing');
        return;
      }
    }
    playCardExplanation(activeCard);
  };

  const handlePauseButton = () => {
    if (playbackState !== 'playing') return;
    soundFX.playClick();
    const paused = pauseVoicePlayback();
    if (paused) {
      setPlaybackState('paused');
    }
  };

  const handleStopButton = () => {
    soundFX.playClick();
    stopVoicePlayback();
    setPlaybackState('idle');
    setActiveAudioCardId(null);
  };

  const handleReplayButton = () => {
    if (!activeCard) return;
    soundFX.playClick();
    playCardExplanation(activeCard);
  };

  const toggleCard = (cardId: string) => {
    soundFX.playFlip();
    setSelectedCardId(cardId);
    setFlippedMap((prev) => ({ ...prev, [cardId]: !prev[cardId] }));
    onFlipCard(cardId);
  };

  return (
    <section
      aria-label={`Chapter ${chapter.number} interactive flip cards`}
      className="rounded-2xl border border-slate-200 bg-white/95 p-5 sm:p-6 shadow-sm text-slate-900 space-y-4"
    >
      {/* Section Header & Audio ON/OFF Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900">
            {t.flipCardsTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            {t.flipCardsSub}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-mono tabular-nums text-slate-600">
            {t.viewed} {cards.filter((c) => flippedCardIds.includes(c.id)).length}/{cards.length}
          </span>
          <button
            type="button"
            onClick={() => {
              onToggleAudioEnabled();
              setAudioNotice(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 ${
              audioEnabled
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                : 'bg-rose-50 border-rose-300 text-rose-800 hover:bg-rose-100'
            }`}
            aria-pressed={audioEnabled}
          >
            {audioEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            {audioEnabled ? t.audioOnLabel : t.audioOffLabel}
          </button>
        </div>
      </div>

      {/* Voice Explanation Control Bar (Play, Pause, Stop, Replay) */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/90 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs font-bold text-slate-800 truncate">
            {t.voiceExp}: {activeCard?.term}
          </div>
          <div className="text-[11px] text-slate-600">
            {!audioEnabled
              ? lang === 'ms'
                ? 'Audio MATI — hidupkan Audio untuk mendengar penerangan'
                : 'Audio OFF — switch Audio ON to play explanations'
              : playbackState === 'playing'
                ? lang === 'ms'
                  ? 'BUNGA sedang menerangkan...'
                  : 'BUNGA is explaining aloud...'
                : playbackState === 'paused'
                  ? lang === 'ms'
                    ? 'Dijeda — tekan Main untuk sambung'
                    : 'Paused — press Play to continue'
                  : lang === 'ms'
                    ? 'Sedia — tekan Main atau butang pembesar suara pada kad'
                    : 'Ready — click Play or tap the speaker button on a card'}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePlayButton}
            disabled={!audioEnabled || playbackState === 'playing'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white transition-opacity disabled:opacity-40 whitespace-nowrap"
            style={{ backgroundColor: chapter.bungaColor }}
          >
            <Play className="w-3.5 h-3.5" />
            {playbackState === 'paused' ? t.resume : t.play}
          </button>

          <button
            type="button"
            onClick={handlePauseButton}
            disabled={!audioEnabled || playbackState !== 'playing'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 disabled:opacity-40 whitespace-nowrap"
          >
            <Pause className="w-3.5 h-3.5" />
            {t.pause}
          </button>

          <button
            type="button"
            onClick={handleStopButton}
            disabled={playbackState === 'idle'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 disabled:opacity-40 whitespace-nowrap"
          >
            <Square className="w-3.5 h-3.5" />
            {t.stop}
          </button>

          <button
            type="button"
            onClick={handleReplayButton}
            disabled={!audioEnabled}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 disabled:opacity-40 whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.replay}
          </button>
        </div>
      </div>

      {audioNotice && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900">
          {audioNotice}
        </div>
      )}

      {/* Flip Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map((card) => {
          const isFlipped = Boolean(flippedMap[card.id]);
          const seen = flippedCardIds.includes(card.id);
          const isCardPlaying = activeAudioCardId === card.id && playbackState === 'playing';
          const isCardPaused = activeAudioCardId === card.id && playbackState === 'paused';

          return (
            <div
              key={card.id}
              role="button"
              tabIndex={0}
              onClick={() => toggleCard(card.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleCard(card.id);
                }
              }}
              className="perspective-1000 w-full h-72 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 rounded-2xl cursor-pointer group"
              aria-pressed={isFlipped}
            >
              <div
                className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* FRONT FACE */}
                <div className="absolute inset-0 backface-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-5 flex flex-col justify-between transition-shadow group-hover:shadow-md text-slate-900">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-bold ${chapter.accentText}`}>
                      {t.keyTerm}
                    </span>
                    {seen && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {t.viewed}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col items-center text-center my-auto px-2">
                    <div className={`p-3 rounded-2xl mb-3 ${chapter.softTintBg}`}>
                      <TermIllustration
                        type={card.illustrationType}
                        color={chapter.bungaColor}
                        accent={chapter.bungaAccent}
                      />
                    </div>
                    <h3 className="font-heading font-extrabold text-xl leading-snug text-slate-900">
                      {card.term}
                    </h3>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-500">
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>{t.flipPromptFront}</span>
                  </div>
                </div>

                {/* BACK FACE (Includes Speaker Button) */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border border-slate-300 bg-white p-5 flex flex-col justify-between overflow-y-auto text-slate-900 shadow-sm">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2">
                      <span className="font-heading font-extrabold text-sm text-slate-900">
                        {card.term}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          soundFX.playClick();
                          playCardExplanation(card);
                        }}
                        aria-label={`Play voice explanation for ${card.term}`}
                        title="Listen to BUNGA explain this card"
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors shrink-0 ${
                          isCardPlaying
                            ? 'bg-rose-600 text-white'
                            : isCardPaused
                              ? 'bg-amber-100 text-amber-900 border border-amber-300'
                              : `${chapter.softTintBg} ${chapter.softTintText} hover:opacity-90 border ${chapter.softTintBorder}`
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>
                          {isCardPlaying ? t.playing : isCardPaused ? t.paused : t.listen}
                        </span>
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-slate-800">
                      {card.definition}
                    </p>

                    <div className={`rounded-xl p-2.5 text-xs leading-relaxed ${chapter.softTintBg} ${chapter.softTintText}`}>
                      <strong>{t.easyExpLabel}: </strong>
                      {card.simpleExplanation}
                    </div>

                    <p className="text-xs leading-relaxed text-slate-600">
                      <strong>{t.exampleLabel}: </strong>
                      {card.practicalExample}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-500">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        soundFX.playClick();
                        if (isCardPlaying) {
                          handleStopButton();
                        } else {
                          playCardExplanation(card);
                        }
                      }}
                      className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 underline"
                    >
                      {isCardPlaying ? t.stopVoiceSmall : t.playCardAudio}
                    </button>
                    <span className="inline-flex items-center gap-1">
                      <RotateCw className="w-3 h-3" />
                      {t.flipPromptBack}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
