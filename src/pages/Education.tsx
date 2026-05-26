import { Link } from "react-router-dom";
import { ArrowRight, Activity, Brain, Heart, Dumbbell, Moon, Shield, ShieldAlert } from "lucide-react";
import { Layout } from "@/components/Layout";
import { DotGridHero } from "@/components/DotGridHero";
import { PrimaryButton } from "@/components/PrimaryButton";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ScrollReveal } from "@/components/ScrollReveal";

const useCases = [
  { icon: Dumbbell, title: "Recuperación", text: "Reparación de tejidos y reducción de tiempos de descanso." },
  { icon: Activity, title: "Performance", text: "Apoyo en composición corporal, fuerza y resistencia." },
  { icon: Brain, title: "Cognición", text: "Foco, memoria y modulación del estado de ánimo." },
  { icon: Heart, title: "Longevidad", text: "Procesos celulares vinculados a envejecimiento saludable." },
  { icon: Moon, title: "Sueño", text: "Mejoras reportadas en calidad y profundidad del descanso." },
  { icon: Shield, title: "Inmunidad", text: "Modulación de respuestas inmunes y antiinflamatorias." },
];

const faq = [
  { q: "¿Los péptidos son hormonas?", a: "Algunos péptidos modulan la liberación de hormonas, pero no todos lo son. La mayoría son fragmentos cortos de proteínas con funciones específicas." },
  { q: "¿Cómo se administran?", a: "La vía más habitual es subcutánea con jeringas de insulina. Cada compuesto tiene su protocolo recomendado." },
  { q: "¿Cual es el marco regulatorio en Argentina?", a: "La ANMAT clasifica estos compuestos como reactivos de uso exclusivo para investigacion cientifica. No estan aprobados como medicamentos de venta libre." },
  { q: "¿Cuánto tardan en hacer efecto?", a: "Depende del péptido y del objetivo. Algunos reportan cambios en días, otros requieren ciclos de varias semanas." },
  { q: "¿Necesito acompañamiento médico?", a: "Sí, siempre recomendamos consultar con un profesional de la salud antes de iniciar cualquier protocolo." },
  { q: "¿Cómo se conservan?", a: "Liofilizados a temperatura ambiente; reconstituidos, refrigerados entre 2°C y 8°C." },
];

const glossary = [
  { t: "Aminoácido", d: "Unidad básica que compone péptidos y proteínas." },
  { t: "GHRH", d: "Hormona liberadora de la hormona de crecimiento." },
  { t: "Liofilizado", d: "Forma sólida obtenida por deshidratación al vacío para mayor estabilidad." },
  { t: "Reconstitución", d: "Proceso de mezclar el péptido en polvo con agua bacteriostática." },
  { t: "Subcutánea", d: "Vía de administración bajo la piel, la más común para péptidos." },
];

