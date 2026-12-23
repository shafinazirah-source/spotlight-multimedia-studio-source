import React, { useState } from 'react';
import type { ChapterTheme } from '../types/curriculum';
import studioWorldBg from '../assets/images/bg_multimedia_studio_world_1797871331370.jpg';

interface ChapterBackgroundProps {
  chapter: ChapterTheme;
  isHomeView?: boolean;
}

const STUDIO_WORLD_SRC = studioWorldBg;

// Subtle inline SVG fine-art frosted grain texture (zero network request, silky print feel)
const FINE_GRAIN_SVG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";

export const ChapterBackground: React.FC<ChapterBackgroundProps> = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      style={{
        background:
          'linear-gradient(135deg, #EAE1F6 0%, #DFCFE8 34%, #CFE4F2 68%, #EED6E3 100%)',
        contain: 'layout style paint',
      }}
      aria-hidden="true"
    >
      {/* Layer 1: Unified 3D Multimedia Computer Studio World (Consistent Across All 5 Chapters) */}
      {!imgFailed && (
        <div className="absolute inset-0 animate-bg-depth">
          <img
            src={STUDIO_WORLD_SRC}
            alt=""
            referrerPolicy="no-referrer"
            decoding="async"
            fetchPriority="high"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center scale-[1.04]"
          />
        </div>
      )}

      {/* Layer 2: Soft Atmospheric Wash for Crisp Reading Contrast Over Center */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(250, 246, 255, 0.28) 0%, rgba(235, 224, 248, 0.14) 50%, rgba(126, 94, 132, 0.22) 100%)',
        }}
      />

      {/* Layer 3: Pre-Feathered Colourful Studio Rim Light Blooms (Zero GPU Blur Lag) */}
      <div
        className="absolute -top-32 -left-32 w-[48rem] h-[48rem] animate-bg-aura"
        style={{
          background:
            'radial-gradient(circle, rgba(226, 210, 255, 0.48) 0%, rgba(202, 184, 245, 0.18) 44%, transparent 72%)',
        }}
      />
      <div
        className="absolute top-[12%] -right-36 w-[50rem] h-[46rem] animate-bg-aura"
        style={{
          animationDelay: '-6s',
          background:
            'radial-gradient(circle, rgba(190, 232, 250, 0.44) 0%, rgba(244, 206, 228, 0.22) 44%, transparent 72%)',
        }}
      />
      <div
        className="absolute -bottom-36 left-[20%] w-[52rem] h-[38rem] animate-bg-aura"
        style={{
          animationDelay: '-11s',
          background:
            'radial-gradient(circle, rgba(252, 214, 200, 0.36) 0%, rgba(198, 152, 188, 0.18) 46%, transparent 72%)',
        }}
      />

      {/* Layer 4: Subtle Diagonal Volumetric Studio Light Sheen */}
      <div
        className="absolute -inset-12 mix-blend-soft-light animate-bg-holo"
        style={{
          background:
            'linear-gradient(120deg, transparent 18%, rgba(255, 255, 255, 0.45) 36%, rgba(208, 240, 255, 0.28) 49%, rgba(248, 214, 234, 0.24) 60%, transparent 80%)',
        }}
      />

      {/* Layer 5: Floating 3D Multimedia Objects in Outer Margins (Smooth Animated Depth) */}
      {/* 5a. Floating 3D Desktop Computer Monitor (Upper-Left Margin) */}
      <svg
        className="hidden lg:block absolute top-[22%] left-4 w-24 h-20 opacity-85 animate-float-3d-a drop-shadow-[0_10px_18px_rgba(91,33,182,0.18)]"
        viewBox="0 0 110 92"
        fill="none"
      >
        <defs>
          <linearGradient id="mm-mon-frame" x1="8" y1="8" x2="100" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#DDD6FE" />
          </linearGradient>
          <linearGradient id="mm-mon-screen" x1="16" y1="16" x2="94" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#312E81" />
            <stop offset="52%" stopColor="#6D28D9" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
        </defs>
        <rect x="44" y="64" width="22" height="14" rx="4" fill="#C4B5FD" />
        <rect x="30" y="76" width="50" height="7" rx="3.5" fill="#A78BFA" fillOpacity="0.85" />
        <rect x="8" y="8" width="94" height="58" rx="12" fill="url(#mm-mon-frame)" stroke="#7C3AED" strokeOpacity="0.35" strokeWidth="1.8" />
        <rect x="14" y="14" width="82" height="44" rx="7" fill="url(#mm-mon-screen)" />
        {/* Abstract mini timeline bars inside screen */}
        <rect x="20" y="22" width="24" height="20" rx="4" fill="#FFFFFF" fillOpacity="0.24" />
        <polygon points="29,28 29,36 37,32" fill="#FEF08A" />
        <rect x="49" y="22" width="40" height="5" rx="2.5" fill="#F472B6" fillOpacity="0.9" />
        <rect x="49" y="31" width="28" height="5" rx="2.5" fill="#38BDF8" fillOpacity="0.9" />
        <rect x="20" y="47" width="42" height="4.5" rx="2.25" fill="#34D399" fillOpacity="0.85" />
        <rect x="65" y="47" width="24" height="4.5" rx="2.25" fill="#FBBF24" fillOpacity="0.85" />
      </svg>

      {/* 5b. Floating 3D Studio Headphones (Mid-Left Margin) */}
      <svg
        className="hidden xl:block absolute top-[57%] left-5 w-20 h-20 opacity-85 animate-float-3d-b drop-shadow-[0_10px_18px_rgba(14,116,144,0.18)]"
        viewBox="0 0 92 92"
        fill="none"
      >
        <defs>
          <linearGradient id="mm-hp-band" x1="16" y1="12" x2="76" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E9D5FF" />
            <stop offset="50%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <radialGradient id="mm-hp-cup" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#F5D0FE" />
            <stop offset="100%" stopColor="#9333EA" stopOpacity="0.6" />
          </radialGradient>
        </defs>
        <path d="M18 52V42C18 25.5 30.5 13 46 13C61.5 13 74 25.5 74 42V52" stroke="url(#mm-hp-band)" strokeWidth="8.5" strokeLinecap="round" />
        <rect x="11" y="46" width="17" height="28" rx="8.5" fill="url(#mm-hp-cup)" stroke="#7E22CE" strokeOpacity="0.35" strokeWidth="1.5" />
        <rect x="64" y="46" width="17" height="28" rx="8.5" fill="url(#mm-hp-cup)" stroke="#7E22CE" strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="19.5" cy="60" r="4" fill="#38BDF8" fillOpacity="0.85" />
        <circle cx="72.5" cy="60" r="4" fill="#F472B6" fillOpacity="0.85" />
      </svg>

      {/* 5c. Floating 3D Cinema Camera (Lower-Right Margin above BUNGA widget) */}
      <svg
        className="hidden lg:block absolute bottom-[30%] right-5 w-24 h-20 opacity-85 animate-float-3d-c drop-shadow-[0_10px_18px_rgba(157,23,77,0.18)]"
        viewBox="0 0 112 84"
        fill="none"
      >
        <defs>
          <linearGradient id="mm-cam-body" x1="10" y1="22" x2="74" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#FBCFE8" />
            <stop offset="100%" stopColor="#C084FC" stopOpacity="0.85" />
          </linearGradient>
          <radialGradient id="mm-cam-lens" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="45%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#1E1B4B" />
          </radialGradient>
        </defs>
        <rect x="20" y="12" width="32" height="10" rx="5" fill="#F9A8D4" />
        <rect x="10" y="22" width="64" height="46" rx="13" fill="url(#mm-cam-body)" stroke="#9D174D" strokeOpacity="0.3" strokeWidth="1.6" />
        <polygon points="74,34 102,22 102,68 74,56" fill="#A5F3FC" fillOpacity="0.88" stroke="#0284C7" strokeOpacity="0.4" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="42" cy="45" r="14" fill="#FFFFFF" fillOpacity="0.92" stroke="#7E22CE" strokeOpacity="0.32" strokeWidth="2" />
        <circle cx="42" cy="45" r="9.5" fill="url(#mm-cam-lens)" />
        <circle cx="38.5" cy="41.5" r="2.8" fill="#FFFFFF" fillOpacity="0.85" />
        <circle cx="22" cy="31" r="2.6" fill="#F43F5E" />
      </svg>

      {/* 5d. Floating 3D Laptop (Upper-Right Margin) */}
      <svg
        className="hidden lg:block absolute top-[21%] right-4 w-24 h-20 opacity-85 animate-float-3d-b drop-shadow-[0_10px_18px_rgba(2,132,199,0.18)]"
        viewBox="0 0 116 82"
        fill="none"
      >
        <defs>
          <linearGradient id="mm-lap-lid" x1="16" y1="8" x2="96" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#BAE6FD" />
          </linearGradient>
          <linearGradient id="mm-lap-scr" x1="22" y1="14" x2="92" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="50%" stopColor="#0369A1" />
            <stop offset="100%" stopColor="#9333EA" />
          </linearGradient>
        </defs>
        <rect x="18" y="8" width="80" height="48" rx="9" fill="url(#mm-lap-lid)" stroke="#0284C7" strokeOpacity="0.35" strokeWidth="1.6" />
        <rect x="24" y="14" width="68" height="36" rx="5" fill="url(#mm-lap-scr)" />
        {/* Graphic artboard shapes */}
        <circle cx="44" cy="32" r="9" fill="#F472B6" fillOpacity="0.85" />
        <rect x="57" y="22" width="26" height="8" rx="3" fill="#FDE047" fillOpacity="0.9" />
        <rect x="57" y="34" width="20" height="6" rx="3" fill="#34D399" fillOpacity="0.9" />
        <path d="M8 58H108L98 70H18L8 58Z" fill="#E0E7FF" stroke="#6366F1" strokeOpacity="0.32" strokeWidth="1.6" strokeLinejoin="round" />
        <rect x="46" y="61" width="24" height="3.5" rx="1.75" fill="#94A3B8" fillOpacity="0.55" />
      </svg>

      {/* 5e. Floating 3D Wireless Keyboard (Lower-Left Margin) */}
      <svg
        className="hidden xl:block absolute bottom-[14%] left-12 w-24 h-16 opacity-80 animate-float-3d-a drop-shadow-[0_8px_16px_rgba(109,40,217,0.16)]"
        style={{ animationDelay: '-4s' }}
        viewBox="0 0 112 64"
        fill="none"
      >
        <defs>
          <linearGradient id="mm-kb-base" x1="8" y1="10" x2="104" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E9D5FF" />
          </linearGradient>
        </defs>
        <g transform="rotate(-8 56 32)">
          <rect x="8" y="14" width="96" height="38" rx="10" fill="url(#mm-kb-base)" stroke="#7C3AED" strokeOpacity="0.3" strokeWidth="1.6" />
          {[0, 1, 2, 3, 4, 5, 6].map((col) => (
            <rect
              key={`r1-${col}`}
              x={16 + col * 11.5}
              y={22}
              width="9"
              height="6.5"
              rx="2"
              fill={col % 3 === 0 ? '#C084FC' : col % 3 === 1 ? '#7DD3FC' : '#FBCFE8'}
              fillOpacity="0.78"
            />
          ))}
          {[0, 1, 2, 3, 4, 5, 6].map((col) => (
            <rect
              key={`r2-${col}`}
              x={16 + col * 11.5}
              y={31}
              width="9"
              height="6.5"
              rx="2"
              fill={col % 2 === 0 ? '#E2E8F0' : '#DDD6FE'}
            />
          ))}
          <rect x="28" y="40" width="52" height="6" rx="3" fill="#A5B4FC" fillOpacity="0.82" />
        </g>
      </svg>

      {/* 5f. Floating 3D Video Editing Timeline Screen (Upper-Right Margin) */}
      <svg
        className="hidden xl:block absolute top-[54%] right-6 w-22 h-16 opacity-80 animate-float-3d-c"
        style={{ animationDelay: '-2.5s' }}
        viewBox="0 0 88 66"
        fill="none"
      >
        <rect
          x="4"
          y="6"
          width="80"
          height="52"
          rx="11"
          fill="rgba(255,255,255,0.82)"
          stroke="rgba(126,34,206,0.3)"
          strokeWidth="1.6"
        />
        <rect x="12" y="16" width="26" height="6" rx="3" fill="#A855F7" fillOpacity="0.78" />
        <rect x="42" y="16" width="32" height="6" rx="3" fill="#38BDF8" fillOpacity="0.78" />
        <rect x="12" y="28" width="44" height="6" rx="3" fill="#F472B6" fillOpacity="0.78" />
        <rect x="12" y="40" width="20" height="6" rx="3" fill="#FB923C" fillOpacity="0.78" />
        <rect x="36" y="40" width="34" height="6" rx="3" fill="#2DD4BF" fillOpacity="0.78" />
        <line
          x1="28"
          y1="10"
          x2="28"
          y2="54"
          stroke="#7E22CE"
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-studio-playhead"
        />
      </svg>

      {/* 5g. Subtle Animated Equalizer Sound Wave Bars (Lower-Left Edge) */}
      <div className="hidden lg:flex absolute bottom-24 left-6 items-end gap-1.5 opacity-65">
        {[0.55, 1, 0.7, 0.9, 0.45, 0.8].map((h, i) => (
          <span
            key={i}
            className="w-1.5 rounded-full animate-studio-eq"
            style={{
              height: `${Math.round(h * 34)}px`,
              animationDelay: `${i * 190}ms`,
              background: 'linear-gradient(180deg, #38BDF8 0%, #A855F7 55%, #F472B6 100%)',
            }}
          />
        ))}
      </div>

      {/* 5h. Floating Film Strip Ribbon (Top-Center-Left Subtle Accent) */}
      <svg
        className="hidden 2xl:block absolute top-28 left-[14%] w-16 h-12 opacity-60 animate-float-3d-b"
        style={{ animationDelay: '-5s' }}
        viewBox="0 0 68 48"
        fill="none"
      >
        <g transform="rotate(-12 34 24)">
          <rect x="4" y="6" width="60" height="36" rx="6" fill="rgba(255,255,255,0.72)" stroke="#A855F7" strokeOpacity="0.4" strokeWidth="1.5" />
          <rect x="10" y="13" width="20" height="22" rx="3" fill="#DDD6FE" />
          <rect x="36" y="13" width="22" height="22" rx="3" fill="#FBCFE8" />
          {[10, 20, 30, 40, 50].map((x) => (
            <React.Fragment key={x}>
              <rect x={x} y="8.5" width="4" height="2.5" rx="1" fill="#7E22CE" fillOpacity="0.45" />
              <rect x={x} y="37" width="4" height="2.5" rx="1" fill="#7E22CE" fillOpacity="0.45" />
            </React.Fragment>
          ))}
        </g>
      </svg>

      {/* Layer 6: Ultra-Subtle Fine-Art Frosted Glass Grain Texture */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-soft-light"
        style={{
          backgroundImage: FINE_GRAIN_SVG,
          backgroundSize: '200px 200px',
        }}
      />

      {/* Layer 7: Delicate Soft Corner Depth Framing */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, transparent 54%, rgba(102, 74, 114, 0.16) 100%)',
        }}
      />
    </div>
  );
};
