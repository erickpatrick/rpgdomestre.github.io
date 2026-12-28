import type { Metadata } from "next";
import InternalLayout from "@/components/internal-layout";

export const metadata: Metadata = {
  title: "Sistemas",
};

export default function SistemasPage() {
  return (
    <InternalLayout
      meta={{ title: "Sistemas", section: "RPG Solo", color: "blue" }}
      showSection
    >
      <p>Em construção/reformulação.</p>
    </InternalLayout>
  );
}
