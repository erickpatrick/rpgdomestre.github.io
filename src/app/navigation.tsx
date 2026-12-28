import NavigationLink from "@/app/navigation-link";

export default async function Navigation({
  className,
}: {
  className?: string;
}) {
  const activeClass =
    "p-2 hover:underline hover:underline-offset-8 decoration-2 decoration-wavy decoration-blue-600 font-bold underline underline-offset-8";
  const innactiveClass =
    "p-2 hover:underline hover:underline-offset-8 decoration-2 decoration-wavy decoration-blue-600";

  return (
    <nav className={`flex justify-center ${className}`}>
      <NavigationLink
        activeClass="p-2 sm:p-4 underline hover:underline text-blue-600"
        innactiveClass="p-2 sm:p-4 hover:underline text-blue-600"
        href="/rpg-solo"
        text="RPG Solo"
      />

      <NavigationLink
        activeClass="p-2 sm:p-4 underline hover:underline text-pink-600"
        innactiveClass="p-2 sm:p-4 hover:underline text-pink-600"
        href="/artigos"
        text="Artigos"
      />
    </nav>
  );
}
