import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const slides = [
  {
    image: "/images/peptides/banner-performance.jpg",
    eyebrow: "Performance",
    title: "Optimizá tu cuerpo",
    subtitle: "Secretagogos de GH, quema de grasa y síntesis muscular.",
  },
  {
    image: "/images/peptides/banner-lab.jpg",
    eyebrow: "Ciencia",
    title: "Péptidos de investigación",
    subtitle: "Compuestos de alta pureza formulados con estándares de laboratorio.",
  },
  {
    image: "/images/peptides/banner-wellness.jpg",
    eyebrow: "Bienestar & Longevidad",
    title: "Viví mejor, por más tiempo",
    subtitle: "Péptidos que actúan sobre el envejecimiento celular y la vitalidad.",
  },
];

export const CatalogBanner = () => {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = (idx: number) => {
    if (animating) return;
    setAnimating(true);
    setActive(idx);
    setTimeout(() => setAnimating(false), 600);
  };

  const next = () => go((active + 1) % slides.length);
  const prev = () => go((active - 1 + slides.length) % slides.length);

  useEffect(() => {
    timerRef.current = setInterval(next, 5000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [active]);

  return (
    <div className="relative w-full h-[320px] md:h-[440px] overflow-hidden rounded-2xl border border-border/30 shadow-2xl">
      {/* Slides */}
      {slides.map((s, i) => (
        <div
          key={i}
          className={cn(
            "absolute inset-0 transition-opacity duration-700",
            i === active ? "opacity-100 z-10" : "opacity-0 z-0"
          )}
        >
          <img
            src={s.image}
            alt={s.title}
            className="w-full h-full object-cover"
            draggable={false}
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-background/30" />

          {/* Text */}
          <div className="absolute inset-0 flex items-center">
            <div className="container">
              <div
                className={cn(
                  "max-w-lg transition-all duration-700",
                  i === active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                )}
              >
                <p className="eyebrow mb-2 text-xs md:text-sm">{s.eyebrow}</p>
                <h2 className="text-2xl md:text-4xl font-bold mb-3 leading-tight">
                  {s.title}
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {s.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Prev / Next */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-background/50 border border-border/50 text-muted-foreground hover:text-foreground hover:bg-background/80 backdrop-blur-sm transition-all"
        aria-label="Anterior"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-background/50 border border-border/50 text-muted-foreground hover:text-foreground hover:bg-background/80 backdrop-blur-sm transition-all"
        aria-label="Siguiente"
      >
        <ChevronRight size={18} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            className={cn(
              "rounded-full transition-all duration-300",
              i === active
                ? "w-6 h-2 gradient-primary"
                : "w-2 h-2 bg-white/30 hover:bg-white/50"
            )}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
