import type { Metadata } from "next";
import View from "@/components/views/ContactView";

export const metadata: Metadata = { title: "Contact Us" };

export default function Page() {
  return <View />;
}
