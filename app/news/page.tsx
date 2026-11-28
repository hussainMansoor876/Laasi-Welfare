import type { Metadata } from "next";
import View from "@/components/views/NewsView";

export const metadata: Metadata = { title: "News & Announcements" };

export default function Page() {
  return <View />;
}
