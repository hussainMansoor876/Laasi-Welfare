"use client";

import { CalendarDays, MapPin, Users } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { projectMeta } from "@/lib/content";
import { formatDate } from "@/lib/format";
import ProjectImage from "./ProjectImage";

export default function ProjectCard({ index }: { index: number }) {
  const { t, lang } = useLang();
  const p = t.projects;
  const item = p.items[index];
  const meta = projectMeta[index];

  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-md">
      <div className="relative">
        <ProjectImage category={meta.category} src={meta.image} alt={item.title} label={p.photoSoon} className="h-44" />
        <span className="absolute start-3 top-3 rounded-full bg-white/95 px-3 py-0.5 text-xs font-semibold text-brand">
          {p.categories[meta.category]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden />
          {formatDate(meta.date, lang)}
        </div>
        <h3 className="mt-2 text-lg font-semibold text-brand-dark">{item.title}</h3>
        <p className="mt-2 flex-1 text-sm text-gray-600">{item.body}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3 text-xs text-gray-600">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden />
            {item.location}
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-brand">
            <Users className="h-3.5 w-3.5" aria-hidden />
            <span className="ltr">{meta.beneficiaries}</span> {p.beneficiaries}
          </span>
        </div>
      </div>
    </article>
  );
}
