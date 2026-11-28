"use client";

import type { Category } from "@/lib/content";

export default function CategoryFilter({
  categories,
  labels,
  allLabel,
  value,
  onChange,
}: {
  categories: Category[];
  labels: Record<Category, string>;
  allLabel: string;
  value: Category | "all";
  onChange: (v: Category | "all") => void;
}) {
  const opts: (Category | "all")[] = ["all", ...categories];
  return (
    <div className="mb-10 flex flex-wrap justify-center gap-2">
      {opts.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          aria-pressed={value === o}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
            value === o ? "bg-brand text-white" : "bg-gray-100 text-gray-700 hover:bg-brand-light hover:text-brand"
          }`}
        >
          {o === "all" ? allLabel : labels[o]}
        </button>
      ))}
    </div>
  );
}
