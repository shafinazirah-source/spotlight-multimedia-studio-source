import React, { useId } from 'react';

interface MiniBotProps {
  className?: string;
  bodyColor: string;
  shellFill?: string;
  visorAccent: string;
  wingFill?: string;
  size?: number;
}

export const MiniDroneBot: React.FC<MiniBotProps> = ({
  className = '',
  bodyColor,
  shellFill = '#F5F0FF',
  visorAccent,
  wingFill = '#DCEBFF',
  size = 66,
}) => {
  const uid = useId().replace(/:/g, '');
  const shellGradId = `shell-${uid}`;
  const visorGradId = `visor-${uid}`;
  const wingGradId = `wing-${uid}`;
  const glowGradId = `glow-${uid}`;

  return (
    <div
      className={`pointer-events-none select-none drop-shadow-[0_12px_20px_rgba(76,29,149,0.22)] ${className}`}
      aria-hidden="true"
    >
      <svg width={size} height={size} viewBox="0 0 72 72" fill="none">
        <defs>
          {/* Glossy 3D Ceramic Pod Gradient */}
          <radialGradient id={shellGradId} cx="34%" cy="26%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="52%" stopColor={shellFill} />
            <stop offset="100%" stopColor={bodyColor} stopOpacity="0.48" />
          </radialGradient>

          {/* Deep Glass Visor Screen */}
          <linearGradient id={visorGradId} x1="20" y1="22" x2="52" y2="39" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="55%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#312E81" />
          </linearGradient>

          {/* Translucent Glass Fin Wings */}
          <linearGradient id={wingGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="100%" stopColor={wingFill} stopOpacity="0.78" />
          </linearGradient>

          {/* Soft Volumetric Thruster Glow */}
          <radialGradient id={glowGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={visorAccent} stopOpacity="0.75" />
            <stop offset="65%" stopColor={visorAccent} stopOpacity="0.22" />
            <stop offset="100%" stopColor={visorAccent} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Grounded Hover Light Halo */}
        <ellipse cx="36" cy="61" rx="14" ry="5" fill={`url(#${glowGradId})`} />
        <path d="M30 51L36 59L42 51Z" fill={visorAccent} fillOpacity="0.78" />
        <path d="M33 51L36 56L39 51Z" fill="#FEF9C3" fillOpacity="0.95" />

        {/* Sleek 3D Sculpted Floating Side Wings */}
        <ellipse
          cx="12.5"
          cy="34"
          rx="8.5"
          ry="4.8"
          transform="rotate(-24 12.5 34)"
          fill={`url(#${wingGradId})`}
          stroke={bodyColor}
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <ellipse
          cx="59.5"
          cy="34"
          rx="8.5"
          ry="4.8"
          transform="rotate(24 59.5 34)"
          fill={`url(#${wingGradId})`}
          stroke={bodyColor}
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />

        {/* Antenna + Luminous Studio Beacon */}
        <line
          x1="36"
          y1="7"
          x2="36"
          y2="17"
          stroke={bodyColor}
          strokeOpacity="0.7"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="36" cy="7.5" r="4.2" fill={visorAccent} />
        <circle cx="34.8" cy="6.4" r="1.4" fill="#FFFFFF" fillOpacity="0.9" />

        {/* Rounded 3D Ceramic Body */}
        <rect
          x="16.5"
          y="16.5"
          width="39"
          height="35.5"
          rx="17.5"
          fill={`url(#${shellGradId})`}
          stroke={bodyColor}
          strokeOpacity="0.42"
          strokeWidth="1.6"
        />
        {/* Specular Top-Left Rim Highlight */}
        <path
          d="M25 20.5C29 18.2 35 17.8 40.5 18.8"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.88"
        />

        {/* Recessed Curved Glass Visor */}
        <rect x="21.5" y="23.5" width="29" height="16" rx="8" fill={`url(#${visorGradId})`} />
        <path
          d="M25 26.2C27.5 24.8 31.5 24.6 35 24.9"
          stroke="#FFFFFF"
          strokeOpacity="0.28"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Blinking Expressive LED Eyes + Smile */}
        <g className="animate-bunga-blink">
          <circle cx="30" cy="31" r="3" fill={visorAccent} />
          <circle cx="42" cy="31" r="3" fill={visorAccent} />
          <circle cx="30.9" cy="30" r="1" fill="#FFFFFF" />
          <circle cx="42.9" cy="30" r="1" fill="#FFFFFF" />
        </g>
        <path
          d="M32.5 35.4C34.6 37 37.4 37 39.5 35.4"
          stroke="#FBCFE8"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Soft Rosy Glow Cheeks & Metallic Belly Light Strip */}
        <circle cx="25.5" cy="34.2" r="1.8" fill="#F472B6" fillOpacity="0.55" />
        <circle cx="46.5" cy="34.2" r="1.8" fill="#F472B6" fillOpacity="0.55" />
        <rect x="27" y="43" width="18" height="4.2" rx="2.1" fill={bodyColor} fillOpacity="0.24" />
        <rect x="30" y="44.2" width="12" height="1.8" rx="0.9" fill={visorAccent} fillOpacity="0.88" />
      </svg>
    </div>
  );
};

