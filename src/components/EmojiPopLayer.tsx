import React, { useEffect, useRef, useState } from 'react';

const MULTIMEDIA_EMOJIS = ['🤖', '💻', '🎬', '🎧', '🎨', '📱', '🎮'] as const;

interface EmojiParticle {
  id: number;
  emoji: string;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rotate: number;
  delay: number;
  size: number;
}

const MAX_ACTIVE_PARTICLES = 24;
const PARTICLE_LIFETIME_MS = 960;

export const EmojiPopLayer: React.FC = () => {
  const [particles, setParticles] = useState<EmojiParticle[]>([]);
  const nextIdRef = useRef(1);
  const emojiCursorRef = useRef(0);
  const lastSpawnAtRef = useRef(0);
  const timersRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (prefersReduced) return;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        'button, a, [role="button"], select, input[type="range"]',
      ) as HTMLElement | null;
      if (!interactive) return;
      if (interactive.matches(':disabled') || interactive.getAttribute('aria-disabled') === 'true') {
        return;
      }

      const now = performance.now();
      // Slight debounce so rapid double-clicks don't clutter the screen
      if (now - lastSpawnAtRef.current < 110) return;
      lastSpawnAtRef.current = now;

      let originX = e.clientX;
      let originY = e.clientY;
      // Handle keyboard-triggered clicks (Enter/Space) using element center
      if (originX === 0 && originY === 0) {
        const rect = interactive.getBoundingClientRect();
        originX = rect.left + rect.width / 2;
        originY = rect.top + rect.height / 2;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const clampedX = Math.max(28, Math.min(vw - 28, originX));
      const clampedY = Math.max(48, Math.min(vh - 28, originY));

      // Gentle 3-emoji fan arc floating smoothly upward around the click
      const count = 3;
      const fanOffsets = [-26, 0, 26];
      const baseIndex = emojiCursorRef.current;
      emojiCursorRef.current = (baseIndex + count) % MULTIMEDIA_EMOJIS.length;

      const createdIds: number[] = [];
      const newItems: EmojiParticle[] = [];

      for (let i = 0; i < count; i += 1) {
        const id = nextIdRef.current++;
        createdIds.push(id);
        const emoji = MULTIMEDIA_EMOJIS[(baseIndex + i) % MULTIMEDIA_EMOJIS.length];
        const jitterX = (Math.random() - 0.5) * 14;
        const dx = fanOffsets[i] + jitterX;
        const dy = -(42 + i * 6 + Math.random() * 14);
        const rotate = (fanOffsets[i] === 0 ? (Math.random() > 0.5 ? 10 : -10) : fanOffsets[i] * 0.45);
        newItems.push({
          id,
          emoji,
          x: clampedX,
          y: clampedY,
          dx,
          dy,
          rotate,
          delay: i * 45,
          size: 18 + Math.round(Math.random() * 5),
        });
      }

      setParticles((prev) => {
        const merged = [...prev, ...newItems];
        return merged.length > MAX_ACTIVE_PARTICLES
          ? merged.slice(merged.length - MAX_ACTIVE_PARTICLES)
          : merged;
      });

      const timer = window.setTimeout(() => {
        timersRef.current.delete(timer);
        setParticles((prev) => prev.filter((p) => !createdIds.includes(p.id)));
      }, PARTICLE_LIFETIME_MS);
      timersRef.current.add(timer);
    };

    document.addEventListener('click', handleClick, true);
    return () => {
      document.removeEventListener('click', handleClick, true);
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current.clear();
    };
  }, []);

  if (particles.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="emoji-pop-item"
          style={
            {
              left: `${p.x}px`,
              top: `${p.y}px`,
              fontSize: `${p.size}px`,
              animationDelay: `${p.delay}ms`,
              '--pop-dx': `${p.dx}px`,
              '--pop-dy': `${p.dy}px`,
              '--pop-rot': `${p.rotate}deg`,
            } as React.CSSProperties
          }
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
};