const Education = () => {
  return (
    <Layout>
      <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
        <DotGridHero />
        <div className="container relative z-10 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3 animate-fade-in">Educación</p>
          <h1 className="text-[2.4rem] sm:text-5xl md:text-6xl font-bold mb-6 animate-fade-in">¿Qué son los <span className="text-gradient">péptidos</span>?</h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed animate-fade-in">
            Una guía clara, sin tecnicismos innecesarios, para entender cómo funcionan estos mensajeros biológicos y por qué generan tanto interés.
          </p>
        </div>
      </section>

      {/* Key & lock */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in-left">
            <ScrollReveal delay={80}><h2 className="text-3xl md:text-4xl font-bold mb-5">Llave y cerradura</h2></ScrollReveal>
            <ScrollReveal delay={160}>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Imaginá que cada célula tiene cerraduras (receptores) en su superficie. Los péptidos son llaves específicas: solo encajan en la cerradura correcta y, al hacerlo, transmiten una instrucción precisa.
              </p>
            </ScrollReveal>
            <p className="text-muted-foreground leading-relaxed">
              Esa especificidad explica por qué pueden tener efectos potentes con dosis muy pequeñas, y por qué cada péptido cumple un rol distinto en el organismo.
            </p>
          </div>
          <div className="relative bg-card border border-border rounded-2xl p-6 md:p-10 aspect-square grid place-items-center overflow-hidden animate-slide-in-right">
            <div className="absolute inset-0 dot-grid opacity-40" />
            <svg viewBox="0 0 400 400" className="relative w-full h-full max-w-sm">
              <defs>
                <linearGradient id="g1" x1="0" x2="1">
                  <stop offset="0%" stopColor="hsl(192 100% 50%)" />
                  <stop offset="100%" stopColor="hsl(159 100% 45%)" />
                </linearGradient>
              </defs>
              {/* lock cell */}
              <circle cx="270" cy="200" r="110" fill="hsl(222 33% 14%)" stroke="hsl(219 36% 18%)" strokeWidth="2" />
              <rect x="240" y="170" width="60" height="60" rx="8" fill="url(#g1)" opacity="0.15" stroke="url(#g1)" strokeWidth="2" />
              <rect x="258" y="180" width="24" height="40" rx="4" fill="hsl(222 39% 7%)" />
              {/* key peptide */}
              <g>
                <circle cx="80" cy="200" r="22" fill="url(#g1)" />
                <circle cx="120" cy="200" r="14" fill="url(#g1)" opacity="0.85" />
                <circle cx="150" cy="200" r="14" fill="url(#g1)" opacity="0.7" />
                <circle cx="180" cy="200" r="14" fill="url(#g1)" opacity="0.55" />
                <rect x="195" y="192" width="55" height="16" rx="3" fill="url(#g1)" opacity="0.4" />
                <rect x="240" y="186" width="20" height="10" fill="url(#g1)" />
                <rect x="240" y="204" width="20" height="10" fill="url(#g1)" />
              </g>
              <text x="200" y="350" textAnchor="middle" fill="hsl(217 18% 65%)" fontFamily="JetBrains Mono" fontSize="13">
                Péptido → Receptor
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* Peptides vs Anabolics */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container max-w-3xl">
          <ScrollReveal><p className="eyebrow text-sm uppercase tracking-[0.2em] text-primary mb-3">Aclaración importante</p></ScrollReveal>
          <ScrollReveal delay={80}><h2 className="text-3xl md:text-4xl font-bold mb-6">¿Es lo mismo que un anabólico?</h2></ScrollReveal>
          <div className="flex items-center gap-3 bg-destructive/10 border border-destructive/30 rounded-xl px-6 py-4 mb-10">
            <span className="text-2xl font-black text-destructive">NO.</span>
            <p className="text-foreground font-medium">Los péptidos y los anabólicos son compuestos completamente distintos en origen, mecanismo y perfil de seguridad.</p>
          </div>

          <h3 className="text-xl font-bold mb-4 text-foreground">¿Por qué no son lo mismo?</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Los <strong className="text-foreground">esteroides anabólicos androgénicos</strong> (como la testosterona sintética, la nandrolona o el oxandrolone) son moléculas derivadas del colesterol que actúan directamente sobre receptores androgénicos, <em>forzando</em> al organismo a producir músculo de manera artificial y sostenida. Este mecanismo suprime la producción hormonal natural y genera una dependencia del eje hipotálamo-hipófisis-gónadas.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-10">
            Los péptidos, en cambio, son <strong className="text-foreground">mensajeros que ya existen de forma natural en el cuerpo</strong>. No imponen nada: le indican al organismo que realice procesos que ya conoce —como liberar hormona de crecimiento de forma pulsátil y fisiológica— respetando los ritmos naturales y sin reemplazar la función endógena.
          </p>

          <h3 className="text-xl font-bold mb-6 text-foreground">¿Por qué son más saludables?</h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <div className="bg-card border border-border rounded-xl p-6">
              <p className="text-sm font-semibold text-foreground mb-2">Sin supresión hormonal</p>
              <p className="text-sm text-muted-foreground leading-relaxed">El organismo sigue produciendo sus propias hormonas. No hay cierre del eje HPA ni reducción testicular al finalizar el uso.</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <p className="text-sm font-semibold text-foreground mb-2">Sin daño hepático</p>
              <p className="text-sm text-muted-foreground leading-relaxed">Los péptidos no son 17-alfa alquilados ni pasan por metabolismo hepático de primer paso. No elevan enzimas hepáticas (ALT, AST).</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <p className="text-sm font-semibold text-foreground mb-2">Sin alteraciones cardiovasculares</p>
              <p className="text-sm text-muted-foreground leading-relaxed">Los anabólicos reducen el HDL, elevan el LDL y aumentan el riesgo de hipertrofia cardíaca. Los péptidos no alteran el perfil lipídico de esta manera.</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <p className="text-sm font-semibold text-foreground mb-2">Sin efectos androgénicos</p>
              <p className="text-sm text-muted-foreground leading-relaxed">No producen acné severo, caída de cabello, ginecomastia, agresividad hormonal ni virilización en mujeres.</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <p className="text-sm font-semibold text-foreground mb-2">Biodegradables e inocuos</p>
              <p className="text-sm text-muted-foreground leading-relaxed">Al metabolizarse, los péptidos se descomponen en aminoácidos naturales que el cuerpo reutiliza o elimina sin residuos tóxicos.</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <p className="text-sm font-semibold text-foreground mb-2">Alta selectividad tisular</p>
              <p className="text-sm text-muted-foreground leading-relaxed">Cada péptido actúa sobre receptores específicos en tejidos concretos, minimizando efectos off-target que los esteroides no pueden evitar.</p>
            </div>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
            <p className="text-muted-foreground leading-relaxed">
              <strong className="text-foreground">En resumen:</strong> donde los anabólicos reemplazan y suprimen, los péptidos estimulan y modulan. Son herramientas que trabajan <em>con</em> la fisiología del cuerpo, no contra ella. Por eso representan una alternativa más inteligente, más segura y más sostenible para quienes buscan optimizar su rendimiento, recuperación o composición corporal sin comprometer su salud a largo plazo.
            </p>
          </div>
        </div>
      </section>

      {/* Scientific Deep Dive */}
      <section className="py-14 md:py-20 border-t border-border bg-card/40">
        <div className="container max-w-4xl">
          <ScrollReveal><p className="eyebrow text-sm uppercase tracking-[0.2em] text-primary mb-3">Para el lector técnico</p></ScrollReveal>
          <ScrollReveal delay={80}><h2 className="text-3xl md:text-4xl font-bold mb-4">Fundamentos científicos de los péptidos</h2></ScrollReveal>
          <ScrollReveal delay={160}>
            <p className="text-muted-foreground leading-relaxed mb-14 max-w-2xl">
              Una mirada más profunda sobre bioquímica, mecanismos de señalización y farmacocinética para quienes necesitan entender la base molecular detrás de cada compuesto.
            </p>
          </ScrollReveal>

          {/* Block 1 */}
          <div className="mb-12">
            <h3 className="text-xl font-bold mb-3 text-foreground">1. Estructura química y enlace peptídico</h3>
            <p className="text-muted-foreground leading-relaxed mb-3">
              Los péptidos son cadenas lineales de aminoácidos unidos covalentemente mediante <strong className="text-foreground">enlaces peptídicos</strong> (–CO–NH–), formados por condensación entre el grupo carboxilo (–COOH) de un aminoácido y el grupo amino (–NH₂) del siguiente, con liberación de agua. Por convención, los péptidos de 2 a 50 residuos se denominan oligopéptidos o polipéptidos cortos, mientras que las cadenas superiores a ~50 residuos se consideran proteínas.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-3">
              La secuencia primaria (orden de aminoácidos) determina la estructura tridimensional que adopta el péptido en solución acuosa, y esta geometría condiciona directamente su afinidad por receptores específicos. Pequeñas modificaciones en la secuencia —sustitución de un único aminoácido, D-isomerización o ciclación— pueden alterar drásticamente la actividad biológica, la resistencia enzimática o la semivida plasmática.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Los péptidos sintéticos de investigación suelen incorporar <strong className="text-foreground">aminoácidos no naturales</strong> o N-metilaciones para aumentar la estabilidad frente a peptidasas endógenas (principalmente dipeptidil peptidasa IV, neprilisina y proteasas séricas), extendiendo así la ventana de acción in vivo.
            </p>
          </div>

          {/* Block 2 */}
          <div className="mb-12">
            <h3 className="text-xl font-bold mb-3 text-foreground">2. Mecanismos de señalización celular</h3>
            <p className="text-muted-foreground leading-relaxed mb-3">
              La interacción péptido–receptor sigue el modelo de complementariedad estérica y electrostática descrito por el paradigma "llave-cerradura" y su extensión moderna, el modelo de "ajuste inducido" (<em>induced fit</em>). La mayoría de los péptidos bioactivos ejercen su acción a través de tres grandes familias de receptores:
            </p>
            <ul className="space-y-3 mb-3 pl-4 border-l-2 border-primary/30">
              <li className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Receptores acoplados a proteína G (GPCR):</strong> Tras la unión del péptido, el receptor activa proteínas G heterotriméricas que modulan segundos mensajeros intracelulares (AMPc, IP₃, DAG, Ca²⁺). Es la vía empleada por GHRH, grelina, oxitocina, angiotensina II y gran parte de los péptidos neuroendocrinos.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Receptores con actividad tirosina quinasa (RTK):</strong> La unión dimeriza el receptor y activa cascadas de fosforilación intracelular (Ras/MAPK, PI3K/Akt). Relevante para factores de crecimiento peptídicos como IGF-1 y EGF.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Receptores de citoquinas y de guanilato ciclasa:</strong> Median respuestas inmunológicas, antiinflamatorias y vasodilatadoras. BPC-157, TB-500 y análogos de urotensina operan parcialmente por estas rutas.
              </li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              El resultado neto de la transducción de señal incluye modificaciones en la expresión génica (vía factores de transcripción como CREB, NF-κB o STAT), remodelado del citoesqueleto, proliferación celular, apoptosis o síntesis de proteínas específicas —todo ello con alta selectividad tisular determinada por la distribución diferencial de los receptores.
            </p>
          </div>

          {/* Block 3 */}
          <div className="mb-12">
            <h3 className="text-xl font-bold mb-3 text-foreground">3. Clasificación funcional de los péptidos de investigación</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border border-border rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-accent/10 text-foreground">
                    <th className="px-5 py-3 font-semibold border-b border-border">Categoría</th>
                    <th className="px-5 py-3 font-semibold border-b border-border">Mecanismo principal</th>
                    <th className="px-5 py-3 font-semibold border-b border-border">Ejemplos representativos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-muted-foreground">
                  <tr>
                    <td className="px-5 py-3">Secretagogos de GH</td>
                    <td className="px-5 py-3">Agonismo GHRH-R / GHS-R1a → ↑ GH endógena pulsátil</td>
                    <td className="px-5 py-3">CJC-1295, Ipamorelin, GHRP-6, MK-677</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3">Reparación tisular</td>
                    <td className="px-5 py-3">Activación de vías FAK/paxilina, angiogénesis (VEGF), modulación de NF-κB</td>
                    <td className="px-5 py-3">BPC-157, TB-500 (Tβ4), GHK-Cu</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3">Metabólicos</td>
                    <td className="px-5 py-3">Agonismo GLP-1R / GIP-R → regulación insulina, vaciamiento gástrico, lipólisis</td>
                    <td className="px-5 py-3">Semaglutide, Tirzepatide, AOD-9604</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3">Neuropéptidos</td>
                    <td className="px-5 py-3">Modulación dopaminérgica, serotoninérgica y colinérgica; BDNF, NGF</td>
                    <td className="px-5 py-3">Semax, Selank, Dihexa, PT-141</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3">Antiaging / senolíticos</td>
                    <td className="px-5 py-3">Reducción de especies reactivas de oxígeno (ROS), activación de sirtuinas, telomerasa</td>
                    <td className="px-5 py-3">Epithalon, LL-37, FOXO4-DRI</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3">Inmunomoduladores</td>
                    <td className="px-5 py-3">Regulación de linfocitos T/B, citoquinas pro- y antiinflamatorias</td>
                    <td className="px-5 py-3">Thymosin α-1, LL-37, VIP</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Block 4 */}
          <div className="mb-12">
            <h3 className="text-xl font-bold mb-3 text-foreground">4. Farmacocinética: absorción, distribución y eliminación</h3>
            <p className="text-muted-foreground leading-relaxed mb-3">
              La administración <strong className="text-foreground">subcutánea (SC)</strong> es la vía de elección para la mayoría de los péptidos de investigación porque evita el efecto de primer paso hepático y la degradación gastrointestinal extensiva. La biodisponibilidad SC de oligopéptidos oscila típicamente entre el 60 % y el 90 %, con una absorción mediada por difusión a través de capilares linfáticos dérmicos.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-3">
              El <strong className="text-foreground">volumen de distribución (Vd)</strong> varía según el peso molecular y la hidrofobicidad: los péptidos hidrofílicos de bajo PM (&lt; 1 kDa) tienden a distribuirse en el compartimento extracelular, mientras que péptidos más lipofílicos o con modificaciones de PEGilación pueden alcanzar tejidos periféricos con mayor facilidad.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-3">
              La eliminación ocurre principalmente por <strong className="text-foreground">proteólisis endógena</strong> (peptidasas plasmáticas y tisulares) y en menor medida por filtración renal glomerular para péptidos de PM &lt; 30–50 kDa. La semivida plasmática (<em>t½</em>) nativa de la mayoría de los péptidos bioactivos es de minutos; las formas modificadas (DAC, PEGilación, conjugación a albúmina) extienden la t½ a horas o incluso días, como ocurre con CJC-1295 con DAC (t½ ≈ 8 días).
            </p>
            <p className="text-muted-foreground leading-relaxed">
              El <strong className="text-foreground">pico de GH</strong> inducido por secretagogos refleja la liberación pulsátil fisiológica, lo que es metabólicamente superior a la elevación crónica de GH: preserva los ritmos circadianos del eje somatotrópico y reduce el riesgo de retroalimentación negativa en el hipotálamo y la pituitaria.
            </p>
          </div>

          {/* Block 5 */}
          <div className="mb-12">
            <h3 className="text-xl font-bold mb-3 text-foreground">5. Síntesis, pureza y estabilidad analítica</h3>
            <p className="text-muted-foreground leading-relaxed mb-3">
              Los péptidos de investigación de calidad se sintetizan mediante <strong className="text-foreground">síntesis en fase sólida (SPFS)</strong>, método Fmoc o Boc, con purificación por HPLC de fase reversa. El criterio de pureza aceptado en investigación es ≥ 98 % medido por HPLC-UV (λ = 220 nm), complementado con espectrometría de masas (ESI-MS o MALDI-TOF) para verificar la masa molecular y descartar truncaciones o productos de eliminación.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-3">
              La forma <strong className="text-foreground">liofilizada</strong> (polvo blanco o amorfo) es estable a temperatura ambiente hasta 24–36 meses si se almacena en condiciones de baja humedad y protegida de la luz UV. Una vez <strong className="text-foreground">reconstituido</strong> con agua bacteriostática (0,9 % bencil alcohol) o agua estéril, la solución debe refrigerarse a 2–8 °C y utilizarse en un lapso de 4–6 semanas, ya que la hidrólisis y oxidación de residuos susceptibles (Met, Cys, Trp) progresan a temperatura ambiente.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              La contaminación con <strong className="text-foreground">endotoxinas bacterianas</strong> (LPS) es un parámetro crítico de calidad; los proveedores serios reportan valores &lt; 1 EU/mg por el método LAL (Limulus Amebocyte Lysate), ya que niveles superiores pueden generar respuestas inflamatorias sistémicas independientes del péptido activo.
            </p>
          </div>

          {/* Block 6 */}
          <div>
            <h3 className="text-xl font-bold mb-3 text-foreground">6. Marco regulatorio y consideraciones éticas en la investigación</h3>
            <p className="text-muted-foreground leading-relaxed mb-3">
              La mayoría de los péptidos mencionados en este catálogo se encuentran en fases preclínicas o de investigación básica. En Argentina, la ANMAT clasifica estos compuestos como <strong className="text-foreground">reactivos de uso exclusivo para investigación científica</strong>; no poseen aprobación como especialidades medicinales y no pueden ser prescriptos ni dispensados en farmacias.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-3">
              A nivel internacional, la WADA (Agencia Mundial Antidopaje) prohíbe expresamente los secretagogos de GH y varios péptidos moduladores del eje somatotrópico en competencias deportivas de élite. Los investigadores y profesionales de la salud deben mantenerse actualizados respecto a las listas de sustancias prohibidas vigentes (Lista WADA, código deontológico de cada colegio profesional) antes de diseñar protocolos de investigación.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Toda investigación en seres humanos que involucre péptidos debe contar con aprobación de un <strong className="text-foreground">Comité de Ética en Investigación (CEI)</strong>, consentimiento informado escrito y adherencia a los principios de la Declaración de Helsinki. El uso responsable y documentado de estos compuestos es esencial para avanzar en el conocimiento científico y para el desarrollo futuro de aprobaciones regulatorias.
            </p>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container">
          <ScrollReveal delay={80}><h2 className="text-3xl md:text-4xl font-bold mb-10 max-w-xl">Áreas donde se utilizan</h2></ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {useCases.map((u, i) => (
              <div key={u.title} style={{ animationDelay: `${i * 80}ms` }} className="bg-card border border-border rounded-xl p-6 animate-slide-in-left">
                <div className="w-11 h-11 rounded-lg bg-accent/10 text-accent grid place-items-center mb-4">
                  <u.icon size={20} />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{u.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{u.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container max-w-3xl">
          <ScrollReveal delay={80}><h2 className="text-3xl md:text-4xl font-bold mb-10">Preguntas frecuentes</h2></ScrollReveal>
          <FAQAccordion items={faq} />
        </div>
      </section>

      {/* Glossary */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container max-w-3xl">
          <ScrollReveal delay={80}><h2 className="text-3xl md:text-4xl font-bold mb-10">Glosario</h2></ScrollReveal>
          <dl className="divide-y divide-border border-y border-border">
            {glossary.map((g) => (
              <div key={g.t} className="grid sm:grid-cols-[180px_1fr] gap-2 py-5">
                <dt className="font-display font-semibold text-foreground">{g.t}</dt>
                <dd className="text-muted-foreground">{g.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 border-t border-border">
        <div className="container max-w-3xl">
          <div className="p-5 rounded-2xl border border-warning/25 bg-warning/[0.04] flex gap-3.5">
            <ShieldAlert size={19} className="text-warning shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground font-medium">Aviso legal:</strong>{" "}
              Todo el contenido de este sitio es de caracter exclusivamente educativo e informativo. No se comercializa, promociona ni vende ningun tipo de sustancia. La informacion no constituye consejo medico ni reemplaza la consulta con un profesional de la salud. Para mas informacion:{" "}
              <a href="https://wa.me/5492215227060" target="_blank" rel="noreferrer" className="text-primary hover:underline">+54 9 221 522-7060 (WhatsApp)</a>.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="container">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 md:p-12 lg:p-16 text-center">
            <div className="absolute inset-0 dot-grid opacity-30" />
            <h2 className="relative text-3xl md:text-4xl font-bold mb-4">Explora las fichas informativas</h2>
            <p className="relative text-muted-foreground max-w-xl mx-auto mb-8">
              Conoce cada compuesto en detalle: mecanismo de accion, usos reportados y protocolos de referencia.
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

export default Education;
