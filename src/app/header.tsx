import Link from "next/link";
import Image from "next/image";
import Navigation from "./navigation";

export default function Header() {
  return (
    <div className="px-4 text-center sm:flex sm:justify-between sm:py-16">
      <Link
        href="/"
        className="sm:flex-item flex items-center justify-center py-8 sm:py-0"
      >
        <Image
          src="/images/mestre.svg"
          width="80"
          height="80"
          alt="Logo RPG do Mestre"
          loading="eager"
        />

        <span className="pl-1 text-left">
          <span className="-mb-2 block bg-clip-text text-3xl font-semibold text-blue-600">
            RPG do
          </span>
          <span className="block bg-clip-text text-4xl font-black text-pink-600">
            Mestre
          </span>
        </span>
      </Link>
      <Navigation className="flex items-center justify-center font-semibold tracking-wide uppercase sm:text-lg sm:leading-snug" />
    </div>
  );
}
