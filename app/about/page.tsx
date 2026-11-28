import type { Metadata } from "next";
import View from "@/components/views/AboutView";

export const metadata: Metadata = { title: "About Us" };

export default function Page() {
  return <View />;
}
