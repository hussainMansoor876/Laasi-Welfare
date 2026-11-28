"use client";

import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/lib/i18n";

export default function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  const { t } = useLang();
  return (
    <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
      <Image
        src="/images/logo.webp"
        alt={t.brand.name}
        width={512}
        height={512}
        priority
        className={`shrink-0 ${compact ? "h-11 w-11 sm:h-12 sm:w-12" : "h-14 w-14"}`}
      />
      <span className="min-w-0 leading-tight">
        <span className={`block whitespace-nowrap text-base font-bold sm:text-lg ${light ? "text-white" : "text-brand-dark"}`}>
          {t.brand.short}
        </span>
        <span className={`${compact ? "hidden sm:block" : "block"} whitespace-nowrap text-xs ${light ? "text-white/70" : "text-gray-500"}`}>
          {t.brand.tagline}
        </span>
      </span>
    </Link>
  );
}
