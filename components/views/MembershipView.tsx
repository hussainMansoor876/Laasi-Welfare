"use client";

import { CheckCircle2 } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { formsContent } from "@/lib/formsContent";
import PageHero from "@/components/PageHero";
import { MembershipForm } from "@/components/forms/Forms";

export default function MembershipView() {
  const { lang } = useLang();
  const m = formsContent[lang].membership;

  return (
    <>
      <PageHero title={m.title} subtitle={m.subtitle} />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:py-16 lg:grid-cols-[1fr_320px]">
        <MembershipForm />
        <aside className="h-fit rounded-2xl bg-brand p-6 text-white lg:sticky lg:top-24">
          <h2 className="text-xl font-bold">{m.whyTitle}</h2>
          <ul className="mt-4 space-y-3">
            {m.why.map((w) => (
              <li key={w} className="flex gap-3 text-white/90">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden />
                {w}
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </>
  );
}
