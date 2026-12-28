import type { ReactNode } from "react";
import type { ContentMeta } from "@/lib/content";

const themes = {
  pink: { prose: "prose-pink", accent: "text-pink-600" },
  blue: { prose: "prose-blue", accent: "text-blue-600" },
  yellow: { prose: "prose-yellow", accent: "text-yellow-600" },
  gradient: { prose: "prose-slate", accent: "text-slate-600" },
} as const;

function getTheme(color?: string) {
  if (color && color in themes) {
    return themes[color as keyof typeof themes];
  }
  return themes.gradient;
}

export default function InternalLayout({
  meta,
  showSection = false,
  children,
}: {
  meta: ContentMeta;
  showSection?: boolean;
  children?: ReactNode;
}) {
  const theme = getTheme(meta.color);

  return (
    <div className="container mx-auto p-4">
      <div
        className={`prose ${theme.prose} prose-sm mx-auto py-20 sm:prose lg:prose-lg xl:prose-2xl`}
      >
        {showSection && meta.section && (
          <h6
            className={`mb-3 font-semibold tracking-wide uppercase sm:text-lg sm:leading-snug ${theme.accent}`}
          >
            {meta.section}
          </h6>
        )}
        <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
          {meta.title}
        </h1>
        {children}
      </div>
    </div>
  );
}
