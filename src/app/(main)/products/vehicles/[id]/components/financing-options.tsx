import { ProductWithSeller } from "@/services/products";

export default function FinancingBadge({
  type,
  className,
}: {
  type: ProductWithSeller["financing_option"];
  className?: string;
}) {
  switch (type) {
    case "cash":
      return (
        <div
          className={`group relative bg-green-700 text-white flex gap-2 px-3 py-1 ${className ? className : "rounded-lg text-xs font-medium"}`}
        >
          <span>💰</span>
          <span className="hidden 2xl:flex">Cash Only</span>
          <span className="hidden group-hover:block z-40 top-8 right-1 absolute bg-black p-2 rounded-lg text-xs font-medium">
            Cash
          </span>
        </div>
      );
    case "finance":
      return (
        <div
          className={`group relative bg-blue-700 text-white flex gap-2 px-3 py-1 ${className ? className : "rounded-lg text-xs font-medium"}`}
        >
          <span>🏦</span>
          <span className="hidden 2xl:flex">Financing</span>
          <span className="hidden group-hover:block z-40 top-8 right-1 absolute bg-black p-2 rounded-lg text-xs font-medium">
            Financing
          </span>
        </div>
      );
    case "both":
      return (
        <div
          className={`group relative bg-purple-700 text-white flex gap-2 px-3 py-1 ${className ? className : "rounded-lg text-xs font-medium"}`}
        >
          <span>💰🏦</span>
          <span className="hidden 2xl:flex">Cash/Finance</span>
          <span className="hidden group-hover:block z-40 top-8 right-1 absolute bg-black p-2 rounded-lg text-xs font-medium">
            Cash/Finance
          </span>
        </div>
      );
    default:
      return null;
  }
}
