import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SiteFooter } from "@/components/site/SiteFooter";
import { HeroVisual } from "@/components/site/HeroVisual";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Container, CtaBand, PrimaryCta, SectionHeading, reveal } from "@/components/site/blocks";
import { FEATURES, featureHref } from "@/content/features";
import { HOME } from "@/content/home";
import { TOOL_NAV } from "@/lib/site";
import { shareMetadata } from "@/lib/share-metadata";
import { buttonClass } from "@/components/site/button-styles";

const shareCopy = {
  title: "Fintra – Đồng bộ và quản lý hóa đơn điện tử",
  description: "Đồng bộ hóa đơn mua vào, bán ra từ Cổng Thuế. Tải XML, PDF gốc và xuất bảng kê Excel.",
};

export const metadata: Metadata = {
  title: { absolute: HOME.metaTitle },
  description: HOME.metaDescription,
  alternates: { canonical: "/" },
  openGraph: { ...shareMetadata.openGraph, ...shareCopy, url: "/" },
  twitter: { ...shareMetadata.twitter, ...shareCopy },
};

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="overflow-x-clip bg-soft-hero">
          <Container className="grid items-center gap-14 py-16 lg:grid-cols-[1fr_1.15fr] lg:pb-0 lg:pt-10">
            <div className="anim-fade-up lg:pb-16">
              <h1 className="text-balance text-[34px] font-semibold leading-[1.2] tracking-tight text-slate-900 sm:text-[42px]">{HOME.heading}</h1>
              <p className="mt-5 text-[18px] leading-relaxed text-slate-600">{HOME.lead}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryCta />
                <Link
                  href="/bang-gia"
                  className={buttonClass("secondary")}
                >
                  Xem bảng giá
                </Link>
              </div>
              <ul className="mt-8 space-y-2.5">
                {HOME.heroPoints.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[15px] text-slate-700">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="anim-fade-up lg:self-end" style={{ "--delay": "150ms" } as React.CSSProperties}>
              <HeroVisual shot={HOME.heroImage} />
            </div>
          </Container>
        </section>

        <section className="py-20">
          <Container>
            <SectionHeading title={HOME.featuresTitle} lead={HOME.featuresLead} />
            <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f, i) => {
                const summary = HOME.featureSummaries[f.slug];
                return (
                  <li key={f.slug} className="flex flex-col bg-white p-7 transition-colors duration-300 hover:bg-blue-50/40" {...reveal(i)}>
                    <f.icon className="h-6 w-6 text-blue-600" aria-hidden />
                    <h3 className="mt-4 text-[19px] font-semibold text-slate-900">{f.navLabel}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-500">{summary.before}</p>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-700">{summary.after}</p>
                    <Link href={featureHref(f.slug)} className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-blue-700 hover:underline">
                      Xem chi tiết <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </li>
                );
              })}
              <li className="flex flex-col justify-center bg-slate-50 p-7" {...reveal(FEATURES.length)}>
                <p className="text-[15px] leading-relaxed text-slate-600">{HOME.featuresAside}</p>
                <PrimaryCta className="mt-5 self-start">Tạo tài khoản</PrimaryCta>
              </li>
            </ul>
          </Container>
        </section>

        <section className="bg-soft-section py-20">
          <Container>
            <SectionHeading title={HOME.stepsTitle} />
            <ol className="mt-12 grid gap-8 md:grid-cols-3">
              {HOME.steps.map((s, i) => (
                <li key={s.title} className="border-t-2 border-blue-600 pt-5" {...reveal(i)}>
                  <span className="text-sm font-semibold text-blue-700">Bước {i + 1}</span>
                  <h3 className="mt-2 text-[19px] font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section className="py-20">
          <Container>
            <SectionHeading title={HOME.audienceTitle} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {HOME.audiences.map((a, i) => (
                <article key={a.title} className="rounded-xl border border-slate-200 p-8 transition-shadow duration-300 hover:shadow-lg hover:shadow-slate-200/60" {...reveal(i)}>
                  <h3 className="text-[21px] font-semibold text-slate-900">{a.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{a.body}</p>
                  <ul className="mt-5 space-y-2.5">
                    {a.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-[15px] text-slate-700">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="py-20">
          <Container>
            <SectionHeading title={HOME.toolsTitle} lead={HOME.toolsLead} />
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {TOOL_NAV.map((t, i) => (
                <li key={t.href} {...reveal(i)}>
                  <Link href={t.href} className="group block h-full rounded-xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100/70">
                    <h3 className="text-[17px] font-semibold text-slate-900 group-hover:text-blue-700">{t.label}</h3>
                    <p className="mt-2 text-[15px] text-slate-600">{t.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <CtaBand title={HOME.ctaTitle} lead={HOME.ctaLead} />
      </main>
      <SiteFooter />
    </>
  );
}
