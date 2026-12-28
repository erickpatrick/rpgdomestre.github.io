import type { Metadata } from "next";
import InternalLayout from "@/components/internal-layout";
import entries from "./ferramentas.json";

export const metadata: Metadata = {
  title: "Ferramentas",
};

type ToolEntry = {
  title: string;
  link: string;
  description: string;
};

export default function FerramentasPage() {
  const tools: ToolEntry[] = entries;

  return (
    <InternalLayout
      meta={{ title: "Ferramentas", section: "RPG Solo", color: "blue" }}
      showSection
    >
      <div className="not-prose mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {tools.map((tool) => (
          <article
            key={tool.link}
            className="relative flex h-full flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <h2 className="text-2xl font-semibold text-blue-700">
              {tool.title}
            </h2>
            <p className="mt-2 mb-0 flex-1 text-base leading-relaxed text-slate-600">
              {tool.description}
            </p>
            <a
              href={tool.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-base text-blue-600 decoration-2 underline-offset-4 underline after:absolute after:inset-0"
            >
              Acessar ferramenta <span aria-hidden="true">&rarr;</span>
            </a>
          </article>
        ))}
      </div>
    </InternalLayout>
  );
}
