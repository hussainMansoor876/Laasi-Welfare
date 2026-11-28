"use client";

import { useEffect, useState } from "react";
import { Megaphone, Users, CalendarHeart, type LucideIcon } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { newsMeta, type NewsType } from "@/lib/content";
import { formatDate } from "@/lib/format";
import PageHero from "@/components/PageHero";

const typeIcons: Record<NewsType, LucideIcon> = {
  announcement: Megaphone,
  meeting: Users,
  event: CalendarHeart,
};

export default function NewsView() {
  const { t, lang } = useLang();
  const n = t.news;
  // Decided on the client so a statically built page stays correct over time.
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);

  const items = newsMeta
    .map((m, i) => ({ ...m, i }))
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHero title={n.title} subtitle={n.subtitle} />
      <section className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
        <ol className="relative space-y-6 border-s-2 border-brand-light ps-6 sm:ps-8">
          {items.map((m) => {
            const Icon = typeIcons[m.type];
            const upcoming = today !== null && m.date >= today;
            const item = n.items[m.i];
            return (
              <li key={m.i} className="relative">
                <span className="absolute -start-[37px] top-5 grid h-8 w-8 place-items-center rounded-full bg-brand text-white ring-4 ring-white sm:-start-[45px]">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <article
                  className={`rounded-xl p-6 shadow-sm ring-1 ${
                    upcoming ? "bg-gold-light ring-gold/40" : "bg-white ring-gray-100"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-brand-light px-3 py-0.5 font-semibold text-brand">
                      {n.types[m.type]}
                    </span>
                    {upcoming && (
                      <span className="rounded-full bg-gold px-3 py-0.5 font-semibold text-white">{n.upcoming}</span>
                    )}
                    <span className="text-gray-500">{formatDate(m.date, lang)}</span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold text-brand-dark">{item.title}</h2>
                  <p className="mt-2 text-gray-600">{item.body}</p>
                </article>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
