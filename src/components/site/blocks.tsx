import Image from "next/image";
import { ACCOUNT_LINKS } from "@/lib/site";
import type { Screenshot } from "@/content/features";
import { cn } from "@/lib/utils";
import { buttonClass } from "./button-styles";

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

/** Product screenshot in a thin app frame. Screenshots are captures of the Next Invoice web app filled with sample data. */
export function ScreenshotFrame({ shot, priority, className }: { shot: Screenshot; priority?: boolean; className?: string }) {
  return (
    <figure className={cn("overflow-hidden rounded-xl transition-shadow duration-300 hover:shadow-[0_20px_50px_-16px_rgba(15,23,42,0.28)] border border-slate-200 bg-white shadow-[0_12px_40px_-12px_rgba(15,23,42,0.18)]", className)}>
      <div className="flex h-7 items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-3" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
      </div>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        priority={priority}
        sizes="(min-width: 1280px) 720px, (min-width: 1024px) 55vw, 100vw"
        className="h-auto w-full"
      />
    </figure>
  );
}

export function SectionHeading({ title, lead, className }: { title: string; lead?: string; className?: string }) {
  return (
    <div className={cn("max-w-3xl", className)} {...reveal()}>
      <h2 className="text-[28px] font-semibold leading-tight tracking-tight text-slate-900 sm:text-[32px]">{title}</h2>
      {lead && <p className="mt-3 text-[17px] leading-relaxed text-slate-600">{lead}</p>}
    </div>
  );
}

export function PrimaryCta({ className, children = "Dùng thử miễn phí" }: { className?: string; children?: React.ReactNode }) {
  return (
    <a
      href={ACCOUNT_LINKS.register}
      className={buttonClass("primary", "lg", className)}
    >
      {children}
    </a>
  );
}

/** Spread on an element to fade it in when it scrolls into view. `order` staggers items in a list. */
export function reveal(order = 0) {
  return { "data-reveal": true, style: { "--delay": `${Math.min(order, 6) * 80}ms` } as React.CSSProperties };
}

/** Closing call to action on a soft peach-to-blue band. Pass `action` to replace the default sign-up and login buttons. */
export function CtaBand({ title, lead, action }: { title: string; lead: string; action?: React.ReactNode }) {
  return (
    <section className="bg-soft-band">
      <Container className="flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center">
        <div className="max-w-2xl" {...reveal()}>
          <h2 className="text-[26px] font-semibold leading-tight tracking-tight text-slate-900 sm:text-[30px]">{title}</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-slate-600">{lead}</p>
        </div>
        <div {...reveal(1)}>
          {action ?? (
            <div className="flex flex-wrap gap-3">
              <PrimaryCta />
              <a
                href={ACCOUNT_LINKS.login}
                className={buttonClass("outline")}
              >
                Đăng nhập
              </a>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
