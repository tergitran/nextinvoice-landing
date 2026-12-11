import Link from "next/link";
import { Info } from "lucide-react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { Container, CtaBand, reveal } from "./blocks";

type Props = {
  title: string;
  lead: string;
  jsonLd: object;
  tool: React.ReactNode;
  steps: { title: string; body: string }[];
  notes: string[];
  /** Feature page that does the same job inside an account. */
  feature: { href: string; label: string; body: string };
};

/** Shared layout for the free public tools. Everything but the tool itself is hidden when printing. */
export function ToolPage({ title, lead, jsonLd, tool, steps, notes, feature }: Props) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <main>
        <section className="border-b border-slate-200 bg-soft-hero print:hidden">
          <Container className="py-10 lg:py-12">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-700">Trang chủ</Link>
              <span className="mx-2" aria-hidden>/</span>
              <span>Công cụ miễn phí</span>
            </nav>
            <h1 className="anim-fade-up mt-6 max-w-3xl text-[30px] font-semibold leading-[1.2] tracking-tight text-slate-900 sm:text-[36px]">{title}</h1>
            <p style={{ "--delay": "150ms" } as React.CSSProperties} className="anim-fade-up mt-4 max-w-3xl text-[17px] leading-relaxed text-slate-600">{lead}</p>
          </Container>
        </section>

        <section className="py-10 print:p-0">
          <Container className="print:max-w-none print:p-0">{tool}</Container>
        </section>

        <section className="border-t border-slate-200 bg-slate-50 py-16 print:hidden">
          <Container className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-[24px] font-semibold text-slate-900">Cách dùng</h2>
              <ol className="mt-6 space-y-5">
                {steps.map((s, i) => (
                  <li key={s.title} {...reveal(i)} className="grid grid-cols-[32px_1fr] gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">{i + 1}</span>
                    <div>
                      <h3 className="text-[17px] font-semibold text-slate-900">{s.title}</h3>
                      <p className="mt-1 text-[16px] leading-relaxed text-slate-600">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="space-y-6">
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
                <h2 className="flex items-center gap-2 text-[18px] font-semibold text-slate-900">
                  <Info className="h-5 w-5 text-amber-600" aria-hidden /> Cần biết
                </h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-slate-700">
                  {notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="text-[18px] font-semibold text-slate-900">Trong tài khoản Next Invoice</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{feature.body}</p>
                <Link href={feature.href} className="mt-3 inline-block text-[15px] font-semibold text-blue-700 hover:underline">
                  Xem tính năng {feature.label}
                </Link>
              </div>
            </div>
          </Container>
        </section>

        <div className="print:hidden">
          <CtaBand
            title="Cần làm việc này với nhiều hóa đơn mỗi kỳ?"
            lead="Next Invoice tự đồng bộ hóa đơn từ Cổng Thuế, lưu XML, tải PDF gốc và xuất bảng kê cho mọi mã số thuế bạn quản lý."
          />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

export function toolJsonLd(name: string, path: string, description: string, siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    url: `${siteUrl}${path}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "All",
    description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "VND" },
  };
}
