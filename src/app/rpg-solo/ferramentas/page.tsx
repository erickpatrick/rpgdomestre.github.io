import type { Metadata } from "next";
import InternalLayout from "@/components/internal-layout";

export const metadata: Metadata = {
  title: "Ferramentas",
};

export default function FerramentasPage() {
  return (
    <InternalLayout
      meta={{ title: "Ferramentas", section: "RPG Solo", color: "blue" }}
      showSection
    />
  );
}
