import { Link } from "react-router-dom";
import {
  ArrowRight, Zap, TrendingDown, Flame, Sparkles, Clock,
  Shield, Target, Leaf, Star, ShieldAlert,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { DotGridHero } from "@/components/DotGridHero";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScrollReveal } from "@/components/ScrollReveal";

const scenarios = [
  {
    icon: Zap,
    question: "¿Tenés una lesión que no termina de curar?",
    answer: "Wolverine Stack",
    sub: "BPC-157 + TB-500",
  },
  {
    icon: Target,
    question: "¿Querés más músculo y dormir mejor?",
    answer: "FIT Stack",
    sub: "CJC-1295 + Ipamorelin",
  },
  {
    icon: Flame,
    question: "¿Querés quemar la grasa de la panza?",
    answer: "Tesamorelin o AOD-9604",
    sub: "Quema grasa visceral específica",
  },
  {
    icon: Leaf,
    question: "¿Nunca usaste nada y querés arrancar suave?",
    answer: "Ipamorelin",
    sub: "El punto de entrada más limpio",
  },
  {
    icon: TrendingDown,
    question: "¿Querés bajar mucho de peso sin pasar hambre?",
    answer: "Tirzepatide",
    sub: "Pérdida de hasta 22% del peso corporal",
  },
  {
    icon: Sparkles,
    question: "¿Querés rejuvenecer la piel y el cabello?",
    answer: "GLOW Blend",
    sub: "GHK-Cu + BPC-157 + TB-500",
  },
  {
    icon: Clock,
    question: "¿Sentís que envejecés más rápido de lo que querés?",
    answer: "Epithalon o NAD+",
    sub: "Longevidad celular y reparación de ADN",
  },
  {
    icon: Shield,
    question: "¿Tu sistema inmune necesita un empujón?",
    answer: "Thymosin Alpha-1",
    sub: "Restauración de la función inmune",
  },
];

const starters = [
  {
    n: "01",
    title: "Ipamorelin",
    goal: "Primer contacto con péptidos",
    why: "El secretagogo más limpio que existe. No dispara cortisol ni prolactina. Perfecto si querés ver cómo responde tu cuerpo antes de ir por algo más potente.",
  },
  {
    n: "02",
    title: "Sermorelin",
    goal: "Seguridad ante todo",
    why: "Históricamente aprobado por la FDA. Estimula tu hormona de crecimiento de forma natural y gradual. Ideal si preferís ir con calma y con respaldo científico.",
  },
  {
    n: "03",
    title: "AOD-9604",
    goal: "Quemar grasa sin complicaciones",
    why: "Fragmento de HGH que solo actúa sobre la grasa. Sin efectos hormonales secundarios. Si tu objetivo es bajar unos kilos y no querés complicarte, este es el punto de partida.",
  },
];

const combos = [
  {
    title: "Composición corporal total",
    combo: "FIT Stack + AOD-9604",
    tag: "Más popular",
    desc: "El FIT Stack sube tu hormona de crecimiento natural y construye músculo. El AOD-9604 quema grasa al mismo tiempo. Resultado: perdés grasa y ganás músculo en paralelo.",
  },
  {
    title: "Recuperación deportiva",
    combo: "Wolverine Stack + Ipamorelin",
    tag: "Para atletas",
    desc: "El Wolverine repara tejidos, tendones y ligamentos dañados. El Ipamorelin optimiza la GH para que esa reparación sea más rápida y profunda.",
  },
  {
    title: "Anti-aging integral",
    combo: "Epithalon + NAD+",
    tag: "Longevidad",
    desc: "El Epithalon alarga los telómeros (el reloj biológico celular). El NAD+ restaura la energía mitocondrial. Los dos juntos atacan el envejecimiento desde adentro.",
  },
  {
    title: "Piel y silueta",
    combo: "GLOW Blend + Tesamorelin",
    tag: "Estética total",
    desc: "El GLOW trabaja la piel: colágeno, elastina, cabello. El Tesamorelin quema la grasa visceral que arruina la silueta. Resultado visible por dentro y por fuera.",
  },
];

const faq = [
  {
    q: "¿Me tengo que inyectar?",
    a: "La mayoría se aplican de forma subcutánea con una jeringa de insulina muy fina, que casi no duele. Hay excepciones: el GHK-Cu se puede usar tópico mezclado con cremas. Si el tema de la aguja te frena, hablanos y te recomendamos una opción sin inyección.",
  },
  {
    q: "¿Cuánto dura un vial?",
    a: "Depende del péptido y la dosis, pero en general un vial cubre entre 15 y 30 días. Una vez reconstituido con agua bacteriostática, se conserva refrigerado hasta 30 días.",
  },
  {
    q: "¿Es necesario consultar con un profesional?",
    a: "Siempre se recomienda consultar con un profesional de la salud antes de considerar cualquier protocolo. La informacion de este sitio es puramente educativa.",
  },
  {
    q: "¿Se pueden combinar?",
    a: "Sí, muchos péptidos funcionan mejor en combinación. Los combos que listamos arriba están pensados exactamente para eso. Lo importante es no mezclar sin entender cómo interactúa cada compuesto.",
  },
  {
    q: "¿Cuándo voy a ver resultados?",
    a: "Depende del objetivo. Lesiones: 2 a 4 semanas. Composición corporal: 4 a 8 semanas. Piel y cabello: 4 a 6 semanas. Anti-aging: 8 a 12 semanas para notar diferencia real.",
  },
];

