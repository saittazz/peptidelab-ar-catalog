import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Truck, FlaskConical, MessageCircle, Sparkles, Microscope, Zap, Star } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ProductCard } from "@/components/ProductCard";
import { DotGridHero } from "@/components/DotGridHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { peptides } from "@/data/peptides";

const features = [
  {
    icon: ShieldCheck,
    title: "Pureza certificada",
    text: "Cada lote analizado por HPLC con certificado de análisis disponible.",
    accent: "text-primary",
    bg: "bg-primary/10 border-primary/20",
  },
  {
    icon: Truck,
    title: "Envíos a todo el país",
    text: "Logística refrigerada y discreta a toda Argentina en 24-72 horas.",
    accent: "text-accent",
    bg: "bg-accent/10 border-accent/20",
  },
  {
    icon: FlaskConical,
    title: "Asesoría especializada",
    text: "Te orientamos sobre cada compuesto y su contexto de uso en investigación.",
    accent: "text-primary",
    bg: "bg-primary/10 border-primary/20",
  },
  {
    icon: MessageCircle,
    title: "Atención por WhatsApp",
    text: "Respuesta humana, rápida y sin formularios complicados.",
    accent: "text-accent",
    bg: "bg-accent/10 border-accent/20",
  },
];

const stats = [
  { n: "10+", l: "Compuestos" },
  { n: "99%", l: "Pureza HPLC" },
  { n: "24h", l: "Despacho" },
];

const vials = [
  { id: 1, src: '/1.png', name: 'BPC-157',     category: 'Recuperación', dotColor: 'bg-orange-400',  glowColor: 'hsl(25 100% 55% / 0.5)',  direction: 'left'  },
  { id: 2, src: '/2.png', name: 'Tirzepatida', category: 'Performance',  dotColor: 'bg-cyan-400',    glowColor: 'hsl(192 100% 50% / 0.5)', direction: 'right' },
  { id: 3, src: '/3.png', name: 'GHK-Cu',      category: 'Longevidad',   dotColor: 'bg-emerald-400', glowColor: 'hsl(159 100% 45% / 0.5)', direction: 'left'  },
];

