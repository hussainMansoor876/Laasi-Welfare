"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Youtube } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { formsContent } from "@/lib/formsContent";
import { contact } from "@/lib/content";
import Logo from "./Logo";

export default function Footer() {
  const { t, lang } = useLang();
  const fc = formsContent[lang];
  const links = [
    { href: "/about", label: t.nav.about },
    { href: "/team", label: t.nav.team },
    { href: "/programs", label: t.nav.programs },
    { href: "/projects", label: t.nav.projects },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/news", label: t.nav.news },
    { href: "/membership", label: fc.membership.navLabel },
    { href: "/apply", label: fc.apply.navLabel },
    { href: "/donate", label: t.nav.donate },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <footer className="bg-brand-dark text-white/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:py-12 md:grid-cols-3 md:gap-10">
        <div>
          <Logo light />
          <p className="mt-4 text-sm">{t.footer.about}</p>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">{t.footer.quickLinks}</h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm md:grid-cols-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">{t.footer.contactTitle}</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />
              {t.contact.address}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden />
              <a href={contact.phoneHref} className="ltr hover:text-gold">
                {contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden />
              <a href={`mailto:${contact.email}`} className="ltr hover:text-gold">
                {contact.email}
              </a>
            </li>
          </ul>
          <h3 className="mb-3 mt-6 font-semibold text-white">{t.footer.follow}</h3>
          <div className="flex gap-3">
            <a href={contact.facebook} aria-label="Facebook" className="rounded-full bg-white/10 p-2 hover:bg-gold">
              <Facebook className="h-4 w-4" />
            </a>
            <a href={contact.youtube} aria-label="YouTube" className="rounded-full bg-white/10 p-2 hover:bg-gold">
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 pb-20 text-center text-xs sm:pb-4">
        © {new Date().getFullYear()} {t.brand.name}. {t.footer.rights}
      </div>
    </footer>
  );
}