const HowToChoose = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-16 border-b border-border overflow-hidden">
        <DotGridHero />
        <div className="container relative z-10 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3 animate-fade-in">Guía de elección</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-5 animate-fade-in">¿Cómo sé <span className="text-gradient">cuál elegir</span>?</h1>
          <p className="text-lg text-muted-foreground leading-relaxed animate-fade-in">
            No necesitas saber de bioquimica. Identifica tu situacion y descubri que compuesto se asocia a cada objetivo segun la investigacion cientifica.
          </p>
        </div>
      </section>

      {/* Decision system */}
      <section className="py-14 md:py-20 border-b border-border">
        <div className="container">
          <ScrollReveal delay={80}><h2 className="text-3xl md:text-4xl font-bold mb-2">¿Con cual situacion te identificas?</h2></ScrollReveal>
          <ScrollReveal delay={160}><p className="text-muted-foreground mb-10">Encontra tu caso y descubri que compuesto se asocia a cada objetivo segun la literatura.</p></ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {scenarios.map((s, i) => (
              <div
                key={s.question}
                style={{ animationDelay: `${i * 60}ms` }}
                className="bg-card border border-border rounded-xl p-5 flex flex-col gap-3 animate-slide-in-left"
              >
                <div className="w-10 h-10 rounded-lg bg-secondary text-primary grid place-items-center">
                  <s.icon size={18} />
                </div>
                <p className="text-sm font-medium leading-snug text-foreground">{s.question}</p>
                <div className="mt-auto pt-3 border-t border-border">
                  <div className="text-primary font-display font-semibold text-sm">{s.answer}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{s.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Primera vez */}
      <section className="py-14 md:py-20 border-b border-border">
        <div className="container">
          <ScrollReveal><p className="eyebrow text-sm uppercase tracking-[0.2em] text-primary mb-3">Arrancar de cero</p></ScrollReveal>
          <ScrollReveal delay={80}><h2 className="text-3xl md:text-4xl font-bold mb-2">¿Es tu primera vez?</h2></ScrollReveal>
          <ScrollReveal delay={160}><p className="text-muted-foreground mb-10">Los 3 compuestos mas recomendados en la literatura para principiantes.</p></ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-5">
            {starters.map((s, i) => (
              <div key={s.title} style={{ animationDelay: `${i * 100}ms` }} className="relative bg-card border border-border rounded-xl p-6 animate-slide-in-left">
                <div className="font-mono text-5xl font-bold text-gradient absolute top-4 right-5 opacity-20">
                  {s.n}
                </div>
                <div className="inline-block bg-accent/10 text-accent text-xs font-medium px-2.5 py-1 rounded-full mb-4">
                  {s.goal}
                </div>
                <h3 className="font-display font-bold text-xl mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Combos */}
      <section className="py-14 md:py-20 border-b border-border">
        <div className="container">
          <ScrollReveal><p className="eyebrow text-sm uppercase tracking-[0.2em] text-primary mb-3">Combinaciones</p></ScrollReveal>
          <ScrollReveal delay={80}><h2 className="text-3xl md:text-4xl font-bold mb-2">Combos que funcionan juntos</h2></ScrollReveal>
          <ScrollReveal delay={160}><p className="text-muted-foreground mb-10">Estos pares son más efectivos que cada uno por separado.</p></ScrollReveal>
          <div className="grid md:grid-cols-2 gap-5">
            {combos.map((c, i) => (
              <div key={c.title} style={{ animationDelay: `${i * 80}ms` }} className={`bg-card border border-border rounded-xl p-6 ${i % 2 === 0 ? "animate-slide-in-left" : "animate-slide-in-right"}`}>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-display font-bold text-lg">{c.title}</h3>
                  <span className="shrink-0 text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full font-medium whitespace-nowrap">
                    {c.tag}
                  </span>
                </div>
                <p className="font-mono text-sm text-accent mb-3">{c.combo}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 md:py-20 border-b border-border">
        <div className="container max-w-3xl">
          <ScrollReveal delay={80}><h2 className="text-3xl md:text-4xl font-bold mb-10">Preguntas frecuentes</h2></ScrollReveal>
          <FAQAccordion items={faq} />
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8">
        <div className="container max-w-3xl">
          <div className="p-5 rounded-2xl border border-warning/25 bg-warning/[0.04] flex gap-3.5">
            <ShieldAlert size={19} className="text-warning shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground font-medium">Aviso legal:</strong>{" "}
              Este contenido es exclusivamente educativo e informativo. No se comercializa, promociona ni vende ningun tipo de sustancia desde este sitio. La informacion no constituye consejo medico. Consulte siempre a un profesional de la salud. Para mas informacion:{" "}
              <a href="https://wa.me/5492215227060" target="_blank" rel="noreferrer" className="text-primary hover:underline">+54 9 221 522-7060 (WhatsApp)</a>.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 md:py-20">
        <div className="container">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 md:p-12 lg:p-16 text-center">
            <div className="absolute inset-0 dot-grid opacity-30" />
            <h2 className="relative text-3xl md:text-4xl font-bold mb-4">¿Queres saber mas?</h2>
            <p className="relative text-muted-foreground max-w-xl mx-auto mb-8">
              Explora las fichas informativas de cada compuesto con mecanismos de accion, protocolos de referencia y evidencia cientifica.
            </p>
            <PrimaryButton as={Link} to="/catalogo" className="relative px-7 py-3.5 text-base">
              Ver fichas informativas <ArrowRight size={16} />
            </PrimaryButton>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HowToChoose;
