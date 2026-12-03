import { RotateCcw, RotateCw } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { DEFAULT_CARD_DATA, ORIGINAL_CARD_IMAGE } from '../types/card';
import { DecayingClock } from './DecayingClock';
import { PostcardBack } from './PostcardBack';

type StageState = 'sealed' | 'clock' | 'revealed';

export function EnvelopeStage() {
  const [stage, setStage] = useState<StageState>('sealed');
  const [isFlipped, setIsFlipped] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleOpenEnvelope = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setStage('revealed');
    } else {
      setStage('clock');
    }
  };

  const handleReplay = () => {
    setIsFlipped(false);
    setStage('sealed');
  };

  return (
    <div className="w-full">
      {stage === 'sealed' && (
        <div className="mx-auto max-w-2xl">
          <div
            role="button"
            tabIndex={0}
            aria-label="Nhấn vào con dấu sáp 9A2 để mở thiệp"
            onClick={handleOpenEnvelope}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpenEnvelope();
              }
            }}
            className="group relative mx-auto aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl border border-[#D4CBB8] bg-[#EAE2D3] shadow-[0_30px_65px_-22px_rgba(28,25,23,0.28)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2B5B6C]"
          >
            {/* Fine cotton paper grain */}
            <div className="absolute inset-0 paper-grain" />

            {/* Realistic Envelope Folds with Soft Layered Shading */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 800 500"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="envLeft" x1="0%" y1="0%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#E4DAC7" />
                  <stop offset="100%" stopColor="#DDD2BC" />
                </linearGradient>
                <linearGradient id="envRight" x1="100%" y1="0%" x2="0%" y2="50%">
                  <stop offset="0%" stopColor="#E2D8C4" />
                  <stop offset="100%" stopColor="#D9CEB8" />
                </linearGradient>
                <linearGradient id="envBottom" x1="50%" y1="100%" x2="50%" y2="0%">
                  <stop offset="0%" stopColor="#EDE5D6" />
                  <stop offset="100%" stopColor="#E4DAC8" />
                </linearGradient>
                <linearGradient id="envFlap" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#F5EFE3" />
                  <stop offset="100%" stopColor="#EAE1D0" />
                </linearGradient>
                <filter id="flapShadow" x="-10%" y="-10%" width="120%" height="130%">
                  <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#2A2015" floodOpacity="0.14" />
                </filter>
              </defs>

              <polygon points="0,0 400,265 0,500" fill="url(#envLeft)" />
              <polygon points="800,0 400,265 800,500" fill="url(#envRight)" />
              <polygon
                points="0,500 400,220 800,500"
                fill="url(#envBottom)"
                stroke="#CFC4AE"
                strokeWidth="1"
              />
              <path
                d="M0,0 L800,0 L422,272 Q400,288 378,272 Z"
                fill="url(#envFlap)"
                stroke="#D2C7B2"
                strokeWidth="1"
                filter="url(#flapShadow)"
              />
            </svg>

            {/* Subtle top-right postage motif */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-5 hidden sm:flex flex-col items-end opacity-55"
            >
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#5C5346]">
                4 Năm · Môn Sử
              </span>
            </div>

            <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 py-7 sm:py-9 text-center">
              <div className="mt-1">
                <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#766B5D]">
                  Thiệp Tri Ân
                </p>
                <h1 className="mt-1 font-display text-xl sm:text-3xl font-semibold text-[#1C1917]">
                  Kính gửi {DEFAULT_CARD_DATA.polaroidCaption}
                </h1>
              </div>

              {/* Hand-Poured Organic 9A2 Wax Seal */}
              <div className="relative flex flex-col items-center">
                <div className="relative h-24 w-24 sm:h-28 sm:w-28 transition-transform duration-300 group-hover:scale-105">
                  <svg
                    viewBox="0 0 120 120"
                    className="h-full w-full drop-shadow-[0_10px_18px_rgba(92,16,20,0.42)]"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id="waxBody" cx="38%" cy="32%" r="68%">
                        <stop offset="0%" stopColor="#B83639" />
                        <stop offset="55%" stopColor="#8F2225" />
                        <stop offset="100%" stopColor="#5C1114" />
                      </radialGradient>
                      <radialGradient id="waxInner" cx="60%" cy="65%" r="65%">
                        <stop offset="0%" stopColor="#9C272A" />
                        <stop offset="100%" stopColor="#6E1619" />
                      </radialGradient>
                    </defs>

                    {/* Organic melted wax silhouette */}
                    <path
                      d="M60,6 C72,5 82,11 91,15 C101,19 109,28 112,39 C116,50 115,61 112,72 C109,84 103,95 93,102 C83,109 71,114 59,113 C46,113 34,110 25,102 C16,94 9,84 7,71 C5,59 7,46 12,35 C18,24 26,15 37,10 C45,7 52,6 60,6 Z"
                      fill="url(#waxBody)"
                    />
                    {/* Pressed stamp ring */}
                    <circle
                      cx="60"
                      cy="60"
                      r="39"
                      fill="url(#waxInner)"
                      stroke="rgba(255,220,215,0.22)"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="34"
                      fill="none"
                      stroke="rgba(50,8,10,0.45)"
                      strokeWidth="1"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center font-display text-2xl sm:text-[26px] font-bold tracking-wider text-[#F9E8E4] drop-shadow-[0_1px_1px_rgba(40,5,6,0.7)]">
                    9A2
                  </span>
                </div>

                <span className="mt-3 text-xs sm:text-sm font-medium text-[#2B5B6C] group-hover:underline">
                  Nhấn vào dấu sáp 9A2 để mở
                </span>
              </div>

              <div className="text-[11px] tracking-wide text-[#766B5D]">
                Tập thể lớp 9A2
              </div>
            </div>
          </div>
        </div>
      )}

      {stage === 'clock' && (
        <DecayingClock onComplete={() => setStage('revealed')} />
      )}

      {stage === 'revealed' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="space-y-4"
        >
          <div className="perspective-1600 mx-auto w-full max-w-5xl">
            <div
              className={`relative aspect-[1920/1065] w-full preserve-3d transition-transform duration-700 ease-out ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              <div className="backface-hidden absolute inset-0 overflow-hidden rounded-xl border border-[#D8D0C0] bg-[#4E7D8E] shadow-[0_28px_70px_-20px_rgba(28,25,23,0.3)]">
                {!imgError ? (
                  <img
                    src={ORIGINAL_CARD_IMAGE}
                    alt="Tấm thiệp tri ân cô Trần Khánh Ly"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#4E7D8E] p-8 text-center text-[#FAF6EE]">
                    <p className="font-display text-2xl font-semibold">
                      {DEFAULT_CARD_DATA.polaroidCaption}
                    </p>
                    <p className="mt-3 max-w-xl text-sm opacity-90">
                      {DEFAULT_CARD_DATA.letterBody}
                    </p>
                  </div>
                )}
              </div>

              <div className="backface-hidden rotate-y-180 absolute inset-0 shadow-[0_28px_70px_-20px_rgba(28,25,23,0.3)]">
                <PostcardBack cardData={DEFAULT_CARD_DATA} />
              </div>
            </div>
          </div>

          <div className="no-print mx-auto flex max-w-5xl items-center justify-between pt-1">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[#57534E] transition-colors hover:bg-[#E8E1D3] hover:text-[#1C1917] cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Đóng lại</span>
            </button>

            <button
              type="button"
              onClick={() => setIsFlipped((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D4CBB8] bg-white px-4 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#EFEAE0] cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCw className="h-3.5 w-3.5 text-[#2B5B6C]" aria-hidden="true" />
              <span>{isFlipped ? 'Xem mặt trước' : 'Lật mặt sau'}</span>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
