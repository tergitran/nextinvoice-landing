import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Container, CtaBand, PrimaryCta, ScreenshotFrame, SectionHeading, reveal } from "@/components/site/blocks";
import { featureHref, getFeature } from "@/content/features";
import { SOLUTIONS, getSolution, solutionHref } from "@/content/solutions";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getSolution((await params).slug);
  if (!page) return {};
  const url = solutionHref(page.slug);
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: page.metaTitle, description: page.metaDescription, url },
  };
}

export default async function SolutionRoute({ params }: Props) {
  const page = getSolution((await params).slug);
  if (!page) notFound();
  const other = SOLUTIONS.find((s) => s.slug !== page.slug);

  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-slate-200 bg-soft-hero">
          <Container className="py-12 lg:py-16">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-700">Trang chủ</Link>
              <span className="mx-2" aria-hidden>/</span>
              <span>Giải pháp</span>
              <span className="mx-2" aria-hidden>/</span>
              <span className="text-slate-700">{page.navLabel}</span>
            </nav>
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
              <div className="anim-fade-up">
                <h1 className="text-[32px] font-semibold leading-[1.2] tracking-tight text-slate-900 sm:text-[40px]">{page.heading}</h1>
                <p className="mt-5 text-[18px] leading-relaxed text-slate-600">{page.lead}</p>
                <div className="mt-8"><PrimaryCta /></div>
              </div>
              <div className="anim-fade-up" style={{ "--delay": "150ms" } as React.CSSProperties}>
                <ScreenshotFrame shot={page.heroImage} priority />
              </div>
            </div>
          </Container>
        </section>

        <section className="py-16 lg:py-20">
          <Container className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <SectionHeading title={page.problemTitle} />
              {page.problem.map((p) => (
                <p key={p} className="mt-4 max-w-2xl text-[17px] leading-relaxed text-slate-600">{p}</p>
              ))}
            </div>
            <aside className="self-start rounded-xl border border-slate-200 bg-slate-50 p-7" {...reveal(1)}>
              <h2 className="text-[19px] font-semibold text-slate-900">{page.fitTitle}</h2>
              <ul className="mt-4 space-y-3">
                {page.fit.map((f) => (
                  <li key={f} className="flex gap-2.5 text-[16px] text-slate-700">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-blue-600" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </aside>
          </Container>
        </section>

        <section className="border-t border-slate-200 bg-slate-50 py-16 lg:py-20">
          <Container>
            <SectionHeading title={page.workflowTitle} />
            <ol className="mt-10 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
              {page.workflow.map((step, i) => {
                const feature = getFeature(step.feature);
                return (
                  <li key={step.title} {...reveal(i)} className="grid gap-3 p-6 sm:p-7 md:grid-cols-[180px_1fr_auto] md:items-start md:gap-8">
                    <span className="text-sm font-semibold uppercase tracking-wide text-blue-700">{step.when}</span>
                    <div>
                      <h3 className="text-[18px] font-semibold text-slate-900">{step.title}</h3>
                      <p className="mt-2 max-w-2xl text-[16px] leading-relaxed text-slate-600">{step.body}</p>
                    </div>
                    {feature && (
                      <Link href={featureHref(feature.slug)} className="inline-flex items-center gap-1.5 whitespace-nowrap text-[15px] font-semibold text-blue-700 hover:underline">
                        {feature.navLabel} <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
            {other && (
              <p className="mt-8 text-[15px] text-slate-600">
                Bạn làm theo mô hình khác?{" "}
                <Link href={solutionHref(other.slug)} className="font-semibold text-blue-700 hover:underline">
                  Xem giải pháp cho {other.navLabel.toLowerCase()}
                </Link>
              </p>
            )}
          </Container>
        </section>

        <CtaBand
          title="Thêm mã số thuế đầu tiên và xem hóa đơn của bạn"
          lead="Tài khoản mới có sẵn hạn mức hóa đơn để dùng thử với dữ liệu thật trên Cổng Thuế."
        />
      </main>
      <SiteFooter />
    </>
  );
}
