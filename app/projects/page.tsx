import type { Metadata } from "next";
import View from "@/components/views/ProjectsView";

export const metadata: Metadata = { title: "Projects & Events" };

export default function Page() {
  return <View />;
}
