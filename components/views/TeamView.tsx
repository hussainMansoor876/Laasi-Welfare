"use client";

import Image from "next/image";
import { UserRound } from "lucide-react";
import { useLang } from "@/lib/i18n";
import PageHero, { SectionTitle } from "@/components/PageHero";

export default function TeamView() {
  const { t } = useLang();
  const tm = t.team;
  const h = t.home;

  return (
    <>
      <PageHero title={tm.title} subtitle={tm.subtitle} />

      <section className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
        <SectionTitle title={tm.sadarTitle} />
        <div className="grid items-center gap-8 overflow-hidden rounded-2xl bg-brand-dark text-white shadow-xl md:grid-cols-[300px_1fr]">
          <Image
            src="/images/faisal-umar.webp"
            alt={h.sadarName}
            width={1122}
            height={1402}
            className="h-80 w-full object-cover object-top sm:h-96 md:h-full"
          />
          <div className="p-6 sm:p-8">
            <p className="text-sm font-medium uppercase tracking-wider text-gold">{tm.sadarTitle}</p>
            <h2 className="mt-2 text-3xl font-bold">{h.sadarName}</h2>
            <p className="mt-1 text-white/70">{h.sadarRole}</p>
            <div className="mt-6 space-y-3 text-white/85">
              {h.messageBody.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle title={tm.othersTitle} />
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            {tm.roles.map((role) => (
              <div key={role} className="rounded-xl bg-white p-4 text-center shadow-sm ring-1 ring-gray-100 sm:p-6">
                <span className="mx-auto grid h-16 w-16 place-items-center sm:h-24 sm:w-24 rounded-full bg-brand-light text-brand ring-2 ring-gold/50">
                  <UserRound className="h-8 w-8 sm:h-12 sm:w-12" aria-hidden />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-gray-500 sm:mt-4 sm:text-base">{tm.placeholderName}</h3>
                <p className="mt-1 text-sm font-medium text-brand sm:text-base">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
