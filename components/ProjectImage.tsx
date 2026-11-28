import Image from "next/image";
import type { Category } from "@/lib/content";
import { categoryIcons, categoryGradients } from "./categoryIcons";

// Shows the real photo when `src` is set, otherwise a branded placeholder.
export default function ProjectImage({
  category,
  src,
  alt,
  label,
  className = "",
}: {
  category: Category;
  src?: string;
  alt: string;
  label?: string;
  className?: string;
}) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
    );
  }
  const Icon = categoryIcons[category];
  return (
    <div
      role="img"
      aria-label={alt}
      className={`pattern-bg grid place-items-center bg-linear-to-br text-white ${categoryGradients[category]} ${className}`}
    >
      <div className="text-center">
        <Icon className="mx-auto h-12 w-12 opacity-90" aria-hidden />
        {label && <p className="mt-2 text-xs text-white/80">{label}</p>}
      </div>
    </div>
  );
}
