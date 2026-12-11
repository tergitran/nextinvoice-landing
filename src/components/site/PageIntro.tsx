import Link from "next/link";
import { Container } from "./blocks";

/** Text-only page header with breadcrumb, used by support pages. */
export function PageIntro({ crumb, title, lead }: { crumb: string; title: string; lead: string }) {
  return (
    <section className="border-b border-slate-200 bg-soft-hero">
      <Container className="py-12 lg:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-700">Trang chủ</Link>
          <span className="mx-2" aria-hidden>/</span>
          <span className="text-slate-700">{crumb}</span>
        </nav>
        <h1 className="anim-fade-up mt-8 max-w-3xl text-[32px] font-semibold leading-[1.2] tracking-tight text-slate-900 sm:text-[40px]">{title}</h1>
        <p style={{ "--delay": "150ms" } as React.CSSProperties} className="anim-fade-up mt-5 max-w-3xl text-[18px] leading-relaxed text-slate-600">{lead}</p>
      </Container>
    </section>
  );
}
