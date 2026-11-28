"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { projectMeta, type Category } from "@/lib/content";
import PageHero from "@/components/PageHero";
import ProjectCard from "@/components/ProjectCard";
import CategoryFilter from "@/components/CategoryFilter";

export default function ProjectsView() {
  const { t } = useLang();
  const p = t.projects;
  const [filter, setFilter] = useState<Category | "all">("all");

  const categories = [...new Set(projectMeta.map((m) => m.category))];
  const indexes = projectMeta
    .map((m, i) => ({ m, i }))
    .filter(({ m }) => filter === "all" || m.category === filter)
    .sort((a, b) => b.m.date.localeCompare(a.m.date))
    .map(({ i }) => i);

  return (
    <>
      <PageHero title={p.title} subtitle={p.subtitle} />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <CategoryFilter
          categories={categories}
          labels={p.categories}
          allLabel={p.all}
          value={filter}
          onChange={setFilter}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {indexes.map((i) => (
            <ProjectCard key={i} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
