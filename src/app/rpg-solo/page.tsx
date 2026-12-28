import type { Metadata } from "next";
import Link from "next/link";
import InternalLayout from "@/components/internal-layout";

const DESCRIPTION =
  "Aprenda o que é RPG Solo, aprendas os sistemas que permitem jogar sozinho, descubra campanhas e aventuras para você jogar, e ferramentas que te ajudam nessa jornada.";

export const metadata: Metadata = {
  title: "RPG Solo",
  description: DESCRIPTION,
};

const links = [
  {
    title: "O que é RPG Solo?",
    href: "/rpg-solo/o-que-e-rpg-solo",
  },
  {
    title: "Sistemas",
    href: "/rpg-solo/sistemas",
  },
  {
    title: "Campanhas",
    href: "/rpg-solo/campanhas",
  },
  {
    title: "Ferramentas",
    href: "/rpg-solo/ferramentas",
  },
];

export default function RpgSoloPage() {
  return (
    <InternalLayout
      meta={{ title: "RPG Solo", description: DESCRIPTION, color: "blue" }}
    >
      <p>{DESCRIPTION}</p>

      <div className="not-prose mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group flex h-full items-center justify-between rounded-lg border border-slate-200 bg-white p-6 no-underline shadow-sm transition-shadow hover:border-blue-300 hover:shadow-md"
          >
            <span className="text-xl font-semibold text-blue-700 group-hover:underline">
              {link.title}
            </span>
            <span
              aria-hidden="true"
              className="text-blue-600 transition-transform group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </Link>
        ))}
      </div>
    </InternalLayout>
  );
}
