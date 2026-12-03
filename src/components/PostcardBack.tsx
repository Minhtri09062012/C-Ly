import { CardData } from '../types/card';

interface PostcardBackProps {
  cardData: CardData;
}

export function PostcardBack({ cardData }: PostcardBackProps) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#D8D0C0] bg-[#FAF6EE] paper-grain p-6 sm:p-10 text-[#1C1917] flex flex-col justify-between select-text">
      {/* Subtle inner archival frame */}
      <div className="pointer-events-none absolute inset-3 sm:inset-4 rounded-lg border border-[#E2DAC9]" />

      <div className="relative z-10 grid h-full grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        {/* Left Message Column */}
        <div className="md:col-span-7 flex flex-col justify-between md:border-r md:border-[#DDD4C3] md:pr-8">
          <div>
            <div className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#78716C]">
              Bưu thiếp tri ân · Lớp 9A2
            </div>
            <p className="mt-3 sm:mt-4 font-handwriting text-lg sm:text-xl lg:text-[22px] leading-[1.6] text-[#1C1917] whitespace-pre-line">
              {cardData.letterBody}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E6DFD0] flex items-center justify-between text-sm">
            <span className="font-handwriting text-xl sm:text-2xl font-semibold text-[#2B5B6C]">
              — Tập thể lớp 9A2
            </span>
            <span className="text-xs text-[#78716C]">{cardData.dateLabel}</span>
          </div>
        </div>

        {/* Right Address & Stamp Column */}
        <div className="md:col-span-5 flex flex-col justify-between">
          <div className="flex items-start justify-end gap-4">
            {/* Circular Postmark */}
            <div
              aria-hidden="true"
              className="hidden sm:flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#9E2A2B]/55 text-center text-[#9E2A2B]/80 -rotate-12 mt-3"
            >
              <span className="text-[10px] font-bold tracking-widest uppercase">
                9A2
              </span>
              <span className="my-0.5 h-px w-10 bg-[#9E2A2B]/40" />
              <span className="text-[9px] font-medium">4 Năm Sử</span>
            </div>

            {/* Archival Postage Stamp */}
            <div className="relative flex h-24 w-20 flex-col items-center justify-center border-2 border-[#2B5B6C] bg-white p-2 shadow-sm">
              <div className="flex h-full w-full flex-col items-center justify-center border border-[#2B5B6C]/40 px-1 text-center">
                <span className="font-display text-sm font-bold text-[#2B5B6C]">
                  9A2
                </span>
                <span className="mt-1 text-[9px] font-medium tracking-wider uppercase text-[#57534E]">
                  Môn Sử
                </span>
                <span className="mt-1 text-[9px] text-[#78716C]">4 Năm</span>
              </div>
            </div>
          </div>

          <div className="mt-6 md:mt-0 space-y-4 pb-2">
            <div className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#78716C]">
              Kính gửi
            </div>
            <div className="border-b border-[#D5CCB9] pb-1.5 font-display text-xl sm:text-2xl font-semibold text-[#1C1917]">
              {cardData.polaroidCaption}
            </div>
            <div className="border-b border-[#D5CCB9] pb-1.5 text-sm text-[#57534E]">
              {cardData.recipientLine}
            </div>
            <div className="border-b border-[#D5CCB9] pb-1.5 text-xs text-[#78716C]">
              Mãi trân trọng những bài giảng lịch sử hào hùng
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
