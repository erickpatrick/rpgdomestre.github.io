import { Metadata } from "next";
import Footer from "@/app/footer";
import "@/app/global.css";
import Header from "@/app/header";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: {
      template: `%s | RPG do Mestre`,
      default: "RPG do Mestre",
    },
    description: "Onde o mestre ensina a jogar RPG solo",
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_VERCEL_ENV === "production"
        ? "https://www.erickpatrick.net"
        : process.env.NEXT_PUBLIC_VERCEL_URL
          ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
          : "http://localhost:3000",
    ),
    generator: "Custom",
    applicationName: "RPG do Mestre",
    keywords: "rpg, solo, board games, tabletop",
    authors: [{ name: "Erick Patrick" }],
    creator: "Erick Patrick",
    publisher: "Erick Patrick",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
}

type RootLayoutProps = {
  children: React.ReactNode;
};

export default async function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning={true}>
      <body suppressHydrationWarning={true}>
        <Header />
        <main className="prose mx-auto max-w-5xl text-slate-800">
          <section className="pb-32 max-xl:px-4">{children}</section>
        </main>
        <Footer />
      </body>
    </html>
  );
}
