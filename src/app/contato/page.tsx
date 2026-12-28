import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InternalLayout from "@/components/internal-layout";
import MdxContent from "@/components/mdx-content";
import { getMarkdownPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Informações sobre como entrar em contato RPG do Mestre, seu criador e autores",
};

export default async function ContatoPage() {
  const page = getMarkdownPage("contato.md");
  if (!page) notFound();

  return (
    <InternalLayout meta={{ ...page.meta, color: "gradient" }}>
      <MdxContent source={page.body} />
    </InternalLayout>
  );
}
