import React, { useEffect, useRef, useState } from 'react';
import { CHAPTERS } from '../data/chapters';
import { UI_COPY, type AppLanguage } from '../utils/i18n';
import { BungaSvg } from './BungaMascot';

interface LoadingScreenProps {
  lang: AppLanguage;
  onChangeLang: (lang: AppLanguage) => void;
  onFinished: () => void;
}

const PALETTE_BARS = [
  { name: 'Blush Sky', hex: '#FFD1DC' },
  { name: 'Sage Mist', hex: '#CFDBC5' },
  { name: 'Peach Sorbet', hex: '#FFE4E1' },
  { name: 'Lavender Dusk', hex: '#D8BFD8' },
  { name: 'Mint Frost', hex: '#E0F7FA' },
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  lang,
  onChangeLang,
  onFinished,
}) => {
  const [progress, setProgress] = useState(0);
  const onFinishedRef = useRef(onFinished);
  onFinishedRef.current = onFinished;
  const t = UI_COPY[lang];

  useEffect(() => {
    const start = Date.now();
    const duration = 800;
    let done = false;

    const timer = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct >= 100 && !done) {
        done = true;
        window.clearInterval(timer);
        window.setTimeout(() => onFinishedRef.current(), 120);
      }
    }, 30);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center p-6 relative overflow-x-hidden"
      style={{
        background:
          'linear-gradient(135deg, #FFE4E1 0%, #FFD1DC 26%, #E0F7FA 55%, #CFDBC5 80%, #D8BFD8 100%)',
      }}
    >
      {/* Top-Right Bilingual Switcher */}
      <div className="fixed top-4 right-4 z-20 inline-flex items-center rounded-xl border border-slate-900/15 bg-white/90 backdrop-blur-sm p-1 shadow-xs">
        {(['en', 'ms'] as const).map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => onChangeLang(code)}
            className={`px-3 py-1 rounded-lg text-xs font-extrabold transition-colors whitespace-nowrap ${
              lang === code
                ? 'bg-[#6B21A8] text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {code === 'en' ? 'EN' : 'BM'}
          </button>
        ))}
      </div>

      <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#FFD1DC]/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#E0F7FA]/80 blur-3xl" />

      <div className="relative z-10 max-w-md w-full rounded-3xl bg-white/90 backdrop-blur-md border border-slate-900/10 shadow-xl p-8 text-center">
        <div className="flex justify-center mb-4 animate-bunga-bounce">
          <BungaSvg color="#7E22CE" accent="#FFD1DC" mood="waving" size={84} />
        </div>

        <p className="text-xs font-semibold tracking-wide text-slate-600">
          {t.loadingSubtitle}
        </p>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1.5">
          {t.loadingTitle}
        </h1>
        <p className="text-sm text-slate-600 mt-2">{t.loadingDesc}</p>

        {/* Five Chapter Colour Swatches */}
        <div className="mt-6 grid grid-cols-5 gap-2" aria-hidden="true">
          {PALETTE_BARS.map((swatch, idx) => (
            <div
              key={swatch.hex}
              className="h-3 rounded-full border border-slate-900/10 transition-all duration-300"
              style={{
                backgroundColor: swatch.hex,
                opacity: progress >= (idx + 1) * 18 ? 1 : 0.35,
                transform: progress >= (idx + 1) * 18 ? 'scaleY(1.15)' : 'scaleY(1)',
              }}
            />
          ))}
        </div>

        <div className="mt-4 text-[11px] font-medium text-slate-500">
          {CHAPTERS.length} {t.navChapters} · {lang === 'ms' ? 'Menuju ke Muka Depan...' : 'Opening Cover Page...'}
        </div>

        <div className="mt-4">
          <div className="h-2.5 w-full rounded-full bg-slate-900/10 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-100"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #9D174D, #7E22CE, #0E7490)',
              }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-600 font-mono tabular-nums">
            <span>{t.loadingAssets}</span>
            <span>{progress}%</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onFinishedRef.current()}
          className="mt-5 text-xs font-semibold text-slate-700 hover:text-slate-950 underline underline-offset-4"
        >
          {t.skipLoading}
        </button>
      </div>
    </div>
  );
};
