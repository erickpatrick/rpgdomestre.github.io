import type { Metadata } from "next";
import InternalLayout from "@/components/internal-layout";

const DESCRIPTION =
  "Aprenda o que é RPG Solo, aprendas os sistemas que permitem jogar sozinho, descubra campanhas e aventuras para você jogar, e ferramentas que te ajudam nessa jornada.";

export const metadata: Metadata = {
  title: "RPG Solo",
  description: DESCRIPTION,
};

export default function RpgSoloPage() {
  return (
    <InternalLayout
      meta={{ title: "RPG Solo", description: DESCRIPTION, color: "blue" }}
    >
      <p>{DESCRIPTION}</p>
    </InternalLayout>
  );
}
