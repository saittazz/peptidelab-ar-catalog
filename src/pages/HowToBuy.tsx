import { MessageCircle, CreditCard, Truck, PackageCheck, Banknote, Building2, Wallet } from "lucide-react";
import { Layout } from "@/components/Layout";
import { DotGridHero } from "@/components/DotGridHero";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ScrollReveal } from "@/components/ScrollReveal";

const steps = [
  { icon: MessageCircle, title: "Consultanos", text: "Escribinos por WhatsApp o desde el formulario contándonos qué péptido necesitás." },
  { icon: CreditCard, title: "Coordiná el pago", text: "Aceptamos transferencia bancaria, MercadoPago y criptomonedas." },
  { icon: PackageCheck, title: "Preparamos el pedido", text: "Empaquetado refrigerado, discreto y seguro para todo el país." },
  { icon: Truck, title: "Recibí en tu casa", text: "Despacho en 24h hábiles. Seguimiento por WhatsApp hasta la entrega." },
];

const faq = [
  { q: "¿Hacen envíos al interior?", a: "Sí, despachamos a todas las provincias de Argentina vía correo refrigerado." },
  { q: "¿Cuánto demora un envío?", a: "CABA y GBA en 24h hábiles. Resto del país entre 48 y 72 horas hábiles." },
  { q: "¿Puedo retirar en persona?", a: "Sí, contamos con punto de retiro en CABA. Coordinalo por WhatsApp." },
  { q: "¿El empaque es discreto?", a: "Totalmente. No se especifica el contenido en la etiqueta exterior." },
];

const HowToBuy = () => {
  return (
    <Layout>
      <section className="relative py-16 border-b border-border overflow-hidden">
        <DotGridHero />
        <div className="container relative z-10 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3 animate-fade-in">Proceso</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-5 animate-fade-in">Cómo <span className="text-gradient">comprar</span></h1>
          <p className="text-lg text-muted-foreground leading-relaxed animate-fade-in">
            Un proceso simple, transparente y rápido. Sin formularios largos ni demoras.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <div key={s.title} style={{ animationDelay: `${i * 100}ms` }} className="relative bg-card border border-border rounded-xl p-6 animate-slide-in-left">
                <div className="font-mono text-5xl font-bold text-gradient absolute top-4 right-5 opacity-30">
                  0{i + 1}
                </div>
                <div className="w-11 h-11 rounded-lg gradient-primary text-primary-foreground grid place-items-center mb-4">
                  <s.icon size={20} />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 border-t border-border">
        <div className="container">
          <ScrollReveal delay={80}><h2 className="text-3xl md:text-4xl font-bold mb-10">Métodos de pago</h2></ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: Building2, t: "Transferencia bancaria", d: "CBU / Alias en pesos argentinos" },
              { icon: Wallet, t: "MercadoPago", d: "Link de pago, todas las tarjetas" },
              { icon: Banknote, t: "Criptomonedas", d: "USDT, USDC y BTC" },
            ].map((m, i) => (
              <div key={m.t} style={{ animationDelay: `${i * 100}ms` }} className="bg-card border border-border rounded-xl p-6 flex items-center gap-4 animate-slide-in-left">
                <div className="w-12 h-12 rounded-lg bg-secondary text-primary grid place-items-center shrink-0">
                  <m.icon size={22} />
                </div>
                <div>
                  <div className="font-display font-semibold">{m.t}</div>
                  <div className="text-sm text-muted-foreground">{m.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 border-t border-border">
        <div className="container">
          <ScrollReveal delay={80}><h2 className="text-3xl md:text-4xl font-bold mb-6">Envíos</h2></ScrollReveal>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-card border border-border rounded-xl p-6 animate-slide-in-left">
              <h3 className="font-display font-semibold mb-2">CABA y GBA</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Entrega en 24 horas hábiles vía mensajería refrigerada. Costo fijo y opción de retiro en punto físico.</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 animate-slide-in-right">
              <h3 className="font-display font-semibold mb-2">Interior del país</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Despachos por OCA, Andreani y Correo Argentino. Tiempo estimado: 48 a 72 horas hábiles.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 border-t border-border">
        <div className="container max-w-3xl">
          <ScrollReveal delay={80}><h2 className="text-3xl md:text-4xl font-bold mb-10">Preguntas frecuentes</h2></ScrollReveal>
          <FAQAccordion items={faq} />
        </div>
      </section>
    </Layout>
  );
};

export default HowToBuy;
