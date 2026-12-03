import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { ORIGINAL_CARD_IMAGE } from '../types/card';

interface DecayingClockProps {
  onComplete: () => void;
}

const ASH_MOTES = [
  { x: '18%', y: '28%', dx: -22, dy: -36, size: 3, delay: 0.5 },
  { x: '78%', y: '24%', dx: 24, dy: -32, size: 2.5, delay: 0.7 },
  { x: '26%', y: '74%', dx: -18, dy: 28, size: 3, delay: 0.85 },
  { x: '74%', y: '76%', dx: 22, dy: 26, size: 2.5, delay: 0.95 },
  { x: '44%', y: '18%', dx: 8, dy: -34, size: 2, delay: 1.1 },
  { x: '58%', y: '82%', dx: -10, dy: 30, size: 3, delay: 1.2 },
  { x: '14%', y: '54%', dx: -26, dy: -8, size: 2.5, delay: 1.3 },
  { x: '86%', y: '52%', dx: 28, dy: -10, size: 2, delay: 1.4 },
  { x: '36%', y: '42%', dx: -14, dy: -24, size: 2, delay: 1.0 },
  { x: '64%', y: '60%', dx: 16, dy: 22, size: 2.5, delay: 1.15 },
];

export function DecayingClock({ onComplete }: DecayingClockProps) {
  const [phase, setPhase] = useState<'spinning' | 'restoring'>('spinning');

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase('restoring'), 2350);
    const t2 = window.setTimeout(() => onComplete(), 3150);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <div
      className="relative mx-auto aspect-[1920/1065] w-full max-w-5xl overflow-hidden rounded-xl border border-[#D4CBB8] bg-[#2C241B] shadow-[0_28px_70px_-20px_rgba(28,25,23,0.32)] select-none"
      aria-label="Đồng hồ mặt kính xanh trong suốt đang quay nhanh"
    >
      {/* Card Underneath: Smoothly weathers into aged sepia/patina while clock spins, then restores */}
      <motion.img
        src={ORIGINAL_CARD_IMAGE}
        alt="Tấm thiệp tri ân cô Trần Khánh Ly"
        referrerPolicy="no-referrer"
        initial={{ filter: 'sepia(0) contrast(1) brightness(1) saturate(1)' }}
        animate={
          phase === 'spinning'
            ? {
                filter: [
                  'sepia(0.1) contrast(1.02) brightness(0.96) saturate(0.92)',
                  'sepia(0.72) contrast(1.16) brightness(0.76) saturate(0.55)',
                  'sepia(0.82) contrast(1.2) brightness(0.68) saturate(0.42)',
                ],
              }
            : { filter: 'sepia(0) contrast(1) brightness(1) saturate(1)' }
        }
        transition={{
          duration: phase === 'spinning' ? 2.15 : 0.75,
          ease: 'easeInOut',
        }}
        className="h-full w-full object-cover"
      />

      {/* Organic Procedural Parchment Rot & Edge Erosion Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'spinning' ? 1 : 0 }}
        transition={{ duration: phase === 'spinning' ? 1.1 : 0.7, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0"
      >
        <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <filter id="organicRotNoise" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.018"
                numOctaves="4"
                seed="14"
                result="noise"
              />
              <feColorMatrix
                type="matrix"
                values="
                  0.28 0 0 0 0.08
                  0.22 0 0 0 0.05
                  0.12 0 0 0 0.02
                  0    0 0 1.4 -0.35"
                in="noise"
                result="coloredNoise"
              />
            </filter>

            <filter id="fineFiberDecay" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.08"
                numOctaves="3"
                seed="5"
                result="grain"
              />
              <feColorMatrix
                type="matrix"
                values="
                  0 0 0 0 0.16
                  0 0 0 0 0.11
                  0 0 0 0 0.06
                  0 0 0 0.45 0"
                in="grain"
              />
            </filter>
          </defs>

          <rect
            width="100%"
            height="100%"
            filter="url(#organicRotNoise)"
            style={{ mixBlendMode: 'multiply' }}
          />
          <rect
            width="100%"
            height="100%"
            filter="url(#fineFiberDecay)"
            style={{ mixBlendMode: 'multiply' }}
          />
        </svg>

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, transparent 38%, rgba(46, 33, 19, 0.42) 76%, rgba(22, 15, 8, 0.84) 100%)',
          }}
        />

        {ASH_MOTES.map((mote, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{
              opacity: [0, 0.75, 0],
              x: mote.dx,
              y: mote.dy,
            }}
            transition={{ duration: 1.3, delay: mote.delay, ease: 'easeOut' }}
            className="absolute rounded-full bg-[#D6C3A5]/80 blur-[0.5px]"
            style={{
              left: mote.x,
              top: mote.y,
              width: mote.size,
              height: mote.size,
            }}
          />
        ))}
      </motion.div>

      {/* Translucent Blue Glass Clock Face Centered Over the Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={
          phase === 'restoring'
            ? { opacity: 0, scale: 1.08, filter: 'blur(6px)' }
            : { opacity: 1, scale: 1, filter: 'blur(0px)' }
        }
        transition={{
          duration: phase === 'restoring' ? 0.75 : 0.35,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="relative h-56 w-56 sm:h-76 sm:w-76 rounded-full">
          <svg
            viewBox="0 0 280 280"
            className="h-full w-full drop-shadow-[0_12px_32px_rgba(14,58,76,0.34)]"
          >
            <defs>
              <radialGradient id="glassBlueDial" cx="38%" cy="32%" r="68%">
                <stop offset="0%" stopColor="rgba(186, 230, 253, 0.28)" />
                <stop offset="55%" stopColor="rgba(56, 163, 199, 0.16)" />
                <stop offset="100%" stopColor="rgba(26, 95, 122, 0.3)" />
              </radialGradient>
              <linearGradient id="glassRim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(224, 242, 254, 0.88)" />
                <stop offset="50%" stopColor="rgba(103, 198, 227, 0.48)" />
                <stop offset="100%" stopColor="rgba(186, 230, 253, 0.8)" />
              </linearGradient>
              <filter id="handShadow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="2" stdDeviation="2.2" floodColor="#082430" floodOpacity="0.48" />
              </filter>
            </defs>

            {/* Translucent Blue Glass Disc */}
            <circle
              cx="140"
              cy="140"
              r="128"
              fill="url(#glassBlueDial)"
              stroke="url(#glassRim)"
              strokeWidth="2"
            />

            {/* Fine Inner Hairline Ring */}
            <circle
              cx="140"
              cy="140"
              r="112"
              fill="none"
              stroke="rgba(224, 242, 254, 0.32)"
              strokeWidth="0.8"
            />

            {/* 60 Crisp Minimalist Dial Ticks */}
            {Array.from({ length: 60 }).map((_, idx) => {
              const isHour = idx % 5 === 0;
              return (
                <line
                  key={idx}
                  x1="140"
                  y1="16"
                  x2="140"
                  y2={isHour ? '29' : '22'}
                  stroke={
                    isHour
                      ? 'rgba(240, 249, 255, 0.9)'
                      : 'rgba(186, 230, 253, 0.45)'
                  }
                  strokeWidth={isHour ? '2' : '1'}
                  strokeLinecap="round"
                  transform={`rotate(${idx * 6} 140 140)`}
                />
              );
            })}

            {/* Hour Hand: Sculpted Spade / Breguet-Style Hand pivoted strictly at (140, 140) */}
            <motion.g
              initial={{ rotate: 300 }}
              animate={{ rotate: 1740 }}
              transition={{ duration: 2.35, ease: [0.35, 0.05, 0.85, 0.95] }}
              style={{ transformOrigin: '140px 140px', transformBox: 'view-box' }}
              filter="url(#handShadow)"
            >
              {/* Counterweight tail + stem + spade tip */}
              <path
                d="M140,164 C143,164 145,160 143,155 L142.4,140 L142.8,103 C147.5,100 148.5,93 144.2,88 L140,68 L135.8,88 C131.5,93 132.5,100 137.2,103 L137.6,140 L137,155 C135,160 137,164 140,164 Z"
                fill="rgba(240, 249, 255, 0.94)"
                stroke="rgba(14, 74, 96, 0.78)"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              {/* Pierced spade cutout */}
              <circle cx="140" cy="94" r="3.2" fill="rgba(43, 128, 156, 0.55)" />
            </motion.g>

            {/* Minute Hand: Faceted Lance / Sword Hand pivoted strictly at (140, 140) */}
            <motion.g
              initial={{ rotate: 45 }}
              animate={{ rotate: 5445 }}
              transition={{ duration: 2.35, ease: [0.3, 0.04, 0.85, 0.95] }}
              style={{ transformOrigin: '140px 140px', transformBox: 'view-box' }}
              filter="url(#handShadow)"
            >
              {/* Left brighter facet */}
              <polygon
                points="140,168 136.2,140 137.6,72 140,32"
                fill="rgba(240, 249, 255, 0.96)"
              />
              {/* Right cooler blue facet */}
              <polygon
                points="140,168 143.8,140 142.4,72 140,32"
                fill="rgba(147, 217, 245, 0.92)"
              />
              {/* Crisp hand outline */}
              <polygon
                points="140,168 136.2,140 137.6,72 140,32 142.4,72 143.8,140"
                fill="none"
                stroke="rgba(14, 74, 96, 0.72)"
                strokeWidth="1"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Second Hand: Slender Needle with Ring Counterweight pivoted strictly at (140, 140) */}
            <motion.g
              initial={{ rotate: 0 }}
              animate={{ rotate: 8640 }}
              transition={{ duration: 2.35, ease: 'linear' }}
              style={{ transformOrigin: '140px 140px', transformBox: 'view-box' }}
            >
              <line
                x1="140"
                y1="170"
                x2="140"
                y2="24"
                stroke="rgba(186, 230, 253, 0.95)"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <circle
                cx="140"
                cy="165"
                r="4"
                fill="rgba(56, 189, 248, 0.35)"
                stroke="rgba(224, 242, 254, 0.92)"
                strokeWidth="1.3"
              />
            </motion.g>

            {/* Precision Center Hub */}
            <circle
              cx="140"
              cy="140"
              r="7.5"
              fill="rgba(240, 249, 255, 0.96)"
              stroke="rgba(14, 74, 96, 0.8)"
              strokeWidth="1.5"
            />
            <circle cx="140" cy="140" r="3" fill="rgba(43, 128, 156, 0.95)" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