const Home = () => {
  const featured = peptides.slice(0, 3);

  const [vialsVisible, setVialsVisible] = useState<boolean[]>([false, false, false]);
  const [vialsFloat, setVialsFloat] = useState(false);
  const [hoveredVial, setHoveredVial] = useState<number | null>(null);

  useEffect(() => {
    const delays = [600, 1000, 1400];
    const timers = delays.map((delay, i) =>
      setTimeout(() => {
        setVialsVisible(prev => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      }, delay)
    );
    const floatTimer = setTimeout(() => setVialsFloat(true), 2200);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(floatTimer);
    };
  }, []);
  return (
    <Layout>
      {/* ─── Hero ─── */}
      <section className="relative min-h-[100dvh] flex items-center">
        <DotGridHero />

        <div className="container relative z-10 py-20 md:py-28 lg:py-36 lg:flex lg:items-center lg:gap-10">
          <div className="max-w-3xl lg:max-w-none lg:flex-1">
            {/* Animated badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/60 shimmer-badge text-xs text-muted-foreground mb-8 animate-slide-in-left">
              <Sparkles size={12} className="text-primary" />
              <span>Péptidos de investigación</span>
              <span className="w-px h-3 bg-border/80" />
              <span className="text-primary font-medium">Argentina</span>
            </div>

            <h1 className="font-display text-[1.7rem] sm:text-5xl md:text-6xl lg:text-[5rem] font-bold leading-[1.02] tracking-tight mb-7 animate-slide-in-left [animation-delay:80ms]">
              Ciencia que{" "}
              <span className="text-gradient relative">
                se siente
              </span>
              .<br />
              <span className="text-foreground/80">Péptidos</span> al alcance.
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed mb-10 animate-slide-in-left [animation-delay:180ms]">
              Catálogo curado de péptidos de alta pureza con información clara, asesoría profesional y envíos a todo el país.
            </p>

            <div className="flex flex-wrap gap-3 animate-slide-in-left [animation-delay:280ms]">
              <PrimaryButton as={Link} to="/catalogo" className="px-7 py-3.5 text-[0.9rem]">
                Ver catálogo <ArrowRight size={15} />
              </PrimaryButton>
              <PrimaryButton as={Link} to="/que-son-los-peptidos" variant="outline" className="px-7 py-3.5 text-[0.9rem]">
                ¿Qué son los péptidos?
              </PrimaryButton>
            </div>

            {/* Stats */}
            <div className="mt-14 flex flex-wrap gap-6 sm:gap-10 animate-slide-in-left [animation-delay:420ms]">
              {stats.map((s, i) => (
                <div key={s.l} className="relative" style={{ animationDelay: `${420 + i * 80}ms` }}>
                  <div className="font-mono text-3xl md:text-4xl font-bold text-gradient">{s.n}</div>
                  <div className="text-[11px] text-muted-foreground uppercase tracking-[0.18em] mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: vials */}
          <div
            className="hidden lg:flex relative flex-col items-center justify-center gap-4 w-[420px] flex-shrink-0"
            style={{ perspective: "1200px" }}
          >
            {/* Background orb */}
            <div
              className="w-80 h-80 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, hsl(192 100% 50% / 0.12) 0%, hsl(159 100% 45% / 0.06) 60%, transparent 100%)",
              }}
            />

            {/* Vertical connecting line */}
            <div
              className="w-[2px] h-[85%] absolute left-1/2 -translate-x-1/2 top-[7%] rounded-full pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, hsl(192 100% 50% / 0.6), hsl(159 100% 45% / 0.6))",
              }}
            />

            {/* Top badge */}
            <div className="shimmer-badge flex items-center gap-2 text-xs mb-2 px-3 py-1.5 rounded-full border border-border/60 relative z-10">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Disponibles ahora
            </div>

            {/* Vials stack */}
            <div
              className={vialsFloat ? "animate-float relative z-10" : "relative z-10"}
              style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}
            >
              {vials.map((vial, i) => (
                <div
                  key={vial.id}
                  onMouseEnter={() => setHoveredVial(vial.id)}
                  onMouseLeave={() => setHoveredVial(null)}
                  style={{
                    opacity: vialsVisible[i] ? 1 : 0,
                    transform: vialsVisible[i]
                      ? "translateX(0)"
                      : vial.direction === "left"
                      ? "translateX(-60px)"
                      : "translateX(60px)",
                    transition:
                      "opacity 700ms cubic-bezier(0.16,1,0.3,1), transform 700ms cubic-bezier(0.16,1,0.3,1)",
                    marginLeft: i === 1 ? "32px" : i === 2 ? "16px" : "0px",
                  }}
                  className="relative"
                >
                  <div
                    className="glass-card rounded-2xl overflow-hidden cursor-pointer"
                    style={{
                      opacity: hoveredVial !== null && hoveredVial !== vial.id ? 0.65 : 1,
                      transform:
                        hoveredVial === vial.id
                          ? "translateY(-10px) scale(1.03)"
                          : "translateY(0) scale(1)",
                      boxShadow:
                        hoveredVial === vial.id
                          ? `0 20px 60px -10px ${vial.glowColor}`
                          : "none",
                      transition: "all 300ms ease",
                      width: "200px",
                    }}
                  >
                    <div className="flex items-center gap-1.5 px-3 pt-3 pb-1">
                      <span className={`w-2 h-2 rounded-full ${vial.dotColor}`} />
                      <span className="eyebrow text-[10px]">{vial.name}</span>
                    </div>
                    <img
                      src={vial.src}
                      alt={vial.name}
                      className="w-full object-contain"
                      style={{ height: "180px" }}
                    />
                    <div className="flex justify-center pb-3">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
                        {vial.category}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </section>

      {/* ─── Features ─── */}
      <section className="py-16 md:py-28 relative">
        <div className="container">
          <div className="max-w-2xl mb-16">
            <ScrollReveal><p className="eyebrow mb-3">Por qué PeptideLab AR</p></ScrollReveal>
            <ScrollReveal delay={80}>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Confianza, pureza<br />y atención real.
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f, i) => (
              <div
                key={f.title}
                style={{ animationDelay: `${i * 90}ms` }}
                className="group relative bg-card rounded-2xl p-6 border border-border/60 hover:border-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] animate-fade-in-up overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className={`relative w-11 h-11 rounded-xl border ${f.bg} ${f.accent} grid place-items-center mb-5`}>
                  <f.icon size={19} />
                </div>
                <h3 className="relative font-display font-semibold text-base mb-2">{f.title}</h3>
                <p className="relative text-sm text-muted-foreground leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Catalog preview ─── */}
      <section className="py-16 md:py-28 border-t border-border/40">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <ScrollReveal><p className="eyebrow mb-3">Catálogo</p></ScrollReveal>
              <ScrollReveal delay={80}><h2 className="text-4xl md:text-5xl font-bold">Productos destacados</h2></ScrollReveal>
            </div>
            <PrimaryButton as={Link} to="/catalogo" variant="outline" className="animate-fade-in-up">
              Ver catálogo completo <ArrowRight size={14} />
            </PrimaryButton>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((p, i) => (
              <div key={p.slug} style={{ animationDelay: `${i * 100}ms` }} className="animate-fade-in-up">
                <ProductCard p={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Education teaser ─── */}
      <section className="py-16 md:py-28 border-t border-border/40">
        <div className="container grid lg:grid-cols-2 gap-14 items-center">
          <div className="animate-slide-in-left">
            <ScrollReveal><p className="eyebrow mb-3">Educación</p></ScrollReveal>
            <ScrollReveal delay={80}><h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">¿Qué son los péptidos?</h2></ScrollReveal>
            <ScrollReveal delay={160}>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-md">
                Pequeñas cadenas de aminoácidos que actúan como mensajeros precisos del cuerpo. Encajan en receptores específicos —como una llave en una cerradura— activando procesos de reparación, regulación y bienestar.
              </p>
            </ScrollReveal>
            <PrimaryButton as={Link} to="/que-son-los-peptidos">
              Leer más <ArrowRight size={14} />
            </PrimaryButton>
          </div>

          <div className="relative bg-card/60 border border-border/60 rounded-2xl p-6 md:p-10 overflow-hidden animate-slide-in-right">
            <div className="absolute inset-0 dot-grid opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] to-accent/[0.03]" />
            <div className="relative flex items-center justify-center gap-8 py-6">
              <div className="flex flex-col items-center gap-3">
                <div className="w-20 h-20 rounded-2xl gradient-primary grid place-items-center text-primary-foreground glow animate-float">
                  <Microscope size={32} />
                </div>
                <span className="text-xs font-mono text-muted-foreground">Péptido</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="font-mono text-2xl text-primary/50">→</div>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest">activa</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="w-20 h-20 rounded-full border-2 border-primary/40 grid place-items-center bg-primary/5" style={{ animationDelay: "0.5s" }}>
                  <FlaskConical size={32} className="text-primary animate-float" style={{ animationDelay: "1s" }} />
                </div>
                <span className="text-xs font-mono text-muted-foreground">Receptor</span>
              </div>
            </div>
            <p className="relative text-center text-xs text-muted-foreground mt-6 font-mono">
              Llave (péptido) + Cerradura (receptor) = Respuesta biológica
            </p>
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.06] via-transparent to-accent/[0.05]" />
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="absolute inset-0 border-y border-border/40" />
        <div className="container relative z-10 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs text-primary font-medium mb-6">
              <Zap size={12} /> Respuesta rápida
            </div>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <h2 className="text-4xl md:text-5xl font-bold mb-5">
              ¿No sabés cuál elegir?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={160}>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Nuestro equipo te orienta sin compromiso. Contanos tu objetivo y te recomendamos el compuesto ideal.
            </p>
          </ScrollReveal>
          <div className="flex flex-wrap justify-center gap-3 animate-fade-in-up [animation-delay:240ms]">
            <PrimaryButton
              as="a"
              href="https://wa.me/542215227060"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3.5 text-[0.9rem]"
            >
              <MessageCircle size={17} /> Hablar con asesor
            </PrimaryButton>
            <PrimaryButton as={Link} to="/como-elegir" variant="outline" className="px-7 py-3.5 text-[0.9rem]">
              <Star size={15} /> Guía de selección
            </PrimaryButton>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
