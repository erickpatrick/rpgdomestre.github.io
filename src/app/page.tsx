import Link from "next/link";
import { getCollection } from "@/lib/content";

export default function Page() {
  const latestArticles = getCollection("artigos").slice(0, 2);

  return (
    <>
      {/* RPG Solo */}
      <div className="pb-16">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="mb-0 text-5xl font-semibold tracking-tight text-blue-600 sm:text-7xl">
              RPG Solo
            </h2>
            <p className="mt-4 text-lg font-medium text-pretty text-gray-700 sm:text-xl/8">
              Aprenda o que é RPG Solo, aprendas os sistemas que permitem jogar
              sozinho, descubra campanhas e aventuras para você jogar, e
              ferramentas que te ajudam nessa jornada.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-2xl lg:mx-0 lg:max-w-none">
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 text-base/7 font-semibold text-gray-900 sm:grid-cols-2 md:flex lg:gap-x-10">
              <Link
                href="/rpg-solo/o-que-e-rpg-solo"
                className="text-blue-600 decoration-2 underline-offset-4 hover:underline"
              >
                O que é RPG Solo? <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href="/rpg-solo/sistemas"
                className="text-blue-600 decoration-2 underline-offset-4 hover:underline"
              >
                Sistemas <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href="/rpg-solo/campanhas"
                className="text-blue-600 decoration-2 underline-offset-4 hover:underline"
              >
                Campanhas <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href="/rpg-solo/ferramentas"
                className="text-blue-600 decoration-2 underline-offset-4 hover:underline"
              >
                Ferramentas <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Artigos */}
      <div className="pb-16">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="mb-0 text-5xl font-semibold tracking-tight text-pink-600 sm:text-7xl">
              Artigos
            </h2>
            <p className="mt-4 text-lg font-medium text-pretty text-gray-700 sm:text-xl/8">
              Volta e meia, trago alguns textos próprios com ideias e dicas para
              serem aplicadas em sessões de RPG. Ganchos de aventuras, novos
              personagens, itens mágicos, mapas e mais!
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 lg:mx-0">
            {latestArticles.map((article) => (
              <div key={article.link}>
                <h3 className="mb-2 text-xl font-bold">
                  <Link
                    href={article.link}
                    className="text-pink-600 hover:underline"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mb-0 text-lg">{article.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
