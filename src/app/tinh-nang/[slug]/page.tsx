import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Info } from "lucide-react";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Container, CtaBand, PrimaryCta, ScreenshotFrame, SectionHeading } from "@/components/site/blocks";
import { FeatureListSection } from "@/components/site/FeatureListSection";
import { FEATURES, featureHref, getFeature } from "@/content/features";
import { TOOL_NAV } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const feature = getFeature((await params).slug);
  if (!feature) return {};
  const url = featureHref(feature.slug);
  return {
    title: feature.metaTitle,
    description: feature.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: feature.metaTitle, description: feature.metaDescription, url },
  };
}

/** Free tools that a feature page points to, so readers can try without an account. */
const TOOL_FOR_FEATURE: Record<string, string> = {
  "tai-hoa-don-goc": "/tra-cuu-hoa-don-goc",
  "kiem-tra-ma-so-thue": "/tra-cuu-ma-so-thue",
};

export default async function FeatureRoute({ params }: Props) {
  const feature = getFeature((await params).slug);
  if (!feature) notFound();

  const related = feature.related.map(getFeature).filter((f) => f !== undefined);
  const tool = TOOL_NAV.find((t) => t.href === TOOL_FOR_FEATURE[feature.slug]);

  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-slate-200 bg-gradient-to-b from-blue-50/70 to-white">
          <Container className="py-12 lg:py-16">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-700">Trang chủ</Link>
              <span className="mx-2" aria-hidden>/</span>
              <span className="text-slate-700">{feature.navLabel}</span>
            </nav>
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
              <div>
                <h1 className="text-[32px] font-semibold leading-[1.2] tracking-tight text-slate-900 sm:text-[40px]">{feature.heading}</h1>
                <p className="mt-5 text-[18px] leading-relaxed text-slate-600">{feature.lead}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <PrimaryCta />
                  {tool && (
                    <Link href={tool.href} className="inline-flex h-12 items-center rounded-md border border-slate-300 bg-white px-6 text-[15px] font-semibold text-slate-800 hover:border-slate-400">
                      Thử {tool.label.toLowerCase()} miễn phí
                    </Link>
                  )}
                </div>
              </div>
              <ScreenshotFrame shot={feature.heroImage} priority />
            </div>
          </Container>
        </section>

        <section className="py-16 lg:py-20">
          <Container className="space-y-16 lg:space-y-20">
            {feature.blocks.map((block, i) => (
              <article
                key={block.title}
                className={block.image ? "grid items-center gap-10 lg:grid-cols-2 lg:gap-16" : "max-w-3xl"}
              >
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

        {feature.lists?.map((list) => <FeatureListSection key={list.title} list={list} />)}

        <section className="py-16">
          <Container>
            <div className="max-w-3xl rounded-xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
              <h2 className="flex items-center gap-2 text-[19px] font-semibold text-slate-900">
                <Info className="h-5 w-5 text-amber-600" aria-hidden /> Cần biết trước khi dùng
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-slate-700">
                {feature.notes.map((n) => (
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
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={featureHref(r.slug)} className="group flex h-full gap-4 rounded-xl border border-slate-200 bg-white p-6 hover:border-blue-300">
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

        <CtaBand
          title="Thử với hóa đơn thật của doanh nghiệp"
          lead="Tài khoản mới có sẵn hạn mức hóa đơn để dùng thử. Thêm mã số thuế và chọn khoảng ngày cần lấy."
        />
      </main>
      <SiteFooter />
    </>
  );
}
