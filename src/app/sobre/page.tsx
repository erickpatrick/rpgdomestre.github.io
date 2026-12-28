import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InternalLayout from "@/components/internal-layout";
import MdxContent from "@/components/mdx-content";
import { getMarkdownPage } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const page = getMarkdownPage("sobre.mdx");
  if (!page) return {};

  return {
    title: page.meta.title,
    description: page.meta.description,
  };
}

export default async function SobrePage() {
  const page = getMarkdownPage("sobre.mdx");
  if (!page) notFound();

  return (
    <InternalLayout meta={{ ...page.meta, color: "gradient" }}>
      <MdxContent source={page.body} />
    </InternalLayout>
  );
}
