import { Stock } from "@/data/peptides";
import { cn } from "@/lib/utils";

const map: Record<Stock, { label: string; cls: string }> = {
  disponible: { label: "Disponible", cls: "bg-success/10 text-success border-success/20" },
  ultimas: { label: "Últimas unidades", cls: "bg-warning/10 text-warning border-warning/20" },
  "sin-stock": { label: "Sin stock", cls: "bg-error/10 text-error border-error/20" },
};

export const StockBadge = ({ stock, className }: { stock: Stock; className?: string }) => {
  const { label, cls } = map[stock];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full border",
        cls,
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
};
