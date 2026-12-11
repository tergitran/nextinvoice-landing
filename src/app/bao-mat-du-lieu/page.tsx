import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageIntro } from "@/components/site/PageIntro";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Container, CtaBand, reveal } from "@/components/site/blocks";
import { SECURITY_SECTIONS } from "@/content/support";

const TITLE = "Bảo mật dữ liệu và quyền truy cập Cổng Thuế";
const DESCRIPTION =
  "Next Invoice làm gì với tài khoản Cổng Thuế của bạn, mật khẩu được lưu ra sao, dữ liệu hóa đơn được lưu ở đâu và điều gì xảy ra khi bạn xóa một mã số thuế.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/bao-mat-du-lieu" },
};

export default function SecurityPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageIntro crumb="Bảo mật dữ liệu" title={TITLE} lead={DESCRIPTION} />
        <section className="py-16">
          <Container>
            <div className="max-w-3xl space-y-12">
              {SECURITY_SECTIONS.map((s, i) => (
                <section key={s.title} {...reveal()} className="grid gap-4 sm:grid-cols-[48px_1fr]">
                  <span className="text-[15px] font-semibold tabular-nums text-blue-700">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h2 className="text-[22px] font-semibold text-slate-900">{s.title}</h2>
                    {s.paragraphs.map((p) => (
                      <p key={p} className="mt-3 text-[17px] leading-relaxed text-slate-600">{p}</p>
                    ))}
                    {s.points && (
                      <ul className="mt-4 space-y-2.5">
                        {s.points.map((pt) => (
                          <li key={pt} className="flex gap-2.5 text-[16px] text-slate-700">
                            <Check className="mt-1 h-4 w-4 shrink-0 text-blue-600" aria-hidden />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              ))}
            </div>
          </Container>
        </section>
        <CtaBand title="Kết nối mã số thuế đầu tiên" lead="Next Invoice chỉ dùng quyền tra cứu trên Cổng Thuế để lấy hóa đơn cho bạn." />
      </main>
      <SiteFooter />
    </>
  );
}
