"use client";

import Link from "next/link";
import { HandHeart } from "lucide-react";
import { useLang } from "@/lib/i18n";

// Placeholder logo — replace with the trust's real logo when provided.
export default function Logo({ light = false }: { light?: boolean }) {
  const { t } = useLang();
  return (
    <Link href="/" className="flex items-center gap-3">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-white ring-2 ring-gold">
        <HandHeart className="h-6 w-6" aria-hidden />
      </span>
      <span className="leading-tight">
        <span className={`block text-base font-bold sm:text-lg ${light ? "text-white" : "text-brand-dark"}`}>
          {t.brand.short}
        </span>
        <span className={`block text-xs ${light ? "text-white/70" : "text-gray-500"}`}>
          {t.brand.tagline}
        </span>
      </span>
    </Link>
  );
}
