"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Languages } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { formsContent } from "@/lib/formsContent";
import Logo from "./Logo";

export default function Header() {
  const { t, toggle, lang } = useLang();
  const fc = formsContent[lang];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/team", label: t.nav.team },
    { href: "/programs", label: t.nav.programs },
    { href: "/projects", label: t.nav.projects },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/news", label: t.nav.news },
    { href: "/donate", label: t.nav.donate },
    { href: "/contact", label: t.nav.contact },
  ];

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5">
        <Logo compact />

        <nav className="hidden items-center gap-0.5 xl:flex">
          {links.filter((l) => l.href !== "/donate").map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
                isActive(l.href) ? "bg-brand-light text-brand" : "text-gray-700 hover:text-brand"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={toggle}
            className="flex items-center gap-1 whitespace-nowrap rounded-md border border-gray-200 px-2.5 py-2 text-sm font-medium text-gray-700 hover:border-brand hover:text-brand"
          >
            <Languages className="h-4 w-4" aria-hidden />
            {t.nav.switchLang}
          </button>
          <Link
            href="/donate"
            className="hidden whitespace-nowrap rounded-md bg-gold px-4 py-2 text-sm font-semibold text-white hover:brightness-110 sm:inline-block"
          >
            {t.nav.donateNow}
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            className="rounded-md p-2 text-gray-700 xl:hidden"
            aria-label={t.nav.menu}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-gray-100 bg-white px-4 pb-4 xl:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`block rounded-md px-3 py-3 font-medium ${
                isActive(l.href) ? "bg-brand-light text-brand" : "text-gray-700"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Link href="/membership" className="rounded-md border border-brand px-3 py-3 text-center text-sm font-semibold text-brand">
              {fc.membership.navLabel}
            </Link>
            <Link href="/apply" className="rounded-md border border-brand px-3 py-3 text-center text-sm font-semibold text-brand">
              {fc.apply.navLabel}
            </Link>
          </div>
          <Link
            href="/donate"
            className="mt-2 block rounded-md bg-gold px-3 py-3 text-center font-semibold text-white"
          >
            {t.nav.donateNow}
          </Link>
        </nav>
      )}
    </header>
  );
}
