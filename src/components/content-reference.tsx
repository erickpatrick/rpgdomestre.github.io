import type { ReactNode } from "react";

export default function ContentReference({
  type,
  name,
  children,
}: {
  type?: string;
  name?: string;
  children?: ReactNode;
}) {
  const baseClasses =
    type === "artigo"
      ? "bg-pink-100"
      : type === "weekly"
        ? "bg-yellow-100"
        : "bg-blue-100";

  return (
    <div className={`p-5 ${baseClasses}`}>
      <strong className="block">{name}</strong>
      {children}
    </div>
  );
}
