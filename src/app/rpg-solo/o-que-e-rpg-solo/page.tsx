import type { Metadata } from "next";
import InternalLayout from "@/components/internal-layout";

export const metadata: Metadata = {
  title: "O que é RPG Solo?",
};

export default function OQueERpgSoloPage() {
  return (
    <InternalLayout
      meta={{
        title: "O que é RPG Solo?",
        section: "RPG Solo",
        color: "blue",
      }}
      showSection
    />
  );
}
