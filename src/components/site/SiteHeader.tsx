"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { FEATURES, featureHref } from "@/content/features";
import { ACCOUNT_LINKS, TOOL_NAV } from "@/lib/site";
import { cn } from "@/lib/utils";

type MenuKey = "product" | "tools" | null;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const toggle = (key: Exclude<MenuKey, null>) => setOpen((cur) => (cur === key ? null : key));

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white print:hidden">
      <nav ref={navRef} className="relative mx-auto flex h-16 max-w-7xl items-center gap-8 px-4 sm:px-6 lg:px-8" aria-label="Điều hướng chính">
        <Link href="/" aria-label="Next Invoice, trang chủ" className="shrink-0">
          <Logo size="sm" />
        </Link>

        <ul className="hidden h-full items-center gap-1 lg:flex">
          <li className="h-full">
            <MenuTrigger label="Sản phẩm" active={open === "product"} onClick={() => toggle("product")} />
          </li>
          <li className="relative h-full">
            <MenuTrigger label="Công cụ miễn phí" active={open === "tools"} onClick={() => toggle("tools")} />
            {open === "tools" && (
              <div className="absolute left-0 top-full mt-px w-[360px] rounded-b-xl border border-t-0 border-slate-200 bg-white p-3 shadow-lg">
                <ToolLinks />
              </div>
            )}
          </li>
        </ul>

        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <a href={ACCOUNT_LINKS.login} className="rounded-md px-3 py-2 text-[15px] font-medium text-slate-700 hover:text-blue-700">
            Đăng nhập
          </a>
          <a href={ACCOUNT_LINKS.register} className="rounded-md bg-blue-600 px-4 py-2 text-[15px] font-semibold text-white hover:bg-blue-700">
            Dùng thử miễn phí
          </a>
        </div>

        <button
          type="button"
          className="ml-auto rounded-md p-2 text-slate-700 lg:hidden"
          aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {open === "product" && (
          <div className="absolute inset-x-4 top-full mt-px hidden rounded-b-xl border border-t-0 border-slate-200 bg-white shadow-lg lg:block sm:inset-x-6 lg:inset-x-8">
            <div className="grid grid-cols-[1fr_280px]">
              <ul className="grid grid-cols-2 gap-1 p-4">
                {FEATURES.map((f) => (
                  <li key={f.slug}>
                    <Link href={featureHref(f.slug)} className="flex gap-3 rounded-lg p-3 hover:bg-slate-50">
                      <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden />
                      <span>
                        <span className="block text-[15px] font-semibold text-slate-900">{f.navLabel}</span>
                        <span className="mt-0.5 block text-sm leading-snug text-slate-600">{f.navDescription}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="rounded-br-xl border-l border-slate-200 bg-slate-50 p-6">
                <p className="text-sm font-semibold text-slate-900">Bắt đầu với mã số thuế đầu tiên</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Tạo tài khoản, thêm mã số thuế và mật khẩu tra cứu trên Cổng Thuế, rồi chọn khoảng ngày cần đồng bộ.
                </p>
                <a href={ACCOUNT_LINKS.register} className="mt-4 inline-block text-sm font-semibold text-blue-700 hover:underline">
                  Tạo tài khoản
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {mobileOpen && <MobileMenu />}
    </header>
  );
}

function MenuTrigger({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-expanded={active}
      onClick={onClick}
      className={cn(
        "flex h-full items-center gap-1 border-b-2 px-3 text-[15px] font-medium transition-colors",
        active ? "border-blue-600 text-blue-700" : "border-transparent text-slate-700 hover:text-blue-700",
      )}
    >
      {label}
      <ChevronDown className={cn("h-4 w-4 transition-transform", active && "rotate-180")} aria-hidden />
    </button>
  );
}

function ToolLinks() {
  return (
    <ul>
      {TOOL_NAV.map((t) => (
        <li key={t.href}>
          <Link href={t.href} className="block rounded-lg p-3 hover:bg-slate-50">
            <span className="block text-[15px] font-semibold text-slate-900">{t.label}</span>
            <span className="mt-0.5 block text-sm text-slate-600">{t.description}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function MobileMenu() {
  return (
    <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-6 lg:hidden">
      <p className="pt-5 text-xs font-semibold uppercase tracking-wide text-slate-500">Sản phẩm</p>
      <ul className="mt-2">
        {FEATURES.map((f) => (
          <li key={f.slug}>
            <Link href={featureHref(f.slug)} className="block py-2.5 text-[15px] font-medium text-slate-800">
              {f.navLabel}
            </Link>
          </li>
        ))}
      </ul>
      <p className="pt-5 text-xs font-semibold uppercase tracking-wide text-slate-500">Công cụ miễn phí</p>
      <ul className="mt-2">
        {TOOL_NAV.map((t) => (
          <li key={t.href}>
            <Link href={t.href} className="block py-2.5 text-[15px] font-medium text-slate-800">
              {t.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <a href={ACCOUNT_LINKS.login} className="rounded-md border border-slate-300 py-2.5 text-center text-[15px] font-medium text-slate-800">
          Đăng nhập
        </a>
        <a href={ACCOUNT_LINKS.register} className="rounded-md bg-blue-600 py-2.5 text-center text-[15px] font-semibold text-white">
          Dùng thử miễn phí
        </a>
      </div>
    </div>
  );
}