export const FlyingRobots: React.FC<{ variant?: 'cover' | 'studio' }> = ({ variant = 'cover' }) => {
  if (variant === 'cover') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-20" aria-hidden="true">
        {/* 1. Top-Left Violet-Cyan Bot */}
        <div className="absolute top-6 left-[3%] sm:left-[5%] animate-studio-bot-a">
          <MiniDroneBot bodyColor="#7C3AED" shellFill="#EDE9FE" visorAccent="#38BDF8" wingFill="#BAE6FD" size={76} />
        </div>

        {/* 2. Top-Right Magenta-Gold Bot */}
        <div className="absolute top-14 right-[4%] sm:right-[7%] animate-studio-bot-b">
          <MiniDroneBot bodyColor="#DB2777" shellFill="#FFE4EC" visorAccent="#FDE047" wingFill="#FFD1DC" size={70} />
        </div>

        {/* 3. Mid-Left Sky-Mint Bot */}
        <div className="hidden sm:block absolute top-[46%] left-[1.5%] animate-fly-c">
          <MiniDroneBot bodyColor="#0284C7" shellFill="#E0F2FE" visorAccent="#34D399" wingFill="#A7F3D0" size={64} />
        </div>

        {/* 4. Mid-Right Peach-Amber Bot */}
        <div className="hidden md:block absolute top-[42%] right-[2%] animate-fly-d">
          <MiniDroneBot bodyColor="#EA580C" shellFill="#FFEDD5" visorAccent="#FBBF24" wingFill="#FDE68A" size={66} />
        </div>

        {/* 5. Bottom-Left Emerald-Cyan Bot */}
        <div className="absolute bottom-6 left-[4%] sm:left-[7%] animate-fly-d">
          <MiniDroneBot bodyColor="#059669" shellFill="#D1FAE5" visorAccent="#38BDF8" wingFill="#E0F2FE" size={68} />
        </div>

        {/* 6. Bottom-Right Orchid-Pink Bot */}
        <div className="hidden sm:block absolute bottom-8 right-[5%] animate-fly-a">
          <MiniDroneBot bodyColor="#9333EA" shellFill="#F3E8FF" visorAccent="#F472B6" wingFill="#FBCFE8" size={72} />
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-10" aria-hidden="true">
      {/* 1. Top-Left Margin Bot */}
      <div className="hidden sm:block absolute top-20 left-[1.5%] animate-studio-bot-a">
        <MiniDroneBot bodyColor="#7C3AED" shellFill="#EDE9FE" visorAccent="#38BDF8" wingFill="#BAE6FD" size={64} />
      </div>

      {/* 2. Top-Right Margin Bot */}
      <div className="hidden sm:block absolute top-24 right-[1.5%] animate-studio-bot-b">
        <MiniDroneBot bodyColor="#DB2777" shellFill="#FFE4EC" visorAccent="#FDE047" wingFill="#FFD1DC" size={62} />
      </div>

      {/* 3. Mid-Left Edge Bot */}
      <div className="hidden lg:block absolute top-[46%] left-[1%] animate-fly-c">
        <MiniDroneBot bodyColor="#0284C7" shellFill="#E0F2FE" visorAccent="#34D399" wingFill="#A7F3D0" size={60} />
      </div>

      {/* 4. Mid-Right Edge Bot */}
      <div className="hidden lg:block absolute top-[44%] right-[1%] animate-fly-d">
        <MiniDroneBot bodyColor="#EA580C" shellFill="#FFEDD5" visorAccent="#FBBF24" wingFill="#FDE68A" size={62} />
      </div>

      {/* 5. Bottom-Left Corner Bot */}
      <div className="absolute bottom-5 left-[2%] animate-fly-d">
        <MiniDroneBot bodyColor="#059669" shellFill="#D1FAE5" visorAccent="#38BDF8" wingFill="#E0F2FE" size={60} />
      </div>

      {/* 6. Bottom-Right Upper Margin Bot (clear of BUNGA Floating Widget) */}
      <div className="hidden md:block absolute bottom-28 right-[2%] animate-fly-b">
        <MiniDroneBot bodyColor="#9333EA" shellFill="#F3E8FF" visorAccent="#F472B6" wingFill="#FBCFE8" size={58} />
      </div>
    </div>
  );
};
