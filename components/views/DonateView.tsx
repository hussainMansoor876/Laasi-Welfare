"use client";

import { useState } from "react";
import { Landmark, Smartphone, Copy, Check, HandCoins } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { formsContent } from "@/lib/formsContent";
import { DonationForm } from "@/components/forms/Forms";
import PageHero, { SectionTitle } from "@/components/PageHero";

function CopyRow({ label, value }: { label: string; value: string }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };
  return (
    <div className="flex items-center justify-between gap-3 border-b border-gray-100 py-3 last:border-0">
      <div className="min-w-0">
        <div className="text-xs text-gray-500">{label}</div>
        <div className="ltr font-semibold [overflow-wrap:anywhere] text-gray-800">{value}</div>
      </div>
      <button
        onClick={copy}
        className="flex shrink-0 items-center gap-1 rounded-md border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:border-brand hover:text-brand"
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? t.donate.copied : t.donate.copy}
      </button>
    </div>
  );
}

export default function DonateView() {
  const { t, lang } = useLang();
  const d = t.donate;
  const df = formsContent[lang].donationForm;

  return (
    <>
      <PageHero title={d.title} subtitle={d.subtitle} />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <SectionTitle title={d.typesTitle} />
        <div className="grid gap-6 md:grid-cols-3">
          {d.types.map((ty) => (
            <div key={ty.title} className="rounded-xl border-t-4 border-gold bg-white p-6 text-center shadow-sm ring-1 ring-gray-100">
              <HandCoins className="mx-auto h-10 w-10 text-brand" aria-hidden />
              <h3 className="mt-3 text-xl font-semibold text-brand-dark">{ty.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{ty.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-2">
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold text-brand-dark">
              <Landmark className="h-5 w-5 text-brand" aria-hidden /> {d.bankTitle}
            </h3>
            {d.bank.map((b) => (
              <CopyRow key={b.label} label={b.label} value={b.value} />
            ))}
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold text-brand-dark">
              <Smartphone className="h-5 w-5 text-brand" aria-hidden /> {d.mobileTitle}
            </h3>
            {d.mobile.map((m) => (
              <CopyRow key={m.label} label={m.label} value={m.value} />
            ))}
          </div>
        </div>

      </section>

      <section id="donation-form" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-12 sm:py-16">
        <SectionTitle title={df.title} subtitle={df.subtitle} />
        <DonationForm />
      </section>
    </>
  );
}
