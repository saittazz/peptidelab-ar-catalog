import { Link } from "react-router-dom";
import { ArrowRight, FlaskConical } from "lucide-react";
import { Peptide, formatARS } from "@/data/peptides";
import { StockBadge } from "./StockBadge";

const categoryColors: Record<string, string> = {
  "Recuperación": "from-orange-500/20 to-rose-500/10",
  "Performance": "from-cyan-500/20 to-blue-500/10",
  "Longevidad": "from-violet-500/20 to-purple-500/10",
  "Bienestar": "from-emerald-500/20 to-teal-500/10",
  "Inmune": "from-yellow-500/20 to-amber-500/10",
};

export const ProductCard = ({ p }: { p: Peptide }) => {
  const primaryCategory = p.categories[0] || "Performance";
  const gradientClass = categoryColors[primaryCategory] ?? "from-primary/20 to-accent/10";

  return (
    <div className="card-gradient-border rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
    <Link
      to={`/catalogo/${p.slug}`}
      className="group flex flex-col bg-card rounded-[calc(1rem-1px)] overflow-hidden h-full"
    >
      {/* Top media area */}
      <div className={`relative h-32 bg-gradient-to-br ${gradientClass} overflow-hidden flex items-center justify-center`}>
        <div className="absolute inset-0 dot-grid-sm opacity-50" />
        <span className="relative font-mono text-5xl font-black text-white/[0.07] select-none tracking-tighter leading-none">
          {p.name.split("-")[0]}
        </span>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-sm grid place-items-center">
            <FlaskConical size={22} className="text-white/50" />
          </div>
        </div>
        <StockBadge stock={p.stock} className="absolute top-3 right-3" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {p.categories.map((c) => (
            <span
              key={c}
              className="text-[9px] uppercase tracking-widest font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full"
            >
              {c}
            </span>
          ))}
        </div>

        <h3 className="font-display text-xl font-bold mb-1.5 group-hover:text-gradient transition-all duration-300">
          {p.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-5 flex-1 leading-relaxed">
          {p.shortDescription}
        </p>

        <div className="flex items-end justify-between pt-4 border-t border-border/60">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5">Precio</div>
            <div className="font-mono text-lg font-bold text-foreground">{formatARS(p.price)}</div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all duration-300">
            Ver ficha <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </Link>
    </div>
  );
};
