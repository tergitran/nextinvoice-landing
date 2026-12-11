import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { PageIntro } from "@/components/site/PageIntro";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Container, CtaBand, reveal } from "@/components/site/blocks";
import { FAQ_GROUPS } from "@/content/support";

const TITLE = "Câu hỏi thường gặp về Next Invoice";
const DESCRIPTION =
  "Giải đáp về cách kết nối mã số thuế, đồng bộ hóa đơn, cách tính hạn mức, file XML, PDF gốc và bảng kê Excel trên Next Invoice.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/cau-hoi-thuong-gap" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_GROUPS.flatMap((g) => g.items).map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <main>
        <PageIntro crumb="Câu hỏi thường gặp" title={TITLE} lead="Những câu hỏi về cách kết nối mã số thuế, đồng bộ hóa đơn, cách tính hạn mức và các file tải về." />
        <section className="py-16">
          <Container className="grid gap-12 lg:grid-cols-[220px_1fr]">
            <nav aria-label="Nhóm câu hỏi" className="hidden lg:block">
              <ul className="sticky top-24 space-y-2 text-[15px]">
                {FAQ_GROUPS.map((g, i) => (
                  <li key={g.title}>
                    <a href={`#nhom-${i + 1}`} className="text-slate-600 hover:text-blue-700">{g.title}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="max-w-3xl space-y-14">
              {FAQ_GROUPS.map((group, i) => (
                <section key={group.title} {...reveal()} id={`nhom-${i + 1}`} className="scroll-mt-24">
                  <h2 className="text-[24px] font-semibold text-slate-900">{group.title}</h2>
                  <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
                    {group.items.map((item) => (
                      <details key={item.q} className="group py-5">
                        <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[17px] font-medium text-slate-900">
                          {item.q}
                          <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180" aria-hidden />
                        </summary>
                        <p className="mt-3 text-[16px] leading-relaxed text-slate-600">{item.a}</p>
                        {item.link && (
                          <Link href={item.link.href} className="mt-3 inline-block text-[15px] font-semibold text-blue-700 hover:underline">
                            Xem trang {item.link.label}
                          </Link>
                        )}
                      </details>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </Container>
        </section>
        <CtaBand title="Thử ngay với mã số thuế của bạn" lead="Tài khoản mới có sẵn hạn mức hóa đơn để dùng thử với dữ liệu thật trên Cổng Thuế." />
      </main>
      <SiteFooter />
    </>
  );
}
