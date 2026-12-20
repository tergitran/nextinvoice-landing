"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { AnnouncementBanner } from "./AnnouncementBanner";
import { chromeExtension } from "@/content/chrome-extension";
import { FEATURES, featureHref } from "@/content/features";
import { SOLUTIONS, solutionHref } from "@/content/solutions";
import { ACCOUNT_LINKS, SUPPORT_NAV, TOOL_NAV, type NavItem } from "@/lib/site";
import { cn } from "@/lib/utils";
import { buttonClass } from "./button-styles";

type MenuKey = "product" | "solutions" | "tools" | "support";

const navItemClass = "flex h-full items-center gap-1 whitespace-nowrap border-b-2 border-transparent px-3 text-[15px] font-medium text-slate-700 transition-colors hover:text-blue-700 hover:border-blue-600 focus-visible:text-blue-700";

const SOLUTION_NAV: NavItem[] = SOLUTIONS.map((s) => ({ href: solutionHref(s.slug), label: s.navLabel, description: s.navDescription }));
const DROPDOWNS: { key: Exclude<MenuKey, "product">; label: string; items: NavItem[] }[] = [
  { key: "solutions", label: "Giải pháp", items: SOLUTION_NAV },
  { key: "tools", label: "Công cụ miễn phí", items: TOOL_NAV },
  { key: "support", label: "Hỗ trợ", items: SUPPORT_NAV },
];

export function SiteHeader() {
  return (
    <>
      <SiteNavigation />
      <AnnouncementBanner />
    </>
  );
}

function SiteNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState<MenuKey | null>(null);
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

  // Mouse users open menus by hovering; touch and keyboard users still click.
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedByHover = useRef<MenuKey | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const hoverOpen = (e: React.PointerEvent, key: MenuKey) => {
    if (e.pointerType !== "mouse") return;
    cancelClose();
    openedByHover.current = key;
    setOpen(key);
  };
  const scheduleClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    cancelClose();
    closeTimer.current = setTimeout(() => {
      openedByHover.current = null;
      setOpen(null);
    }, 150);
  };
  const closeNow = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    cancelClose();
    openedByHover.current = null;
    setOpen(null);
  };
  const toggle = (key: MenuKey) => {
    // A click right after hovering keeps the menu open instead of closing it.
    if (openedByHover.current === key) {
      openedByHover.current = null;
      return;
    }
    setOpen((cur) => (cur === key ? null : key));
  };

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_2px_16px_-4px_rgba(15,23,42,0.08)] print:hidden">
      <nav
        ref={navRef}
        onPointerEnter={cancelClose}
        onPointerLeave={scheduleClose}
        className="relative mx-auto flex h-16 max-w-7xl items-center gap-8 px-4 sm:px-6 lg:px-8"
        aria-label="Điều hướng chính"
      >
        <Link href="/" aria-label="Fintra, trang chủ" className="shrink-0" onPointerEnter={closeNow}>
          <Logo size="sm" />
        </Link>

        <ul className="hidden h-full items-center gap-1 xl:flex">
          <li className="h-full" onPointerEnter={(e) => hoverOpen(e, "product")}>
            <MenuTrigger label="Sản phẩm" active={open === "product"} onClick={() => toggle("product")} />
          </li>
          {DROPDOWNS.map((d) => (
            <li key={d.key} className="relative h-full" onPointerEnter={(e) => hoverOpen(e, d.key)}>
              <MenuTrigger label={d.label} active={open === d.key} onClick={() => toggle(d.key)} />
              {open === d.key && (
                <div className="anim-menu-in absolute left-0 top-full mt-2 w-[360px] rounded-xl bg-white p-3 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5">
                  <NavLinks items={d.items} />
                </div>
              )}
            </li>
          ))}
          <li className="h-full" onPointerEnter={closeNow}>
            <Link href="/bang-gia" onClick={() => setOpen(null)} className={navItemClass}>
              Bảng giá
            </Link>
          </li>
        </ul>

        <div className="ml-auto hidden items-center gap-3 xl:flex" onPointerEnter={closeNow}>
          <a href={ACCOUNT_LINKS.login} className={buttonClass("outline", "md")}>
            Đăng nhập
          </a>
          <a href={ACCOUNT_LINKS.register} className={buttonClass("primary", "md")}>
            Dùng thử miễn phí
          </a>
        </div>

        <button
          type="button"
          className="ml-auto rounded-md p-2 text-slate-700 xl:hidden"
          aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {open === "product" && <ProductPanel />}
      </nav>

      {mobileOpen && <MobileMenu onNavigate={() => setMobileOpen(false)} />}
    </header>
  );
}

function ProductPanel() {
  return (
    <div className="anim-menu-in absolute inset-x-4 top-full mt-2 hidden rounded-xl bg-white shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5 sm:inset-x-6 lg:inset-x-8 xl:block">
      <div className="grid grid-cols-[1fr_300px]">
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
        <Link href="/tien-ich-chrome" className="group rounded-r-xl border-l border-slate-200 bg-slate-50 p-6 hover:bg-blue-50/60">
          <chromeExtension.icon className="h-5 w-5 text-blue-600" aria-hidden />
          <p className="mt-3 text-[15px] font-semibold text-slate-900">{chromeExtension.navLabel}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{chromeExtension.navDescription}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 group-hover:underline">
            Xem tiện ích <ArrowRight className="h-4 w-4" aria-hidden />
          </span>
        </Link>
      </div>
    </div>
  );
}

function MenuTrigger({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-expanded={active}
      onClick={onClick}
      className={cn(navItemClass, active && "border-blue-600 text-blue-700")}
    >
      {label}
      <ChevronDown className={cn("h-4 w-4 transition-transform", active && "rotate-180")} aria-hidden />
    </button>
  );
}

function NavLinks({ items }: { items: NavItem[] }) {
  return (
    <ul>
      {items.map((t) => (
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

function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  const groups: { label: string; items: { href: string; label: string }[] }[] = [
    {
      label: "Sản phẩm",
      items: [
        ...FEATURES.map((f) => ({ href: featureHref(f.slug), label: f.navLabel })),
        { href: "/bang-gia", label: "Bảng giá" },
        { href: "/tien-ich-chrome", label: chromeExtension.navLabel },
      ],
    },
    ...DROPDOWNS.map((d) => ({ label: d.label, items: d.items })),
  ];
  return (
    <div className="max-h-[calc(100vh-4rem)] overflow-y-auto bg-white px-4 pb-6 xl:hidden">
      <div className="grid grid-cols-[1fr_auto] gap-3 pt-2 min-[390px]:grid-cols-2">
        <a href={ACCOUNT_LINKS.login} className={buttonClass("outline", "lg", "px-3")}>
          Đăng nhập
        </a>
        <a href={ACCOUNT_LINKS.register} className={buttonClass("primary", "lg", "px-3")}>
          Dùng thử miễn phí
        </a>
      </div>
      {groups.map((g) => (
        <div key={g.label}>
          <p className="pt-5 text-xs font-semibold uppercase tracking-wide text-slate-500">{g.label}</p>
          <ul className="mt-2">
            {g.items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={onNavigate} className="block py-2.5 text-[15px] font-medium text-slate-800">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
