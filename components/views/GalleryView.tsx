"use client";

import { useEffect, useState } from "react";
import { X, Info } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { galleryItems, projectMeta, type Category } from "@/lib/content";
import PageHero from "@/components/PageHero";
import ProjectImage from "@/components/ProjectImage";
import CategoryFilter from "@/components/CategoryFilter";

export default function GalleryView() {
  const { t } = useLang();
  const g = t.gallery;
  const p = t.projects;
  const [filter, setFilter] = useState<Category | "all">("all");
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const categories = [...new Set(galleryItems.map((g) => projectMeta[g.project].category))];
  const items = galleryItems
    .map((item, i) => ({ ...item, i, category: projectMeta[item.project].category }))
    .filter((x) => filter === "all" || x.category === filter);

  const active = open !== null ? galleryItems[open] : null;

  return (
    <>
      <PageHero title={g.title} subtitle={g.subtitle} />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <CategoryFilter
          categories={categories}
          labels={p.categories}
          allLabel={g.all}
          value={filter}
          onChange={setFilter}
        />

        <p className="mb-6 flex items-center justify-center gap-2 text-sm text-gray-500">
          <Info className="h-4 w-4" aria-hidden /> {g.placeholderNote}
        </p>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((x) => (
            <button
              key={x.i}
              onClick={() => setOpen(x.i)}
              className="group relative overflow-hidden rounded-xl text-start focus:outline-none focus-visible:ring-4 focus-visible:ring-gold"
            >
              <ProjectImage
                category={x.category}
                src={x.src}
                alt={p.items[x.project].title}
                className="aspect-square transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-3 text-xs font-medium text-white sm:text-sm">
                {p.items[x.project].title}
              </span>
            </button>
          ))}
        </div>
      </section>

      {active && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-black/80 p-4"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-2 flex justify-end">
              <button
                onClick={() => setOpen(null)}
                className="flex items-center gap-1 rounded-md bg-white/10 px-3 py-1.5 text-sm text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" /> {g.close}
              </button>
            </div>
            <ProjectImage
              category={projectMeta[active.project].category}
              src={active.src}
              alt={p.items[active.project].title}
              label={p.photoSoon}
              className="aspect-video w-full rounded-xl"
            />
            <p className="mt-3 text-center font-medium text-white">{p.items[active.project].title}</p>
          </div>
        </div>
      )}
    </>
  );
}
