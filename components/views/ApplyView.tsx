"use client";

import { useLang } from "@/lib/i18n";
import { formsContent } from "@/lib/formsContent";
import PageHero from "@/components/PageHero";
import { HelpForm } from "@/components/forms/Forms";

export default function ApplyView() {
  const { lang } = useLang();
  const a = formsContent[lang].apply;

  return (
    <>
      <PageHero title={a.title} subtitle={a.subtitle} />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:py-16 lg:grid-cols-[1fr_320px]">
        <HelpForm />
        <aside className="h-fit rounded-2xl bg-brand-light p-6 lg:sticky lg:top-24">
          <h2 className="text-xl font-bold text-brand-dark">{a.stepsTitle}</h2>
          <ol className="mt-5 space-y-5">
            {a.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="ltr grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-brand-dark">{s.title}</h3>
                  <p className="mt-1 text-sm text-gray-600">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </section>
    </>
  );
}
