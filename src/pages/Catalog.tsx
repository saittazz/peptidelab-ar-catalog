import { useMemo, useState } from "react";
import { Search, X, SlidersHorizontal, LayoutGrid, List, ArrowUpDown } from "lucide-react";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { DotGridHero } from "@/components/DotGridHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CatalogBanner } from "@/components/CatalogBanner";
import { categories, peptides, type Category } from "@/data/peptides";
import { cn } from "@/lib/utils";

const categoryDescriptions: Record<string, string> = {
  "Recuperación": "Péptidos orientados a acelerar la sanación de tejidos, reducir la inflamación y acortar los tiempos de recuperación.",
  "Performance": "Compuestos que potencian la producción de hormona de crecimiento, la síntesis muscular y la quema de grasa.",
  "Longevidad": "Péptidos que actúan sobre mecanismos celulares de reparación y regeneración para un envejecimiento saludable.",
  "Bienestar": "Compuestos con efectos sobre el estado de ánimo, el sistema nervioso y el equilibrio hormonal.",
  "Inmune": "Péptidos que modulan y fortalecen el sistema inmune ante infecciones, inflamación crónica y estrés oxidativo.",
};

const Catalog = () => {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<string>("Todos");
  const [sort, setSort] = useState<"default" | "stock" | "price-desc" | "price-asc">("default");
  const [viewMode, setViewMode] = useState<"grid" | "list">(() =>
    window.innerWidth < 768 ? "list" : "grid"
  );

  const stockOrder = { disponible: 0, ultimas: 1, "sin-stock": 2 };

  const filtered = useMemo(() => {
    const list = peptides.filter((p) => {
      const matchQ = q ? (p.name + " " + p.shortDescription).toLowerCase().includes(q.toLowerCase()) : true;
      const matchC = filter === "Todos" ? true : p.categories.includes(filter as Category);
      return matchQ && matchC;
    });

    if (sort === "stock") {
      return [...list].sort((a, b) => {
        const aInStock = !a.priceOnRequest ? 0 : 1;
        const bInStock = !b.priceOnRequest ? 0 : 1;
        if (aInStock !== bInStock) return aInStock - bInStock;
        if (!a.priceOnRequest && !b.priceOnRequest) return b.price - a.price;
        return stockOrder[a.stock] - stockOrder[b.stock];
      });
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => {
        if (a.priceOnRequest && !b.priceOnRequest) return 1;
        if (!a.priceOnRequest && b.priceOnRequest) return -1;
        return b.price - a.price;
      });
    }
    if (sort === "price-asc") {
      return [...list].sort((a, b) => {
        if (a.priceOnRequest && !b.priceOnRequest) return 1;
        if (!a.priceOnRequest && b.priceOnRequest) return -1;
        return a.price - b.price;
      });
    }
    return list;
  }, [q, filter, sort]);

  const chips = ["Todos", ...categories];

  return (
    <Layout>
      {/* Header */}
      <section className="relative py-12 border-b border-border/40 overflow-hidden">
        <DotGridHero />
        <div className="container relative z-10">
          <p className="eyebrow mb-3 animate-fade-in">Catálogo</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-5 animate-fade-in [animation-delay:60ms]">
            Todos nuestros <span className="text-gradient">péptidos</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl leading-relaxed mb-8 animate-fade-in [animation-delay:120ms]">
            Explorá la selección completa. Cada ficha incluye protocolo de referencia, usos reportados y precauciones.
          </p>
          <div className="animate-fade-in [animation-delay:180ms]">
            <CatalogBanner />
          </div>
        </div>
      </section>

      {/* Filters + grid */}
      <section className="py-12">
        <div className="container">
          {/* Search */}
          <div className="relative max-w-xl mb-6 animate-slide-in-left group">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar péptido (BPC-157, Ipamorelin…)"
              className="w-full bg-card border border-border rounded-xl pl-11 pr-10 py-3.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:shadow-[0_0_0_3px_hsl(192_100%_50%_/_0.1)] transition-all"
            />
            {q && (
              <button
                onClick={() => setQ("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Filter chips */}
          <div className="flex flex-wrap gap-2 mb-10 animate-slide-in-left [animation-delay:80ms]">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mr-1">
              <SlidersHorizontal size={13} />
            </div>
            {chips.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200",
                  filter === c
                    ? "gradient-primary text-primary-foreground border-transparent shadow-[0_0_16px_-4px_hsl(192_100%_50%_/_0.5)]"
                    : "border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/30 hover:bg-primary/[0.04]"
                )}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Category description */}
          {filter !== "Todos" && categoryDescriptions[filter] && (
            <div className="mb-8 flex gap-4 items-start p-4 bg-card/60 border border-border/60 rounded-xl animate-scale-in">
              <div className="w-1 self-stretch rounded-full gradient-primary shrink-0" />
              <div>
                <ScrollReveal delay={80}><h2 className="text-base font-semibold mb-1">{filter}</h2></ScrollReveal>
                <ScrollReveal delay={160}><p className="text-sm text-muted-foreground leading-relaxed">{categoryDescriptions[filter]}</p></ScrollReveal>
              </div>
            </div>
          )}

          {/* Results count + sort + view toggle */}
          <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground animate-fade-in">
            <span className="font-mono text-foreground font-semibold">{filtered.length}</span>
            {filtered.length === 1 ? "resultado" : "resultados"}
            {(q || filter !== "Todos") && (
              <button
                onClick={() => { setQ(""); setFilter("Todos"); }}
                className="ml-2 text-xs text-primary hover:underline"
              >
                Limpiar filtros
              </button>
            )}
            <div className="ml-auto flex items-center gap-2">
              {/* Sort select */}
              <div className="relative flex items-center">
                <ArrowUpDown size={12} className="absolute left-2.5 text-muted-foreground pointer-events-none" />
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as typeof sort)}
                  className="appearance-none bg-card border border-border/60 rounded-lg pl-7 pr-7 py-1.5 text-xs text-foreground focus:outline-none focus:border-primary/60 cursor-pointer hover:border-primary/30 transition-colors"
                >
                  <option value="default">Orden por defecto</option>
                  <option value="stock">En Stock primero</option>
                  <option value="price-desc">Precio: Mayor a menor</option>
                  <option value="price-asc">Precio: Menor a mayor</option>
                </select>
                <svg className="absolute right-2 pointer-events-none text-muted-foreground" width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                  <path d="M5 7L1 3h8L5 7z" />
                </svg>
              </div>
              {/* View toggle */}
              <div className="flex items-center gap-0.5 border border-border/60 rounded-lg p-0.5">
                <button
                  onClick={() => setViewMode("grid")}
                  title="Vista cuadrícula"
                  className={cn(
                    "p-1.5 rounded-md transition-colors",
                    viewMode === "grid" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <LayoutGrid size={15} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  title="Vista listado"
                  className={cn(
                    "p-1.5 rounded-md transition-colors",
                    viewMode === "list" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <List size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-24 border border-border/40 rounded-2xl bg-card/30">
              <p className="text-muted-foreground mb-3">No se encontraron resultados para <strong className="text-foreground">"{q}"</strong>.</p>
              <button onClick={() => { setQ(""); setFilter("Todos"); }} className="text-sm text-primary hover:underline">
                Ver todos los péptidos
              </button>
            </div>
          ) : (
            <div className={viewMode === "grid" ? "grid md:grid-cols-2 lg:grid-cols-3 gap-5" : "flex flex-col gap-3"}>
              {filtered.map((p, i) => (
                <div key={p.slug} style={{ animationDelay: `${i * 60}ms` }} className="animate-fade-in-up">
                  <ProductCard p={p} viewMode={viewMode} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Catalog;
