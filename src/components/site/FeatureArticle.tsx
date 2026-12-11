import Link from "next/link";
import { ArrowRight, Check, Info } from "lucide-react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { Container, CtaBand, ScreenshotFrame, SectionHeading, reveal } from "./blocks";
import { FeatureListSection } from "./FeatureListSection";
import { featureHref, getFeature, type FeaturePage } from "@/content/features";

type Props = {
  page: FeaturePage;
  actions: React.ReactNode;
  cta: { title: string; lead: string; action?: React.ReactNode };
};

/** Layout shared by feature pages and the Chrome extension page. */
export function FeatureArticle({ page, actions, cta }: Props) {
  const related = page.related.map(getFeature).filter((f) => f !== undefined);

  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-slate-200 bg-soft-hero">
          <Container className="py-12 lg:py-16">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-700">Trang chủ</Link>
              <span className="mx-2" aria-hidden>/</span>
              <span className="text-slate-700">{page.navLabel}</span>
            </nav>
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
              <div className="anim-fade-up">
                <h1 className="text-[32px] font-semibold leading-[1.2] tracking-tight text-slate-900 sm:text-[40px]">{page.heading}</h1>
                <p className="mt-5 text-[18px] leading-relaxed text-slate-600">{page.lead}</p>
                <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
              </div>
              <div className="anim-fade-up" style={{ "--delay": "150ms" } as React.CSSProperties}>
                <ScreenshotFrame shot={page.heroImage} priority />
              </div>
            </div>
          </Container>
        </section>

        <section className="py-16 lg:py-20">
          <Container className="space-y-16 lg:space-y-20">
            {page.blocks.map((block, i) => (
              <article key={block.title} {...reveal()} className={block.image ? "grid items-center gap-10 lg:grid-cols-2 lg:gap-16" : "max-w-3xl"}>
                <div className={block.image && i % 2 === 1 ? "lg:order-2" : undefined}>
                  <h2 className="text-[24px] font-semibold leading-snug text-slate-900 sm:text-[28px]">{block.title}</h2>
                  {block.paragraphs.map((p) => (
                    <p key={p} className="mt-4 text-[17px] leading-relaxed text-slate-600">{p}</p>
                  ))}
                  {block.points && (
                    <ul className="mt-5 space-y-2.5">
                      {block.points.map((pt) => (
                        <li key={pt} className="flex gap-2.5 text-[16px] text-slate-700">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-blue-600" aria-hidden />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {block.image && <ScreenshotFrame shot={block.image} />}
              </article>
            ))}
          </Container>
        </section>

        {page.lists?.map((list) => <FeatureListSection key={list.title} list={list} />)}

        <section className="py-16">
          <Container>
            <div className="max-w-3xl rounded-xl border border-amber-200 bg-amber-50 p-6 sm:p-8" {...reveal()}>
              <h2 className="flex items-center gap-2 text-[19px] font-semibold text-slate-900">
                <Info className="h-5 w-5 text-amber-600" aria-hidden /> Cần biết trước khi dùng
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-slate-700">
                {page.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        {related.length > 0 && (
          <section className="border-t border-slate-200 bg-slate-50 py-16">
            <Container>
              <SectionHeading title="Tính năng liên quan" />
              <ul className="mt-8 grid gap-4 md:grid-cols-2">
                {related.map((r, i) => (
                  <li key={r.slug} {...reveal(i)}>
                    <Link href={featureHref(r.slug)} className="group flex h-full gap-4 rounded-xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100/70">
                      <r.icon className="h-6 w-6 shrink-0 text-blue-600" aria-hidden />
                      <span>
                        <span className="flex items-center gap-1.5 text-[17px] font-semibold text-slate-900 group-hover:text-blue-700">
                          {r.navLabel} <ArrowRight className="h-4 w-4" aria-hidden />
                        </span>
                        <span className="mt-1.5 block text-[15px] text-slate-600">{r.navDescription}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        )}

        <CtaBand title={cta.title} lead={cta.lead} action={cta.action} />
      </main>
      <SiteFooter />
    </>
  );
}
