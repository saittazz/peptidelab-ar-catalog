import { Link, useParams } from "react-router-dom";
import { CheckCircle2, AlertTriangle, MessageCircle, ArrowLeft, ShieldAlert, FlaskConical, Info, Syringe, ExternalLink } from "lucide-react";
import { Layout } from "@/components/Layout";
import { peptides } from "@/data/peptides";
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
    `Hola, quiero más información sobre ${p.name}.`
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
                {p.protocol.notes && (
                  <div className="mt-4 p-4 rounded-xl border border-warning/30 bg-warning/[0.05] flex gap-3">
                    <ShieldAlert size={16} className="text-warning shrink-0 mt-0.5" />
                    <p className="text-[0.82rem] text-muted-foreground leading-relaxed">{p.protocol.notes}</p>
                  </div>
                )}
                {p.protocol.studies && p.protocol.studies.length > 0 && (
                  <div className="mt-4">
                    <p className="text-[0.78rem] font-semibold uppercase tracking-wider text-muted-foreground mb-2">Referencias cientificas</p>
                    <ul className="space-y-1.5">
                      {p.protocol.studies.map((s) => (
                        <li key={s.url}>
                          <a href={s.url} target="_blank" rel="noreferrer" className="text-[0.82rem] text-primary hover:underline leading-relaxed">
                            {s.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {p.protocol.syringes && p.protocol.syringes.length > 0 && (
                  <div className="mt-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Syringe size={14} className="text-muted-foreground" />
                      <p className="text-[0.78rem] font-semibold uppercase tracking-wider text-muted-foreground">Jeringas recomendadas</p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {p.protocol.syringes.map((s) => (
                        <div key={s.url} className="border border-border/60 rounded-xl bg-card/50 p-4 flex flex-col gap-3">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-[0.7rem] font-bold uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded-full">{s.volume}</span>
                              <p className="text-[0.88rem] font-semibold mt-1.5 leading-snug">{s.name}</p>
                            </div>
                          </div>
                          <p className="text-[0.8rem] text-muted-foreground leading-relaxed">{s.when}</p>
                          <a
                            href={s.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-primary hover:underline mt-auto"
                          >
                            Ver en Mercado Libre <ExternalLink size={11} />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Section>

              <Section title="Preguntas frecuentes">
                <FAQAccordion items={p.faq} />
              </Section>

              {/* Legal disclaimer */}
              <div className="mt-10 p-5 rounded-2xl border border-warning/25 bg-warning/[0.04] flex gap-3.5">
                <ShieldAlert size={19} className="text-warning shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground font-medium">Aviso legal:</strong>{" "}
                  La informacion presentada en esta ficha es de caracter exclusivamente educativo e informativo, basada en literatura cientifica publicada. Este sitio no comercializa, promociona ni vende ningun tipo de sustancia. No constituye consejo medico. Consulte siempre a un profesional de la salud antes de tomar cualquier decision. Para mas informacion:{" "}
                  <a href="https://wa.me/5492215227060" target="_blank" rel="noreferrer" className="text-primary hover:underline">+54 9 221 522-7060 (WhatsApp)</a>.
                </p>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-28 h-fit space-y-4">
              <div className="bg-card/70 backdrop-blur-sm border border-border/60 rounded-2xl p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-2 mb-4">
                  <Info size={16} className="text-primary" />
                  <span className="text-sm font-semibold">Ficha informativa</span>
                </div>

                <div className="space-y-3 text-xs text-muted-foreground mb-6">
                  {p.categories.map((c) => (
                    <div key={c} className="flex items-center gap-2.5">
                      <CheckCircle2 size={13} className="text-primary shrink-0" />
                      Categoria: {c}
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <a
                    href={`https://wa.me/5492215227060?text=${waMsg}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-whatsapp hover:brightness-110 active:scale-[0.98] text-white font-semibold px-5 py-3.5 rounded-xl transition-all shadow-[0_4px_20px_-4px_hsl(142_70%_49%_/_0.4)] hover:shadow-[0_6px_28px_-4px_hsl(142_70%_49%_/_0.55)]"
                  >
                    <MessageCircle size={18} /> Consultar por WhatsApp
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-warning/25 bg-warning/[0.04]">
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  <strong className="text-foreground/70 font-medium">Disclaimer:</strong>{" "}
                  Este contenido es exclusivamente educativo e informativo. No se comercializa ni vende ningun producto desde este sitio. Consulte siempre a un profesional de la salud.
                </p>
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
