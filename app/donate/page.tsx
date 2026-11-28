import type { Metadata } from "next";
import View from "@/components/views/DonateView";

export const metadata: Metadata = { title: "Donate" };

export default function Page() {
  return <View />;
}
