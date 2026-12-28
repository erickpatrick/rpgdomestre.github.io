import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 px-4 pt-16 pb-12 sm:pt-20 sm:pb-20 md:pt-24 xl:pt-32">
      <div className="mx-auto max-w-5xl divide-y divide-gray-200 py-4">
        <ul className="grid grid-cols-2 gap-x-8 gap-y-10 pb-14 text-sm font-medium sm:grid-cols-4 sm:pb-20">
          <li className="space-y-5 sm:col-start-2 sm:col-end-3">
            <h2 className="font-semibold tracking-wide text-gray-900 uppercase">
              RPG Solo
            </h2>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/rpg-solo/o-que-e-rpg-solo"
                  className="transition-colors duration-200 hover:underline"
                >
                  O que é?
                </Link>
              </li>
              <li>
                <Link
                  href="/rpg-solo/sistemas"
                  className="transition-colors duration-200 hover:underline"
                >
                  Sistemas
                </Link>
              </li>
              <li>
                <Link
                  href="/rpg-solo/campanhas"
                  className="transition-colors duration-200 hover:underline"
                >
                  Campanhas
                </Link>
              </li>
              <li>
                <Link
                  href="/rpg-solo/ferramentas"
                  className="transition-colors duration-200 hover:underline"
                >
                  Ferramentas
                </Link>
              </li>
            </ul>
          </li>
          <li className="space-y-5 sm:col-start-3 sm:col-end-4">
            <h2 className="font-semibold tracking-wide text-gray-900 uppercase">
              Artigos
            </h2>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/artigos"
                  className="transition-colors duration-200 hover:underline"
                >
                  Todos os artigos
                </Link>
              </li>
              <li>
                <Link
                  href="/artigos/envie-uma-correcao"
                  className="transition-colors duration-200 hover:underline"
                >
                  Envie uma correção
                </Link>
              </li>
              <li>
                <Link
                  href="/artigos/artigos-patrocinados"
                  className="transition-colors duration-200 hover:underline"
                >
                  Artigos patrocinados
                </Link>
              </li>
            </ul>
          </li>
          <li className="space-y-5 sm:col-start-4 sm:col-end-5">
            <h2 className="font-semibold tracking-wide text-gray-900 uppercase">
              RPG do Mestre
            </h2>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/sobre"
                  className="transition-colors duration-200 hover:underline"
                >
                  Sobre
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="transition-colors duration-200 hover:underline"
                >
                  Contato
                </Link>
              </li>
              <li>
                <Link
                  href="https://twitter.com/rpgdm"
                  className="transition-colors duration-200 hover:underline"
                >
                  Twitter
                </Link>
              </li>
            </ul>
          </li>
          <li className="col-span-full sm:col-span-1 sm:col-start-1 sm:col-end-2 sm:row-start-1">
            <p className="font-bold uppercase">&copy; 2026 RPG do Mestre.</p>
            <p>Todos os direitos reservados.</p>
          </li>
        </ul>
      </div>
    </footer>
  );
}
