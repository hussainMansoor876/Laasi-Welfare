import type { Metadata } from "next";
import View from "@/components/views/GalleryView";

export const metadata: Metadata = { title: "Gallery" };

export default function Page() {
  return <View />;
}
