import { Link, useParams } from "react-router-dom";
import { CheckCircle2, AlertTriangle, MessageCircle, Mail, ArrowLeft, ShieldAlert, FlaskConical } from "lucide-react";
import { Layout } from "@/components/Layout";
import { peptides, formatARS } from "@/data/peptides";
import { StockBadge } from "@/components/StockBadge";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ProductCard } from "@/components/ProductCard";

const PeptideDetail = () => {
  const { slug } = useParams();
  const p = peptides.find((x) => x.slug === slug);

  if (!p) {
    return (
      <Layout>
        <div className="container py-32 text-center">
          <FlaskConical size={40} className="text-muted-foreground mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-4">Péptido no encontrado</h1>
          <PrimaryButton as={Link} to="/catalogo">Volver al catálogo</PrimaryButton>
        </div>
      </Layout>
    );
  }

  const related = peptides.filter((x) => x.slug !== p.slug).slice(0, 3);
  const waMsg = encodeURIComponent(
    p.priceOnRequest
      ? `Hola, me interesa ${p.name}. ¿Pueden confirmar precio y disponibilidad?`
      : `Hola, me interesa ${p.name} (${formatARS(p.price)}).`
  );

  return (
    <Layout>
      {/* Hero strip */}
      <div className="relative border-b border-border/40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-transparent to-accent/[0.03]" />
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="container relative z-10 py-12">
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6 group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
            Volver al catálogo
          </Link>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {p.categories.map((c) => (
              <span key={c} className="text-[9px] uppercase tracking-widest font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">
                {c}
              </span>
            ))}
          </div>
          <h1 className="text-[2.4rem] sm:text-5xl md:text-7xl font-bold mb-4 animate-fade-in">{p.name}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl animate-fade-in [animation-delay:60ms]">{p.intro}</p>
        </div>
      </div>

      {/* Main content */}
      <section className="py-10 md:py-14">
        <div className="container">
          <div className="grid lg:grid-cols-[1fr_380px] gap-12">
            {/* Article */}
            <article className="min-w-0">
              <Section title="¿Qué es?">
                <p className="text-muted-foreground leading-relaxed text-[0.95rem]">{p.whatIs}</p>
              </Section>

              <Section title="¿Cómo actúa?">
                <p className="text-muted-foreground leading-relaxed text-[0.95rem]">{p.howActs}</p>
              </Section>

              <Section title="Usos reportados">
                <ul className="space-y-3">
                  {p.uses.map((u) => (
                    <li key={u} className="flex gap-3 text-muted-foreground text-[0.95rem]">
                      <CheckCircle2 size={17} className="text-success shrink-0 mt-0.5" />
                      <span>{u}</span>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section title="Efectos secundarios">
                <ul className="space-y-3">
                  {p.sideEffects.map((s) => (
                    <li key={s} className="flex gap-3 text-muted-foreground text-[0.95rem]">
                      <AlertTriangle size={17} className="text-warning shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section title="Protocolo de referencia">
                <div className="overflow-hidden border border-border/60 rounded-2xl bg-card/50">
                  <table className="w-full text-sm">
                    <tbody>
                      {[
                        ["Dosis", p.protocol.dose],
                        ["Frecuencia", p.protocol.frequency],
                        ["Duración", p.protocol.duration],
                        ["Vía", p.protocol.route],
                      ].map(([k, v], i) => (
                        <tr key={k} className={`border-b border-border/40 last:border-0 ${i % 2 === 0 ? "bg-secondary/20" : ""}`}>
                          <td className="py-3.5 px-5 font-medium text-muted-foreground w-36 text-[0.85rem] uppercase tracking-wider">{k}</td>
                          <td className="py-3.5 px-5 font-mono text-foreground">{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Section>

              <Section title="Preguntas frecuentes">
                <FAQAccordion items={p.faq} />
              </Section>

              {/* Legal disclaimer */}
              <div className="mt-10 p-5 rounded-2xl border border-warning/25 bg-warning/[0.04] flex gap-3.5">
                <ShieldAlert size={19} className="text-warning shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground font-medium">Aviso legal:</strong>{" "}
                  Producto destinado exclusivamente a fines de investigación. No apto para consumo humano. La información es de carácter educativo y no reemplaza el consejo médico profesional.
                </p>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-28 h-fit">
              <div className="bg-card/70 backdrop-blur-sm border border-border/60 rounded-2xl p-6 shadow-[var(--shadow-card)]">
                <StockBadge stock={p.stock} className="mb-5" />

                <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Precio</div>
                <div className="font-mono text-4xl font-bold mb-1">{formatARS(p.price)}</div>
                <div className={`text-xs text-muted-foreground ${p.orderWithDelay ? "mb-2" : "mb-7"}`}>
                  {p.priceOnRequest ? "Consultá disponibilidad y precio" : "USD · sin cargos ocultos"}
                </div>
                {p.orderWithDelay && (
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400/90 bg-amber-400/10 border border-amber-400/20 rounded-lg px-3 py-1.5 mb-7">
                    <span>⏳</span> Se puede pedir con demora
                  </div>
                )}

                <div className="space-y-3">
                  <a
                    href={`https://wa.me/542215227060?text=${waMsg}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-whatsapp hover:brightness-110 active:scale-[0.98] text-white font-semibold px-5 py-3.5 rounded-xl transition-all shadow-[0_4px_20px_-4px_hsl(142_70%_49%_/_0.4)] hover:shadow-[0_6px_28px_-4px_hsl(142_70%_49%_/_0.55)]"
                  >
                    <MessageCircle size={18} /> Comprar por WhatsApp
                  </a>
                  <PrimaryButton as={Link} to="/contacto" variant="outline" className="w-full">
                    <Mail size={15} /> Otros medios de contacto
                  </PrimaryButton>
                </div>

                <div className="mt-7 pt-6 border-t border-border/50 space-y-3 text-xs text-muted-foreground">
                  {[
                    "Pureza HPLC certificada",
                    "Envío refrigerado nacional",
                    "Empaque discreto",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 size={13} className="text-success shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-14 md:py-20 border-t border-border/40">
        <div className="container">
          <p className="eyebrow mb-3">Seguí explorando</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-10">Péptidos relacionados</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {related.map((r, i) => (
              <div key={r.slug} style={{ animationDelay: `${i * 80}ms` }} className="animate-fade-in-up">
                <ProductCard p={r} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-12">
    <div className="flex items-center gap-3 mb-5">
      <div className="w-0.5 h-5 rounded-full gradient-primary shrink-0" />
      <h2 className="text-xl font-bold">{title}</h2>
    </div>
    {children}
  </section>
);

export default PeptideDetail;
