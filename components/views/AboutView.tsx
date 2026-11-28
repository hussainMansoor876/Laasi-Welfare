"use client";

import { Target, Eye, ShieldCheck, BadgeCheck, Scale, HeartHandshake, Users } from "lucide-react";
import { useLang } from "@/lib/i18n";
import PageHero, { SectionTitle } from "@/components/PageHero";

const valueIcons = [ShieldCheck, Scale, HeartHandshake, Users];

export default function AboutView() {
  const { t } = useLang();
  const a = t.about;

  return (
    <>
      <PageHero title={a.title} subtitle={a.subtitle} />

      <section className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
        <SectionTitle title={a.historyTitle} />
        <div className="space-y-4 text-lg text-gray-700">
          {a.history.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="mt-8 flex items-center gap-3 rounded-lg border border-gold/40 bg-gold-light p-4 text-gray-800">
          <BadgeCheck className="h-6 w-6 shrink-0 text-gold" aria-hidden />
          <span>
            <strong>{a.regTitle}:</strong> {a.regInfo}
          </span>
        </div>
      </section>

      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-2">
          {[
            { Icon: Target, title: a.missionTitle, body: a.mission },
            { Icon: Eye, title: a.visionTitle, body: a.vision },
          ].map(({ Icon, title, body }) => (
            <div key={title} className="rounded-xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-brand text-white">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-4 text-xl font-semibold text-brand-dark">{title}</h3>
              <p className="mt-2 text-gray-600">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <SectionTitle title={a.valuesTitle} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {a.values.map((v, i) => {
            const Icon = valueIcons[i];
            return (
              <div key={v.title} className="rounded-xl border border-gray-100 p-6 text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-light text-brand">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 font-semibold text-brand-dark">{v.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{v.body}</p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
