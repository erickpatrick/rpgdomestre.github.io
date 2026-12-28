import type { Metadata } from "next";
import Link from "next/link";
import InternalLayout from "@/components/internal-layout";
import Pagination from "@/components/pagination";
import { getCollection } from "@/lib/content";

export const metadata: Metadata = {
  title: "Weekly",
  description: "Listagem de todas as edições da Weekly do RPG do Mestre",
  keywords:
    "rpg, roleplaying games, roleplay, weekly, newsletter, rpgdm, rpg do mestre, índice de newsletter",
};

const PER_PAGE = 10;

export default async function WeeklyPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const items = getCollection("weekly");
  const totalPages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  const page = Math.min(
    totalPages,
    Math.max(1, Number.parseInt(pageParam ?? "1", 10) || 1),
  );
  const entries = items.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <InternalLayout
      meta={{
        title: "Weekly",
        description: "Listagem de todas as edições da Weekly do RPG do Mestre",
        color: "blue",
      }}
    >
      <div className="flex flex-wrap sm:-m-12">
        {entries.map((entry) => (
          <div
            key={entry.link}
            className="flex flex-col items-start sm:p-12 md:w-1/2"
          >
            <h3 className="mt-4 mb-4 text-2xl font-medium text-blue-600! sm:text-3xl">
              {entry.title}
            </h3>
            <p className="mb-8 leading-relaxed">{entry.description}</p>
            <Link
              href={entry.link}
              className="inline-flex items-center text-blue-600!"
            >
              Ler mais →
            </Link>
          </div>
        ))}
      </div>

      <Pagination page={page} totalPages={totalPages} href="/weekly" />
    </InternalLayout>
  );
}
