import type { Metadata } from "next";
import InternalLayout from "@/components/internal-layout";

export const metadata: Metadata = {
  title: "Campanhas",
};

export default function CampanhasPage() {
  return (
    <InternalLayout
      meta={{ title: "Campanhas", section: "RPG Solo", color: "blue" }}
      showSection
    >
      <p>Em construção/reformulação.</p>
    </InternalLayout>
  );
}
