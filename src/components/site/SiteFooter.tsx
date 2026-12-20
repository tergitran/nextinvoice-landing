import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { RevealObserver } from "./RevealObserver";
import { chromeExtension } from "@/content/chrome-extension";
import { FEATURES, featureHref } from "@/content/features";
import { SOLUTIONS, solutionHref } from "@/content/solutions";
import { ACCOUNT_LINKS, CONTACT, SUPPORT_NAV, TOOL_NAV } from "@/lib/site";

export function SiteFooter() {
  const contactLines = [
    CONTACT.legalName,
    CONTACT.taxCode && `Mã số thuế: ${CONTACT.taxCode}`,
    CONTACT.address && `Địa chỉ: ${CONTACT.address}`,
  ].filter(Boolean) as string[];

  return (
    <footer className="bg-slate-50 text-sm text-slate-600 print:hidden">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Link href="/" aria-label="Fintra, trang chủ">
            <Logo size="sm" />
          </Link>
          <p className="mt-4 max-w-xs leading-relaxed">
            Phần mềm đồng bộ và quản lý hóa đơn điện tử từ Cổng hóa đơn điện tử của Tổng cục Thuế.
          </p>
          {contactLines.length > 0 && (
            <ul className="mt-5 space-y-1.5">
              {contactLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}
          {(CONTACT.hotline || CONTACT.email) && (
            <ul className="mt-3 space-y-1.5">
              {CONTACT.hotline && (
                <li>
                  Hotline:{" "}
                  <a className="font-medium text-slate-900 hover:text-blue-700" href={`tel:${CONTACT.hotline.replace(/\s/g, "")}`}>
                    {CONTACT.hotline}
                  </a>
                </li>
              )}
              {CONTACT.email && (
                <li>
                  Email:{" "}
                  <a className="font-medium text-slate-900 hover:text-blue-700" href={`mailto:${CONTACT.email}`}>
                    {CONTACT.email}
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>

        <FooterColumn
          title="Sản phẩm"
          links={[
            ...FEATURES.map((f) => ({ href: featureHref(f.slug), label: f.navLabel })),
            { href: "/bang-gia", label: "Bảng giá" },
            { href: "/tien-ich-chrome", label: chromeExtension.navLabel },
          ]}
        />
        <FooterColumn title="Giải pháp" links={SOLUTIONS.map((s) => ({ href: solutionHref(s.slug), label: s.navLabel }))} />
        <FooterColumn title="Công cụ miễn phí" links={TOOL_NAV} />
        <FooterColumn
          title="Hỗ trợ"
          links={[
            ...SUPPORT_NAV,
            { href: ACCOUNT_LINKS.register, label: "Đăng ký dùng thử", external: true },
            { href: ACCOUNT_LINKS.login, label: "Đăng nhập", external: true },
          ]}
        />
      </div>
      <div className="border-t border-slate-200">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-slate-500 sm:px-6 lg:px-8">
          © Fintra
        </p>
      </div>
      {/* Rendered with each page, not the root layout, so it starts only after the page content has hydrated. */}
      <RevealObserver />
    </footer>
  );
}

type FooterLink = { href: string; label: string; external?: boolean };

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <p className="font-semibold text-slate-900">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            {l.external ? (
              <a href={l.href} className="hover:text-blue-700">
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className="hover:text-blue-700">
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
