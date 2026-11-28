"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import PageHero from "@/components/PageHero";
import { programIcons } from "@/components/programIcons";

export default function ProgramsView() {
  const { t } = useLang();
  const p = t.programs;

  return (
    <>
      <PageHero title={p.title} subtitle={p.subtitle} />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {p.items.map((item, i) => {
            const Icon = programIcons[i];
            return (
              <div key={item.title} className="flex gap-4 rounded-xl border border-gray-100 p-5 shadow-sm sm:gap-5 sm:p-6">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-brand text-white">
                  <Icon className="h-7 w-7" aria-hidden />
                </span>
                <div>
                  <h2 className="text-xl font-semibold text-brand-dark">{item.title}</h2>
                  <p className="mt-2 text-gray-600">{item.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto mb-12 max-w-4xl sm:mb-16 px-4">
        <div className="rounded-2xl bg-gold-light p-6 text-center sm:p-8 ring-1 ring-gold/40">
          <h2 className="text-2xl font-bold text-brand-dark">{p.helpTitle}</h2>
          <p className="mt-3 text-gray-700">{p.helpBody}</p>
          <Link href="/contact" className="mt-6 inline-block rounded-md bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark">
            {p.helpButton}
          </Link>
        </div>
      </section>
    </>
  );
}
