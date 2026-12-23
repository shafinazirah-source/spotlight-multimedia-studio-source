import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { CHAPTER_TITLE_MS, UI_COPY, type AppLanguage } from '../utils/i18n';
import { soundFX } from '../utils/soundEffects';
import { BungaSvg } from './BungaMascot';
import { FlyingRobots } from './FlyingRobots';
import { ReadAloudButton } from './ReadAloudButton';
import studioWorldBg from '../assets/images/bg_multimedia_studio_world_1797871331370.jpg';

interface CoverPageProps {
  lang: AppLanguage;
  onChangeLang: (lang: AppLanguage) => void;
  onEnterWebsite: () => void;
}

const COVER_CHAPTER_ACCENTS = [
  { bg: '#D8BFD8', ink: '#3B1D54' },
  { bg: '#FFE4E1', ink: '#7C2D12' },
  { bg: '#FFD1DC', ink: '#701A43' },
  { bg: '#E0F7FA', ink: '#0C4A6E' },
  { bg: '#E9D5FF', ink: '#4C1D95' },
];

export const CoverPage: React.FC<CoverPageProps> = ({
  lang,
  onChangeLang,
  onEnterWebsite,
}) => {
  const t = UI_COPY[lang];

  return (
    <div
      className="min-h-screen w-full relative overflow-x-hidden flex items-center justify-center p-5 sm:p-8"
      style={{
        background:
          'linear-gradient(135deg, #ECE2F4 0%, #E0CEE6 36%, #CFAFC5 72%, #B991AE 100%)',
      }}
    >
      {/* Full-Bleed Dreamy Aesthetic 3D Translucent Glass Background */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
        style={{ contain: 'layout style paint' }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 animate-bg-depth">
          <img
            src={studioWorldBg}
            alt=""
            referrerPolicy="no-referrer"
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-center scale-[1.04]"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 48%, rgba(250, 246, 255, 0.28) 0%, rgba(235, 224, 248, 0.14) 50%, rgba(126, 94, 132, 0.22) 100%)',
          }}
        />
        <div
          className="absolute -top-32 -left-32 w-[48rem] h-[48rem] animate-bg-aura"
          style={{
            background:
              'radial-gradient(circle, rgba(236, 222, 254, 0.56) 0%, rgba(226, 206, 248, 0.24) 40%, transparent 70%)',
          }}
        />
        <div
          className="absolute -bottom-36 -right-32 w-[50rem] h-[46rem] animate-bg-aura"
          style={{
            animationDelay: '-6s',
            background:
              'radial-gradient(circle, rgba(245, 206, 224, 0.52) 0%, rgba(224, 180, 206, 0.22) 42%, transparent 70%)',
          }}
        />
        <div
          className="absolute -inset-12 mix-blend-soft-light animate-bg-holo"
          style={{
            background:
              'linear-gradient(122deg, transparent 16%, rgba(255, 255, 255, 0.46) 36%, rgba(246, 222, 238, 0.30) 48%, rgba(228, 212, 252, 0.22) 58%, transparent 80%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.045] mix-blend-soft-light"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
            backgroundSize: '200px 200px',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, transparent 52%, rgba(114, 82, 110, 0.18) 100%)',
          }}
        />
      </div>

      {/* Top-Right Bilingual Switcher */}
      <div className="fixed top-4 right-4 z-30 inline-flex items-center rounded-xl border border-slate-900/15 bg-white/90 backdrop-blur-sm p-1 shadow-xs">
        {(['en', 'ms'] as const).map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => {
              soundFX.playClick();
              onChangeLang(code);
            }}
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

      {/* Smaller Futuristic Flying Robots in Outer Background */}
      <FlyingRobots variant="cover" />

      {/* Decorative 3D-Styled Multimedia Illustrations in Corners (Non-blocking) */}
      <svg
        className="pointer-events-none absolute top-28 right-8 w-24 h-24 opacity-80 hidden md:block animate-float-slow"
        viewBox="0 0 96 96"
        fill="none"
        aria-hidden="true"
      >
        <rect x="14" y="28" width="48" height="36" rx="10" fill="#E0F7FA" stroke="#0E7490" strokeWidth="2.5" />
        <polygon points="62,38 82,28 82,64 62,54" fill="#38BDF8" stroke="#0E7490" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="38" cy="46" r="10" fill="#FFFFFF" stroke="#0E7490" strokeWidth="2.5" />
        <circle cx="38" cy="46" r="4" fill="#7E22CE" />
      </svg>

      <svg
        className="pointer-events-none absolute bottom-20 left-8 w-24 h-24 opacity-80 hidden md:block animate-float-gentle"
        viewBox="0 0 96 96"
        fill="none"
        aria-hidden="true"
      >
        <rect x="12" y="16" width="72" height="50" rx="10" fill="#FFFFFF" stroke="#7E22CE" strokeWidth="2.5" />
        <rect x="20" y="24" width="28" height="24" rx="5" fill="#FFD1DC" stroke="#9D174D" strokeWidth="2" />
        <circle cx="62" cy="36" r="10" fill="#D8BFD8" stroke="#7E22CE" strokeWidth="2" />
        <path d="M22 56H72" stroke="#0E7490" strokeWidth="3" strokeLinecap="round" />
        <path d="M38 66V78M58 66V78M30 78H66" stroke="#7E22CE" strokeWidth="3" strokeLinecap="round" />
      </svg>

      {/* Focused Textbook Cover Card */}
      <main className="relative z-10 max-w-5xl w-full rounded-[2rem] bg-white/85 backdrop-blur-md border border-slate-900/10 shadow-2xl p-7 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Title, Author, Five Chapter Titles, and ENTER WEBSITE Button */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-[3.25rem] text-slate-900 tracking-tight leading-[1.08]">
                SPOTLIGHT
                <span className="block bg-gradient-to-r from-[#6B21A8] via-[#9D174D] to-[#0E7490] bg-clip-text text-transparent">
                  ON MULTIMEDIA
                </span>
                <span className="block">AND PUBLICATIONS</span>
              </h1>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <p className="text-base sm:text-lg font-heading font-semibold text-slate-700">
                  {t.coverAuthor}: <span className="text-slate-950 font-extrabold">Jennifer Gipp</span>
                </p>
                <ReadAloudButton
                  id={`cover-intro-${lang}`}
                  text={
                    lang === 'ms'
                      ? `Spotlight On Multimedia and Publications, oleh pengarang Jennifer Gipp. ${t.coverBungaHi}. ${t.coverBungaWave} Lima bab termasuk: ${CHAPTERS.map((ch) => `Bab ${ch.number}, ${CHAPTER_TITLE_MS[ch.id] || ch.title}`).join('; ')}.`
                      : `Spotlight On Multimedia and Publications, by Jennifer Gipp. ${t.coverBungaHi}. ${t.coverBungaWave} Five chapters include: ${CHAPTERS.map((ch) => `Chapter ${ch.number}, ${ch.title}`).join('; ')}.`
                  }
                  size="sm"
                  label={lang === 'ms' ? 'Dengar Pengenalan' : 'Listen Intro'}
                />
              </div>
            </div>

            {/* Five Chapter Titles Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" aria-label="Textbook chapters">
              {CHAPTERS.map((ch, idx) => {
                const palette = COVER_CHAPTER_ACCENTS[idx];
                const titleText = lang === 'ms' ? CHAPTER_TITLE_MS[ch.id] || ch.title : ch.title;
                return (
                  <div
                    key={ch.id}
                    style={{ backgroundColor: palette.bg, color: palette.ink }}
                    className={`rounded-xl px-3.5 py-2.5 border border-black/10 ${
                      idx === 4 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wide opacity-80">
                      {t.coverChapter} {ch.number}
                    </div>
                    <div className="font-heading font-bold text-sm leading-snug">{titleText}</div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  soundFX.playBungaChirp();
                  onEnterWebsite();
                }}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-base font-heading font-extrabold bg-gradient-to-r from-[#6B21A8] via-[#9D174D] to-[#0E7490] text-white shadow-lg hover:scale-[1.02] active:scale-[0.99] transition-transform"
              >
                {t.coverEnterBtn}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right: Animated Waving BUNGA & Multimedia World Scene */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div
              className="w-full max-w-sm rounded-3xl border border-purple-200/80 p-6 text-center shadow-inner relative overflow-hidden"
              style={{
                background: 'linear-gradient(155deg, #F3E8FF 0%, #FFE4E1 52%, #E0F7FA 100%)',
              }}
            >
              <div className="flex items-center justify-between text-xs font-bold text-purple-900/75 mb-2">
                <span>{lang === 'ms' ? '✦ Kanvas Digital' : '✦ Digital Canvas'}</span>
                <span>{lang === 'ms' ? '▶ Studio Video' : '▶ Video Studio'}</span>
              </div>

              <div className="flex justify-center py-2 animate-bunga-bounce">
                <BungaSvg color="#7E22CE" accent="#FFD1DC" mood="waving" size={172} />
              </div>

              <div className="mt-2 rounded-2xl bg-white/85 border border-purple-200/60 px-4 py-3">
                <div className="font-heading font-extrabold text-lg text-slate-900">
                  {t.coverBungaHi}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {t.coverBungaWave}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
