import { useMemo, useState } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { DotGridHero } from "@/components/DotGridHero";
import { ScrollReveal } from "@/components/ScrollReveal";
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

  const filtered = useMemo(() => {
    return peptides.filter((p) => {
      const matchQ = q ? (p.name + " " + p.shortDescription).toLowerCase().includes(q.toLowerCase()) : true;
      const matchC = filter === "Todos" ? true : p.categories.includes(filter as Category);
      return matchQ && matchC;
    });
  }, [q, filter]);

  const chips = ["Todos", ...categories];

  return (
    <Layout>
      {/* Header */}
      <section className="relative py-20 border-b border-border/40 overflow-hidden">
        <DotGridHero />
        <div className="container relative z-10">
          <p className="eyebrow mb-3 animate-fade-in">Catálogo</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-5 animate-fade-in [animation-delay:60ms]">
            Todos nuestros <span className="text-gradient">péptidos</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl leading-relaxed animate-fade-in [animation-delay:120ms]">
            Explorá la selección completa. Cada ficha incluye protocolo de referencia, usos reportados y precauciones.
          </p>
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

          {/* Results count */}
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
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((p, i) => (
                <div key={p.slug} style={{ animationDelay: `${i * 60}ms` }} className="animate-fade-in-up">
                  <ProductCard p={p} />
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
