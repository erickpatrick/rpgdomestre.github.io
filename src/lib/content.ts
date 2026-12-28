import fs from "node:fs";
import path from "node:path";

export type ContentMeta = {
  title: string;
  description?: string;
  date?: string;
  color?: string;
  section?: string;
  keywords?: string[] | string;
};

export type ContentEntry = ContentMeta & {
  link: string;
  slug: string[];
};

export type ContentSection = "artigos" | "weekly";

const APP_ROOT = path.join(process.cwd(), "src", "app");

function walkMdx(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return walkMdx(fullPath);
    return entry.name.endsWith(".mdx") ? [fullPath] : [];
  });
}

function getSectionFiles(section: ContentSection): string[] {
  return walkMdx(path.join(APP_ROOT, section));
}

function relativeSlug(section: ContentSection, file: string): string[] {
  const relative = path.relative(path.join(APP_ROOT, section), file);
  return relative.replace(/\.mdx$/, "").split(path.sep);
}

export function parseMeta(source: string): ContentMeta | null {
  const match = source.match(/export const meta\s*=\s*(\{[\s\S]*?\n\});/);
  if (!match) return null;

  try {
    // Local, trusted MDX sources define meta as a plain JS object literal.
    return new Function(`return (${match[1]});`)() as ContentMeta;
  } catch {
    return null;
  }
}

export function stripMdxWrapper(source: string): string {
  // Drop the legacy import + meta/default-export layout wrapper, keep the prose body.
  return source.replace(
    /^import[\s\S]*?export default function[\s\S]*?\n\}\n/,
    "",
  );
}

export function getCollection(section: ContentSection): ContentEntry[] {
  return getSectionFiles(section)
    .map((file) => {
      const source = fs.readFileSync(file, "utf8");
      const meta = parseMeta(source);
      if (!meta?.date) return null;

      const slug = relativeSlug(section, file);
      return {
        ...meta,
        slug,
        link: `/${section}/${slug.join("/")}`,
      };
    })
    .filter((entry): entry is ContentEntry => entry !== null)
    .sort((a, b) => Date.parse(b.date!) - Date.parse(a.date!));
}

export function getContentPage(
  section: ContentSection,
  slug: string[],
): { meta: ContentMeta; body: string } | null {
  const file = path.resolve(APP_ROOT, section, ...slug) + ".mdx";
  const sectionRoot = path.resolve(APP_ROOT, section);

  if (file !== sectionRoot && !file.startsWith(sectionRoot + path.sep)) {
    return null;
  }
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    return null;
  }

  const source = fs.readFileSync(file, "utf8");
  const meta = parseMeta(source);
  if (!meta) return null;

  return { meta, body: stripMdxWrapper(source) };
}

export function getStaticSlugs(section: ContentSection): string[][] {
  return getSectionFiles(section).map((file) => relativeSlug(section, file));
}

export function getIndexContentPage(
  section: string,
  slug: string[],
): { meta: ContentMeta; body: string } | null {
  const sectionRoot = path.resolve(APP_ROOT, section);
  const file = path.resolve(sectionRoot, ...slug, "index.mdx");

  if (file !== sectionRoot && !file.startsWith(sectionRoot + path.sep)) {
    return null;
  }
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    return null;
  }

  const source = fs.readFileSync(file, "utf8");
  const meta = parseMeta(source);
  if (!meta) return null;

  return { meta, body: stripMdxWrapper(source) };
}

export function getIndexStaticSlugs(section: string): string[][] {
  const sectionRoot = path.resolve(APP_ROOT, section);

  return walkMdx(sectionRoot)
    .filter((file) => path.basename(file) === "index.mdx")
    .map((file) => {
      const dir = path.dirname(path.relative(sectionRoot, file));
      return dir === "." ? [] : dir.split(path.sep);
    });
}

export function getMarkdownPage(filename: "contato.md"): {
  meta: ContentMeta;
  body: string;
} | null;
export function getMarkdownPage(filename: "sobre.mdx"): {
  meta: ContentMeta;
  body: string;
} | null;
export function getMarkdownPage(filename: string): {
  meta: ContentMeta;
  body: string;
} | null {
  const file = path.join(APP_ROOT, filename);
  if (!fs.existsSync(file)) return null;

  const source = fs.readFileSync(file, "utf8");

  if (filename.endsWith(".md")) {
    const match = source.match(/^---\n([\s\S]*?)\n---\n/);
    if (!match) return null;

    const titleMatch = match[1].match(/^title:\s*"([^"]*)"/m);
    const descriptionMatch = match[1].match(
      /^description:\s*\n?\s*"([^"]*)"/m,
    );

    return {
      meta: {
        title: titleMatch?.[1] ?? "",
        description: descriptionMatch?.[1],
      },
      body: source.slice(match[0].length),
    };
  }

  const meta = parseMeta(source);
  if (!meta) return null;

  return { meta, body: stripMdxWrapper(source) };
}
