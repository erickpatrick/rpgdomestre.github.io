import type { MetadataRoute } from "next";
import { getCollection, getIndexStaticSlugs, getStaticSlugs } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const staticPaths = [
  "/",
  "/artigos",
  "/weekly",
  "/rpg-solo",
  "/rpg-solo/o-que-e-rpg-solo",
  "/rpg-solo/sistemas",
  "/rpg-solo/campanhas",
  "/rpg-solo/ferramentas",
  "/contato",
  "/sobre",
];

function entry(path: string, lastModified?: string): MetadataRoute.Sitemap[number] {
  return {
    url: `${SITE_URL}${path}`,
    ...(lastModified ? { lastModified: new Date(lastModified) } : {}),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const dates = new Map<string, string>();
  for (const item of [
    ...getCollection("artigos"),
    ...getCollection("weekly"),
  ]) {
    if (item.date) dates.set(item.link, item.date);
  }

  const contentPaths = [
    ...getStaticSlugs("artigos").map((slug) => `/artigos/${slug.join("/")}`),
    ...getStaticSlugs("weekly").map((slug) => `/weekly/${slug.join("/")}`),
    ...getIndexStaticSlugs("alter-ego").map((slug) =>
      slug.length ? `/alter-ego/${slug.join("/")}` : "/alter-ego",
    ),
  ];

  return [
    ...staticPaths.map((path) => entry(path)),
    ...contentPaths.map((path) => entry(path, dates.get(path))),
  ];
}
