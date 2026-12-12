import Image from "next/image";
import { FileCheck2, FileSpreadsheet, RefreshCw, ShieldCheck } from "lucide-react";
import type { Screenshot } from "@/content/features";
import { ScreenshotFrame } from "./blocks";

type FloatingCard = {
  icon: typeof RefreshCw;
  tone: string;
  title: string;
  detail: string;
  /** Position next to the screenshot alone, below the lg breakpoint. */
  position: string;
  /** Position in the wide layout with the person. */
  wide: string;
  /** Offset from the card's resting place to the person, where the fly-out starts on wide screens. */
  fromX: number;
  fromY: number;
  delay: number;
};

/** Cards around the hero screenshot. Every line states a product behaviour, not a made-up figure. */
const CARDS: FloatingCard[] = [
  {
    icon: RefreshCw,
    tone: "bg-emerald-50 text-emerald-600",
    title: "Đồng bộ tự động",
    detail: "Lấy hóa đơn mới mỗi ngày",
    position: "-left-4 top-6",
    wide: "lg:-left-8 lg:top-[72px]",
    fromX: 350,
    fromY: 190,
    delay: 0,
  },
  {
    icon: ShieldCheck,
    tone: "bg-violet-50 text-violet-600",
    title: "Người bán đang hoạt động",
    detail: "Kiểm tra trạng thái mã số thuế",
    position: "-right-4 top-6",
    wide: "lg:right-auto lg:top-0 lg:left-[26%]",
    fromX: 150,
    fromY: 260,
    delay: 1800,
  },
  {
    icon: FileCheck2,
    tone: "bg-blue-50 text-blue-600",
    title: "Hóa đơn gốc hàng loạt",
    detail: "Hóa đơn mua vào và bán ra",
    position: "-left-4 bottom-6",
    wide: "lg:-left-6 lg:bottom-auto lg:top-[290px]",
    fromX: 340,
    fromY: -30,
    delay: 1200,
  },
  {
    icon: FileSpreadsheet,
    tone: "bg-amber-50 text-amber-600",
    title: "Bảng kê chi tiết",
    detail: "Hóa đơn hàng hóa, dịch vụ",
    position: "-right-4 -bottom-6",
    wide: "lg:right-auto lg:bottom-28 lg:left-[30%]",
    fromX: 135,
    fromY: -150,
    delay: 2400,
  },
];

/**
 * Hero illustration. On wide screens an accountant stands on the bottom edge of the hero and gestures
 * at the product screenshot; on smaller screens only the screenshot and cards are shown.
 */
export function HeroVisual({ shot }: { shot: Screenshot }) {
  return (
    <div className="relative lg:h-[580px]">
      <div aria-hidden className="pointer-events-none absolute -inset-8">
        <div className="absolute right-0 top-4 h-72 w-72 rounded-full bg-violet-300/40 blur-3xl" />
        <div className="absolute bottom-10 left-0 h-56 w-56 rounded-full bg-blue-300/40 blur-3xl" />
        <div className="absolute bottom-24 right-24 h-44 w-44 rounded-full bg-orange-200/50 blur-3xl" />
      </div>

      {/* Soft disc behind the person */}
      <div
        aria-hidden
        className="absolute -right-6 bottom-0 hidden h-[440px] w-[440px] rounded-full bg-gradient-to-br from-blue-200/70 via-violet-200/60 to-white/0 lg:block"
      />

      <div className="relative rounded-2xl bg-white/50 p-2 ring-1 ring-white/70 backdrop-blur-sm lg:absolute lg:left-0 lg:top-[88px] lg:w-[64%]">
        <ScreenshotFrame shot={shot} priority />
      </div>

      <Image
        src="/hero-accountant.webp"
        alt="Kế toán viên giới thiệu Next Invoice"
        width={900}
        height={1409}
        priority
        sizes="380px"
        className="pointer-events-none absolute bottom-0 right-0 z-10 hidden h-[580px] w-auto select-none drop-shadow-[0_24px_30px_rgba(30,41,90,0.18)] lg:block"
      />

      {CARDS.map((c, i) => (
        <div
          key={c.title}
          aria-hidden
          className={`anim-fly-out absolute z-20 hidden sm:block ${c.position} ${c.wide}`}
          style={
            {
              "--from-x": `${c.fromX}px`,
              "--from-y": `${c.fromY}px`,
              "--fly-delay": `${450 + i * 160}ms`,
            } as React.CSSProperties
          }
        >
          <div
            className="anim-float flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-[0_16px_36px_-12px_rgba(30,41,90,0.28)] ring-1 ring-slate-900/5"
            style={{ "--delay": `${c.delay}ms` } as React.CSSProperties}
          >
            <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${c.tone}`}>
              <c.icon className="h-[18px] w-[18px]" />
            </span>
            <span>
              <span className="block text-[13px] font-semibold text-slate-900">{c.title}</span>
              <span className="block text-[12px] text-slate-500">{c.detail}</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
