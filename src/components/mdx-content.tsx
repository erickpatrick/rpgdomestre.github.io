import { evaluate } from "@mdx-js/mdx";
import Link from "next/link";
import type { ReactNode } from "react";
import * as runtime from "react/jsx-runtime";
import Alert from "@/components/alert";
import AlterEgoSection from "@/components/alter-ego-section";
import ContentReference from "@/components/content-reference";

function normalizeHref(href?: string) {
  if (!href) return href;
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|\/|#)/i.test(href)) return href;
  return `/${href}`;
}

function MdxLink({
  href,
  children,
}: {
  href?: string;
  children?: ReactNode;
}) {
  if (!href) return <>{children}</>;
  return (
    <Link href={normalizeHref(href)!} className="underline">
      {children}
    </Link>
  );
}

const components = {
  Alert,
  AlterEgoSection,
  ContentReference,
  Link: MdxLink,
  a: ({ href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a {...props} href={normalizeHref(href)} className="underline" />
  ),
};

export default async function MdxContent({ source }: { source: string }) {
  const { default: MDXContent } = await evaluate(source, {
    ...runtime,
    useMDXComponents: () => components,
  });

  return <MDXContent components={components} />;
}
