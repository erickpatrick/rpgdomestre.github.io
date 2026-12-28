export default function Alert({
  name,
  description,
  type,
}: {
  name?: string;
  description?: string;
  type?: string;
}) {
  const outterClasses =
    type === "warning"
      ? "mb-10 border-t-4 border-yellow-500 bg-yellow-100 px-4 py-3 text-yellow-900"
      : type === "error"
        ? "mb-10 border-t-4 border-red-500 bg-red-100 px-4 py-3 text-red-900"
        : "mb-10 border-t-4 border-blue-500 bg-blue-100 px-4 py-3 text-blue-900";
  const svgClasses =
    type === "warning"
      ? "mt-2 mr-4 size-6 fill-current text-yellow-500"
      : type === "error"
        ? "mt-2 mr-4 size-6 fill-current text-red-500"
        : "mt-2 mr-4 size-6 fill-current text-blue-500";

  return (
    <div className={outterClasses} role="alert">
      <div className="flex">
        <div>
          <svg
            className={svgClasses}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
          >
            <path d="M2.93 17.07A10 10 0 1 1 17.07 2.93 10 10 0 0 1 2.93 17.07zm12.73-1.41A8 8 0 1 0 4.34 4.34a8 8 0 0 0 11.32 11.32zM9 11V9h2v6H9v-4zm0-6h2v2H9V5z"></path>
          </svg>
        </div>
        <div>
          <p className="m-0! font-bold">{name}</p>
          <p className="mb-0!">{description}</p>
        </div>
      </div>
    </div>
  );
}
