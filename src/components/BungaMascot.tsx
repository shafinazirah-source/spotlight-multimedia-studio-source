import React from 'react';
import { MessageSquare, Mic, Minimize2, Sparkles, Volume2 } from 'lucide-react';
import type { ChapterTheme } from '../types/curriculum';
import { soundFX } from '../utils/soundEffects';

export type BungaMood = 'idle' | 'explaining' | 'thinking' | 'celebrating' | 'encouraging' | 'waving';

interface BungaMascotProps {
  chapter: ChapterTheme;
  mood: BungaMood;
  message: string;
  speaking?: boolean;
  minimized?: boolean;
  variant?: 'docked' | 'floating';
  onToggleMinimize?: () => void;
  onOpenTutor: () => void;
  onSpeakMessage: (text: string) => void;
}

export const BungaSvg: React.FC<{
  color?: string;
  accent?: string;
  mood?: BungaMood;
  speaking?: boolean;
  size?: number;
}> = ({
  color = '#8B5CF6',
  accent = '#FFD1DC',
  mood = 'waving',
  speaking = false,
  size = 64,
}) => {
  const isHappy = mood === 'celebrating' || mood === 'waving';
  return (
    <svg width={size} height={size} viewBox="0 0 72 78" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="bungaBodyGrad" x1="16" y1="36" x2="56" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F3E8FF" />
        </linearGradient>
        <linearGradient id="bungaHeadGrad" x1="14" y1="14" x2="58" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FCE7F3" />
        </linearGradient>
      </defs>

      {/* Soft Ground Hover Shadow */}
      <ellipse cx="36" cy="73" rx="16" ry="3.5" fill={color} fillOpacity="0.18" />

      {/* Left Waving Arm */}
      <g className={mood === 'waving' || mood === 'celebrating' ? 'animate-bunga-wave' : ''}>
        <path
          d={mood === 'waving' || mood === 'celebrating' ? 'M19 46L8 31' : 'M19 46L10 53'}
          stroke="#FFFFFF"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d={mood === 'waving' || mood === 'celebrating' ? 'M19 46L8 31' : 'M19 46L10 53'}
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx={mood === 'waving' || mood === 'celebrating' ? 7.5 : 9.5} cy={mood === 'waving' || mood === 'celebrating' ? 30 : 53.5} r="3.5" fill="#FB7185" />
      </g>

      {/* Right Friendly Arm */}
      <path
        d={mood === 'celebrating' ? 'M53 46L63 31' : 'M53 46L61 53'}
        stroke="#FFFFFF"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d={mood === 'celebrating' ? 'M53 46L63 31' : 'M53 46L61 53'}
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx={mood === 'celebrating' ? 63.5 : 61.5} cy={mood === 'celebrating' ? 30 : 53.5} r="3.5" fill="#FB7185" />

      {/* Cute Hovering Boots */}
      <rect x="24" y="63" width="9" height="7" rx="3.5" fill="#D8BFD8" stroke={color} strokeWidth="1.5" />
      <rect x="39" y="63" width="9" height="7" rx="3.5" fill="#D8BFD8" stroke={color} strokeWidth="1.5" />

      {/* White & Lavender Feminine Torso */}
      <rect x="20" y="40" width="32" height="25" rx="11" fill="url(#bungaBodyGrad)" stroke={color} strokeWidth="2" />
      {/* Coral & Pastel Pink Heart/Flower Chest Emblem */}
      <rect x="25" y="46" width="22" height="12" rx="6" fill={accent} stroke={color} strokeWidth="1.2" />
      <circle cx="36" cy="52" r="3" fill="#FB7185" />
      <circle cx="32" cy="52" r="1.5" fill="#A855F7" />
      <circle cx="40" cy="52" r="1.5" fill="#38BDF8" />

      {/* Animated Tilting Head + Flower ("Bunga") Crest */}
      <g className="animate-bunga-head">
        {/* Futuristic Flower Crown / Antenna */}
        <line x1="36" y1="10" x2="36" y2="16" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="36" cy="7.5" r="3" fill="#FB7185" />
        <circle cx="32.5" cy="9" r="2.3" fill="#FFD1DC" />
        <circle cx="39.5" cy="9" r="2.3" fill="#FFD1DC" />
        <circle cx="36" cy="5" r="2.3" fill="#D8BFD8" />

        {/* Ear Headphones / Pastel Side Pods */}
        <rect x="11" y="23" width="5" height="12" rx="2.5" fill="#FFD1DC" stroke={color} strokeWidth="1.5" />
        <rect x="56" y="23" width="5" height="12" rx="2.5" fill="#FFD1DC" stroke={color} strokeWidth="1.5" />

        {/* Rounded Head Shell */}
        <rect x="15" y="15" width="42" height="27" rx="13" fill="url(#bungaHeadGrad)" stroke={color} strokeWidth="2" />

        {/* Dark Visor Screen */}
        <rect x="20" y="20" width="32" height="17" rx="8" fill="#1E1B4B" />

        {/* Blinking Expressive Eyes */}
        <g className="animate-bunga-blink">
          {mood === 'celebrating' ? (
            <>
              <path d="M25.5 27.5C26.5 24.5 29.5 24.5 30.5 27.5" stroke="#FFD1DC" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M41.5 27.5C42.5 24.5 45.5 24.5 46.5 27.5" stroke="#FFD1DC" strokeWidth="2.4" strokeLinecap="round" />
            </>
          ) : mood === 'thinking' ? (
            <>
              <circle cx="28" cy="27" r="2.5" fill="#E0F7FA" />
              <line x1="41" y1="27" x2="46.5" y2="27" stroke="#FFD1DC" strokeWidth="2.4" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="28" cy="27" r="2.8" fill="#E0F7FA" />
              <circle cx="28.8" cy="26" r="1" fill="#FFFFFF" />
              <circle cx="44" cy="27" r="2.8" fill="#E0F7FA" />
              <circle cx="44.8" cy="26" r="1" fill="#FFFFFF" />
              {/* Cute eyelash accents */}
              <path d="M24.8 25L23.5 23.8" stroke="#FFD1DC" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M47.2 25L48.5 23.8" stroke="#FFD1DC" strokeWidth="1.5" strokeLinecap="round" />
            </>
          )}
        </g>

        {/* Blushing Cheeks */}
        <ellipse cx="24" cy="31.5" rx="2.3" ry="1.3" fill="#FB7185" fillOpacity="0.65" />
        <ellipse cx="48" cy="31.5" rx="2.3" ry="1.3" fill="#FB7185" fillOpacity="0.65" />

        {/* Friendly Smile / Speaking Mouth */}
        {speaking ? (
          <ellipse cx="36" cy="32.5" rx="3.8" ry="2.2" fill="#FFD1DC" className="animate-pulse" />
        ) : isHappy ? (
          <path d="M31.5 31.5C33.5 34.5 38.5 34.5 40.5 31.5" stroke="#FFD1DC" strokeWidth="2" strokeLinecap="round" />
        ) : (
          <path d="M32 32C34 33.8 38 33.8 40 32" stroke="#E0F7FA" strokeWidth="2" strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
};

export const BungaMascot: React.FC<BungaMascotProps> = ({
  chapter,
  mood,
  message,
  speaking = false,
  minimized = false,
  variant = 'docked',
  onToggleMinimize,
  onOpenTutor,
  onSpeakMessage,
}) => {
  const animClass =
    mood === 'celebrating'
      ? 'animate-bunga-celebrate'
      : 'animate-bunga-bounce';

  if (variant === 'floating' && minimized) {
    return (
      <div className="fixed bottom-4 right-4 z-40 lg:hidden">
        <button
          type="button"
          onClick={() => {
            soundFX.playBungaChirp();
            onToggleMinimize?.();
          }}
          className="flex items-center gap-2 rounded-full pl-2.5 pr-4 py-2 shadow-lg border border-white/25 text-white transition-transform hover:scale-105"
          style={{ backgroundColor: chapter.bungaColor }}
          aria-label="Open BUNGA AI Assistant"
        >
          <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
            <BungaSvg color={chapter.bungaColor} accent={chapter.bungaAccent} mood={mood} speaking={speaking} size={24} />
          </span>
          <span className="font-heading text-xs font-semibold whitespace-nowrap">Ask BUNGA</span>
        </button>
      </div>
    );
  }

  const cardClasses = `rounded-2xl border p-4 transition-all ${
    chapter.isDark
      ? 'bg-[#1D113A]/95 border-[#C084FC]/35 text-slate-100'
      : 'bg-white/95 border-slate-200 text-slate-900 shadow-xs'
  }`;

  const innerContent = (
    <div className={cardClasses}>
      <div className="flex items-start gap-3">
        <div className={`shrink-0 ${animClass}`}>
          <BungaSvg color={chapter.bungaColor} accent={chapter.bungaAccent} mood={mood} speaking={speaking} size={56} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="font-heading font-bold text-sm">BUNGA</span>
              <span className={`text-xs ${chapter.isDark ? 'text-pink-200' : 'text-slate-500'}`}>
                · Ch {chapter.number}
              </span>
            </div>
            {variant === 'floating' && onToggleMinimize && (
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onToggleMinimize();
                }}
                className={`p-1 rounded-lg transition-colors ${
                  chapter.isDark ? 'hover:bg-white/10 text-slate-300' : 'hover:bg-slate-100 text-slate-500'
                }`}
                aria-label="Minimize BUNGA"
              >
                <Minimize2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <p className={`mt-1 text-xs leading-relaxed ${chapter.isDark ? 'text-slate-200' : 'text-slate-700'}`}>
            {message}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            soundFX.playBungaChirp();
            onOpenTutor();
          }}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold text-white transition-opacity hover:opacity-90 whitespace-nowrap"
          style={{ backgroundColor: chapter.bungaColor }}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          Ask BUNGA
        </button>
        <button
          type="button"
          onClick={() => {
            soundFX.playClick();
            onSpeakMessage(message);
          }}
          className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
            chapter.isDark
              ? 'border-[#C084FC]/35 text-slate-200 hover:bg-white/10'
              : 'border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
          aria-label="Listen to BUNGA message"
        >
          <Volume2 className="w-3.5 h-3.5" />
          Listen
        </button>
        <button
          type="button"
          onClick={() => {
            soundFX.playBungaChirp();
            onOpenTutor();
          }}
          className={`p-2 rounded-xl border transition-colors shrink-0 ${
            chapter.isDark
              ? 'border-[#C084FC]/35 text-pink-200 hover:bg-white/10'
              : 'border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
          title="Voice Commands & Bilingual Chat"
          aria-label="Open BUNGA voice assistant"
        >
          <Mic className="w-3.5 h-3.5" />
        </button>
      </div>

      {mood === 'celebrating' && (
        <div className="mt-2.5 pt-2 border-t border-amber-400/30 flex items-center gap-1.5 text-xs font-semibold text-amber-500">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Awesome milestone! Keep exploring!</span>
        </div>
      )}
    </div>
  );

  if (variant === 'floating') {
    return (
      <aside
        aria-label="BUNGA Multimedia Assistant"
        className="fixed bottom-4 right-4 z-40 max-w-[330px] w-[calc(100vw-2rem)] sm:w-80 lg:hidden"
      >
        {innerContent}
      </aside>
    );
  }

  return <aside aria-label="BUNGA Multimedia Assistant">{innerContent}</aside>;
};

export const BungaDigitalPathway: React.FC<{ lang?: 'en' | 'ms'; onOpenBunga: () => void }> = ({
  lang = 'en',
  onOpenBunga,
}) => {
  const isMs = lang === 'ms';
  return (
    <div className="rounded-2xl border border-[#D8BFD8] bg-gradient-to-r from-[#FAF5FF] via-[#FFF1F2] to-[#ECFEFF] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 overflow-hidden">
      <div className="flex items-center gap-4 min-w-0">
        <div className="relative w-28 h-20 rounded-xl bg-white/90 border border-slate-200/80 flex items-center justify-start px-3 overflow-hidden shrink-0">
          {/* Glowing digital pathway track */}
          <div className="absolute inset-x-3 bottom-3 h-1.5 rounded-full bg-gradient-to-r from-[#D8BFD8] via-[#FB7185] to-[#38BDF8]" />
          <div className="animate-bunga-walk relative z-10">
            <BungaSvg color="#7E22CE" accent="#FFD1DC" mood="waving" size={54} />
          </div>
        </div>
        <div className="min-w-0">
          <div className="text-xs font-bold text-purple-800">
            {isMs
              ? 'Rakan Pembelajaran AI · Bahasa Melayu & Inggeris'
              : 'AI Learning Companion · English & Bahasa Melayu'}
          </div>
          <h3 className="font-heading font-extrabold text-base sm:text-lg text-slate-900 mt-0.5">
            {isMs
              ? 'Kenali BUNGA — Pembimbing Robot Interaktif Anda'
              : 'Meet BUNGA — Your Interactive Robot Guide'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            {isMs
              ? 'Cuba arahan suara seperti “Hai Bunga!”, “Buka Bab 1”, “Buka Kuiz”, atau minta BUNGA terangkan mana-mana topik dengan kuat.'
              : 'Try voice commands like “Hi Bunga!”, “Open Chapter 1”, “Buka Bab 2”, or ask her to explain any multimedia concept aloud.'}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          soundFX.playBungaChirp();
          onOpenBunga();
        }}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#6B21A8] hover:bg-[#581C87] text-white whitespace-nowrap shrink-0 transition-colors"
      >
        <Mic className="w-4 h-4" />
        {isMs ? 'Bercakap dengan BUNGA' : 'Talk to BUNGA'}
      </button>
    </div>
  );
};
