import type { Metadata } from "next";
import { Container, CtaBand } from "@/components/site/blocks";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { pricing } from "@/content/pricing";
import { formatVndCurrency } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Bảng giá hóa đơn điện tử và lưu trữ Cloud",
  description: "So sánh giá gói theo hạn mức, gói không giới hạn hóa đơn theo năm và dung lượng Cloud bổ sung của Fintra.",
  alternates: { canonical: "/bang-gia" },
};

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <div className="bg-soft-hero">
          <Container className="flex flex-col items-center gap-5 py-12 text-center sm:py-16">
            <h1 className="text-4xl font-semibold tracking-tight text-navy sm:text-5xl">Bảng giá Fintra</h1>
            <p className="max-w-2xl text-balance text-lg text-slate-600">
              Chọn hạn mức theo số hóa đơn cần xử lý hoặc đăng ký theo năm để đồng bộ không giới hạn số hóa đơn.
            </p>
            <nav aria-label="Các loại gói" className="flex flex-wrap justify-center gap-2">
              {pricing.map((group) => (
                <a key={group.id} href={`#${group.id}`} className="rounded-full border border-brand-100 bg-white px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50">
                  {group.label}
                </a>
              ))}
            </nav>
          </Container>
        </div>
        <Container className="flex flex-col gap-16 py-12 sm:py-16">
          {pricing.map((group) => (
            <section key={group.id} id={group.id} className="grid scroll-mt-24 items-start gap-6 lg:grid-cols-[1fr_2fr] lg:gap-12">
              <div>
                <h2 id={`${group.id}-title`} className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">{group.title}</h2>
                <p className="mt-3 leading-relaxed text-slate-600">{group.description}</p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-brand-100">
                <table aria-labelledby={`${group.id}-title`} className="w-full text-right text-xs tabular-nums sm:text-base">
                  <thead className="bg-brand-50 text-brand-900">
                    <tr>
                      {group.columns.map((column) => (
                        <th key={column} scope="col" className="px-2 py-4 font-semibold first:text-left sm:px-5">{column}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-100">
                    {group.rows.map((row) => (
                      <tr key={row.name} className="hover:bg-brand-50/40">
                        <th scope="row" className="px-2 py-4 text-left font-semibold sm:px-5">
                          {row.name}
                          {row.details.length > 0 && (
                            <span className="mt-1 block font-normal text-slate-600 sm:text-sm">{row.details.join(" · ")}</span>
                          )}
                        </th>
                        {row.prices.map((price, index) => (
                          <td key={group.columns[index + 1]} className="whitespace-nowrap px-2 py-4 font-semibold text-brand-700 sm:px-5">
                            {formatVndCurrency(price)} đ
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </Container>
        <CtaBand title="Dùng thử Fintra miễn phí" lead="Kết nối mã số thuế đầu tiên để đồng bộ thử. Khi cần nâng cấp, đăng nhập và chọn Mua thêm trong mục Gói và dung lượng." />
      </main>
      <SiteFooter />
    </>
  );
}
