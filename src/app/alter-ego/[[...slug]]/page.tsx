import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InternalLayout from "@/components/internal-layout";
import MdxContent from "@/components/mdx-content";
import { getIndexContentPage, getIndexStaticSlugs } from "@/lib/content";

type Props = { params: Promise<{ slug?: string[] }> };

export async function generateStaticParams() {
  return getIndexStaticSlugs("alter-ego").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug = [] } = await params;
  const page = getIndexContentPage("alter-ego", slug);
  if (!page) return {};

  return {
    title: page.meta.title,
    description: page.meta.description,
    keywords: page.meta.keywords,
  };
}

export default async function AlterEgoPage({ params }: Props) {
  const { slug = [] } = await params;
  const page = getIndexContentPage("alter-ego", slug);
  if (!page) notFound();

  return (
    <InternalLayout meta={page.meta} showSection>
      <MdxContent source={page.body} />
    </InternalLayout>
  );
}
