import { ShoppingBasket, Stethoscope, GraduationCap, Heart, Siren, Droplets, type LucideIcon } from "lucide-react";
import type { Category } from "@/lib/content";

export const categoryIcons: Record<Category, LucideIcon> = {
  ration: ShoppingBasket,
  medical: Stethoscope,
  education: GraduationCap,
  marriage: Heart,
  relief: Siren,
  community: Droplets,
};

// Gradient per category for placeholder photos
export const categoryGradients: Record<Category, string> = {
  ration: "from-emerald-700 to-emerald-500",
  medical: "from-teal-700 to-cyan-500",
  education: "from-green-800 to-lime-600",
  marriage: "from-amber-600 to-yellow-400",
  relief: "from-emerald-900 to-teal-600",
  community: "from-cyan-800 to-emerald-500",
};
