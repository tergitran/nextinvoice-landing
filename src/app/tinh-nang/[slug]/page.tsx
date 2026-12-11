import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FeatureArticle } from "@/components/site/FeatureArticle";
import { PrimaryCta } from "@/components/site/blocks";
import { buttonClass } from "@/components/site/button-styles";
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
  const tool = TOOL_NAV.find((t) => t.href === TOOL_FOR_FEATURE[feature.slug]);

  return (
    <FeatureArticle
      page={feature}
      actions={
        <>
          <PrimaryCta />
          {tool && (
            <Link href={tool.href} className={buttonClass("secondary")}>
              Thử {tool.label.toLowerCase()} miễn phí
            </Link>
          )}
        </>
      }
      cta={{
        title: "Thử với hóa đơn thật của doanh nghiệp",
        lead: "Tài khoản mới có sẵn hạn mức hóa đơn để dùng thử. Thêm mã số thuế và chọn khoảng ngày cần lấy.",
      }}
    />
  );
}
