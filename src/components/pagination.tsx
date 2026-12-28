import Link from "next/link";

export default function Pagination({
  page,
  totalPages,
  href,
}: {
  page: number;
  totalPages: number;
  href: string;
}) {
  const previousPage = page > 1 ? page - 1 : null;
  const nextPage = page < totalPages ? page + 1 : null;

  return (
    <div className="flex items-start justify-between py-12">
      {previousPage ? (
        <Link
          href={`${href}?page=${previousPage}`}
          className="inline-block rounded bg-gray-300 px-2 py-1 font-bold no-underline! hover:bg-gray-600 hover:text-gray-100"
          title="Página anterior"
        >
          Anterior
        </Link>
      ) : (
        <span />
      )}
      {nextPage ? (
        <Link
          href={`${href}?page=${nextPage}`}
          className="inline-block rounded bg-gray-300 px-2 py-1 font-bold no-underline! hover:bg-gray-600 hover:text-gray-100"
          title="Próxima página"
        >
          Próxima
        </Link>
      ) : (
        <span />
      )}
    </div>
  );
}
