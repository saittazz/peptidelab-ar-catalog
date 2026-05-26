import { useState } from "react";
import { Info, FlaskConical, Syringe, Calculator, TriangleAlert } from "lucide-react";
import { Layout } from "@/components/Layout";
import { DotGridHero } from "@/components/DotGridHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { FAQAccordion } from "@/components/FAQAccordion";
import { cn } from "@/lib/utils";

const PRESETS = [
  { label: "GHK-Cu 100mg / 1mg/dia", vial: "100", water: "2", dose: "1", unit: "mg" as const },
  { label: "BPC-157 5mg / 250mcg/dia", vial: "5", water: "2", dose: "250", unit: "mcg" as const },
  { label: "Ipamorelin 10mg / 300mcg/dia", vial: "10", water: "2", dose: "300", unit: "mcg" as const },
  { label: "CJC-1295 5mg / 100mcg/dia", vial: "5", water: "1", dose: "100", unit: "mcg" as const },
];

const STEPS = [
  {
    title: "Deja el vial a temperatura ambiente",
    desc: "Saca el vial del refrigerador y dejalo reposar 15-30 minutos. El peptido liofilizado esta mas estable a temperatura ambiente para la reconstitucion.",
  },
  {
    title: "Carga el agua bacteriostatica en una jeringa",
    desc: "Usa una jeringa limpia para cargar la cantidad de agua bacteriostatica calculada. Nunca uses agua destilada ni agua para inyectables sin bacteriostatico: el peptido se degrada en horas.",
  },
  {
    title: "Limpia los septos con alcohol",
    desc: "Frota el tapon de goma del vial de peptido y del frasco de agua con un hisopo con alcohol. Deja secar 10-15 segundos antes de pinchar.",
  },
  {
    title: "Inyecta el agua contra la pared del vial",
    desc: "Pincha el vial e inyecta el agua apuntando hacia la pared interior, nunca directo al polvo. Hazlo lentamente.",
  },
  {
    title: "Rota suavemente, nunca agites",
    desc: "Rota el vial entre tus dedos hasta que el polvo se disuelva por completo. Nunca sacudas: la agitacion mecanica rompe los enlaces peptidicos.",
  },
  {
    title: "Guarda en el refrigerador y anota la fecha",
    desc: "Una vez reconstituido guarda en frio (2-8 grados). El peptido dura hasta 30 dias refrigerado. Escribe la fecha de reconstitucion en el vial.",
  },
];

const FAQ_ITEMS = [
  {
    q: "¿Por que parece tan poca cantidad en la jeringa?",
    a: "Porque los peptidos son extremadamente concentrados. Si pusiste 2 mL de agua en un vial de 10 mg, cada mL contiene 5 mg = 5,000 mcg. Para una dosis de 500 mcg solo necesitas 0.1 mL = 10 unidades en una jeringa de 100U. Es correcto y no significa que algo salio mal.",
  },
  {
    q: "¿Por que es importante la cantidad de agua que agrego?",
    a: "Porque define la concentracion. Si agregas mas agua, cada unidad de la jeringa contiene menos peptido. Si agregas menos, cada unidad tiene mas. Lo clave es ser consistente: siempre usar la misma cantidad en el mismo vial para que tus mediciones sean exactas.",
  },
  {
    q: "¿Cuanta agua bacteriostatica le agrego al vial?",
    a: "Las cantidades mas comunes son 1 mL o 2 mL. Con 1 mL obtenes mayor concentracion (mas peptido por unidad, mas dificil medir dosis pequenias). Con 2 mL la concentracion baja y es mas facil medir con precision. Proba distintas cantidades en la calculadora para ver cual encaja mejor con tu dosis.",
  },
  {
    q: "¿Que es el agua bacteriostatica?",
    a: "Agua esteril con 0.9% de alcohol bencilico que actua como conservante. Permite que el peptido reconstituido dure hasta 30 dias refrigerado. No uses agua destilada ni suero sin bacteriostatico.",
  },
  {
    q: "¿Que es una unidad en la jeringa de insulina?",
    a: "Una jeringa estandar de insulina 100U/mL tiene marcas del 1 al 100, donde cada unidad = 0.01 mL. Si la calculadora dice '10 unidades', significa llenar hasta la marca 10. Si dice '2 unidades', llenas hasta la marca 2: eso es 0.02 mL, y es correcto.",
  },
  {
    q: "¿Puedo guardar el peptido reconstituido en el freezer?",
    a: "No es recomendable para el uso habitual. El frio extremo puede dañar la estructura del peptido. El refrigerador (2-8 grados) es lo correcto. Solo algunos protocolos de largo plazo lo congelan en alicuotas individuales para evitar ciclos de congelado/descongelado.",
  },
];

const ReconstitutionCalculator = () => {
  const [vialMg, setVialMg] = useState("10");
  const [waterMl, setWaterMl] = useState("2");
  const [doseValue, setDoseValue] = useState("500");
  const [doseUnit, setDoseUnit] = useState<"mcg" | "mg">("mcg");
  const [syringeType, setSyringeType] = useState<100 | 50>(100);

  const applyPreset = (p: typeof PRESETS[0]) => {
    setVialMg(p.vial);
    setWaterMl(p.water);
    setDoseValue(p.dose);
    setDoseUnit(p.unit);
  };

  const vial = parseFloat(vialMg) || 0;
  const water = parseFloat(waterMl) || 0;
  const dose = parseFloat(doseValue) || 0;
  const doseMcg = doseUnit === "mg" ? dose * 1000 : dose;

  const valid = vial > 0 && water > 0 && doseMcg > 0;
  const concMgPerMl = valid ? vial / water : 0;
  const concMcgPerMl = concMgPerMl * 1000;
  const volumeMl = valid ? doseMcg / concMcgPerMl : 0;
  const syringeUnits = volumeMl * 100;
  const totalDoses = valid ? Math.floor((vial * 1000) / doseMcg) : 0;
  const doseTooLarge = valid && doseMcg > vial * 1000;
  const syringeOverflow = valid && !doseTooLarge && syringeUnits > syringeType;
  const fillPct = Math.min(syringeUnits / syringeType, 1);

  const isExDefault = !valid || doseTooLarge || syringeOverflow;
  const exVial = isExDefault ? 100 : vial;
  const exWater = isExDefault ? 2 : water;
  const exDose = isExDefault ? 1000 : doseMcg;
  const exDoseMg = exDose / 1000;
  const exConc = exVial / exWater;
  const exVolume = exDose / (exConc * 1000);
  const exSyringe = isExDefault ? 50 : syringeType;
  const exUnits = exVolume * 100;
  const exFill = Math.min(exUnits / exSyringe, 1);
  const exDblWater = exWater * 2;
  const exDblConc = exVial / exDblWater;
  const exDblVolume = exDose / (exDblConc * 1000);
  const exDblUnits = exDblVolume * 100;
  const exConcDisplay = parseFloat(exConc.toFixed(2)).toString();
  const exDblConcDisplay = parseFloat(exDblConc.toFixed(2)).toString();
  const exDoseMgDisplay = parseFloat(exDoseMg.toFixed(4)).toString();

  const fmtUnits = (n: number) => {
    if (n < 0.01) return n.toFixed(3);
    if (n % 1 === 0) return n.toString();
    return parseFloat(n.toFixed(2)).toString();
  };

  const fmtConc = () =>
    concMgPerMl >= 1
      ? `${parseFloat(concMgPerMl.toFixed(2))} mg/mL`
      : `${Math.round(concMcgPerMl)} mcg/mL`;

  const fmtVol = (n: number) => parseFloat(n.toFixed(4)).toString();

  return (
    <Layout>
      <section className="relative py-16 border-b border-border overflow-hidden">
        <DotGridHero />
        <div className="container relative z-10 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3 animate-fade-in">Herramienta</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-5 animate-fade-in">
            Calculadora de <span className="text-gradient">Reconstitucion</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed animate-fade-in">
            Cuanta agua agregarle al vial, cuanto cargar en la jeringa, y por que la cantidad parece tan pequenia.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20 border-b border-border">
        <div className="container max-w-4xl">
          <ScrollReveal>
            <p className="text-sm text-muted-foreground mb-3">Cargar ejemplo rapido:</p>
            <div className="flex flex-wrap gap-2 mb-10">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  onClick={() => applyPreset(p)}
                  className="text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-colors"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Inputs */}
            <ScrollReveal>
              <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
                <h2 className="font-display font-bold text-lg flex items-center gap-2">
                  <FlaskConical size={18} className="text-primary" />
                  El vial
                </h2>

                <div>
                  <label className="text-sm font-medium text-muted-foreground block mb-1.5">
                    Cantidad del vial
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={vialMg}
                      onChange={(e) => setVialMg(e.target.value)}
                      min="0"
                      step="any"
                      className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
                    />
                    <span className="bg-secondary px-3 py-2 rounded-lg text-sm font-mono text-muted-foreground">mg</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground block mb-1.5">
                    Agua bacteriostatica a agregar
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={waterMl}
                      onChange={(e) => setWaterMl(e.target.value)}
                      min="0"
                      step="0.5"
                      className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
                    />
                    <span className="bg-secondary px-3 py-2 rounded-lg text-sm font-mono text-muted-foreground">mL</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Lo mas comun: 1 mL o 2 mL</p>
                </div>

                <div className="border-t border-border pt-5 space-y-4">
                  <h2 className="font-display font-bold text-lg flex items-center gap-2">
                    <Syringe size={18} className="text-primary" />
                    La dosis
                  </h2>

                  <div>
                    <label className="text-sm font-medium text-muted-foreground block mb-1.5">
                      Dosis por inyeccion
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={doseValue}
                        onChange={(e) => setDoseValue(e.target.value)}
                        min="0"
                        step="any"
                        className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
                      />
                      <div className="flex rounded-lg overflow-hidden border border-border">
                        {(["mcg", "mg"] as const).map((u) => (
                          <button
                            key={u}
                            onClick={() => setDoseUnit(u)}
                            className={cn(
                              "px-3 py-2 text-xs font-mono transition-colors",
                              doseUnit === u
                                ? "bg-primary text-primary-foreground"
                                : "bg-secondary text-muted-foreground hover:text-foreground"
                            )}
                          >
                            {u}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-muted-foreground block mb-1.5">
                      Jeringa de insulina
                    </label>
                    <div className="flex rounded-lg overflow-hidden border border-border w-fit">
                      {([100, 50] as const).map((s) => (
                        <button
                          key={s}
                          onClick={() => setSyringeType(s)}
                          className={cn(
                            "px-4 py-2 text-xs font-mono transition-colors",
                            syringeType === s
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {s}U / {s === 100 ? "1" : "0.5"}mL
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Results */}
            <ScrollReveal delay={100}>
              {!valid ? (
                <div className="bg-card border border-border rounded-2xl p-8 flex flex-col items-center justify-center gap-3 text-center h-full min-h-[300px]">
                  <Calculator size={36} className="text-muted-foreground opacity-20" />
                  <p className="text-sm text-muted-foreground">Completa los datos para ver los resultados.</p>
                </div>
              ) : doseTooLarge ? (
                <div className="bg-destructive/10 border border-destructive/30 rounded-2xl p-6 flex gap-3">
                  <TriangleAlert size={18} className="text-destructive shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground">
                    La dosis ({doseValue} {doseUnit}) supera el contenido total del vial ({vial} mg). Revisa los valores.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-card border border-border rounded-xl p-5">
                    <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Concentracion</p>
                    <p className="text-2xl font-display font-bold">{fmtConc()}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {vial}mg en {water}mL = {concMcgPerMl.toLocaleString("es-AR")} mcg por cada mL de solucion
                    </p>
                  </div>

                  <div className="bg-card border border-border rounded-xl p-5">
                    <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Volumen a cargar</p>
                    <p className="text-2xl font-display font-bold">{fmtVol(volumeMl)} mL</p>
                    <p className="text-xs text-muted-foreground mt-1">para tu dosis de {doseValue} {doseUnit}</p>
                  </div>

                  <div
                    className={cn(
                      "rounded-xl p-5 border",
                      syringeOverflow
                        ? "bg-warning/10 border-warning/30"
                        : "bg-primary/[0.08] border-primary/30"
                    )}
                  >
                    <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                      Marcar en la jeringa ({syringeType}U)
                    </p>
                    <p
                      className={cn(
                        "text-4xl font-display font-bold",
                        syringeOverflow ? "text-warning" : "text-primary"
                      )}
                    >
                      {fmtUnits(syringeUnits)}{" "}
                      <span className="text-xl font-normal">unidades</span>
                    </p>

                    {syringeOverflow ? (
                      <p className="text-xs text-warning mt-2">
                        La dosis supera la jeringa de {syringeType}U ({syringeType === 100 ? "1 mL" : "0.5 mL"}). Proba agregar mas agua al vial o cambia a una jeringa mas grande.
                      </p>
                    ) : (
                      <div className="mt-4">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground font-mono">0</span>
                          <div className="flex-1 relative h-3 bg-secondary rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full gradient-primary-h transition-all duration-500"
                              style={{ width: `${fillPct * 100}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground font-mono">{syringeType}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1.5 text-center">
                          Llenas el {(fillPct * 100).toFixed(1)}% de la jeringa - es normal
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="bg-card border border-border rounded-xl p-5">
                    <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Duracion del vial</p>
                    <p className="text-2xl font-display font-bold">{totalDoses} dosis</p>
                    <div className="flex gap-4 text-sm text-muted-foreground mt-1">
                      <span>
                        1x/dia: <strong className="text-foreground">{totalDoses} dias</strong>
                      </span>
                      <span>
                        2x/dia: <strong className="text-foreground">{Math.floor(totalDoses / 2)} dias</strong>
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </ScrollReveal>
          </div>

          {valid && !doseTooLarge && !syringeOverflow && syringeUnits <= 25 && (
            <ScrollReveal delay={200}>
              <div className="mt-6 p-5 rounded-2xl border border-primary/20 bg-primary/[0.04] flex gap-3.5">
                <Info size={18} className="text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">¿Por que parece tan poco en la jeringa?</strong>{" "}
                  Con {water} mL de agua en un vial de {vial} mg, la concentracion es de {fmtConc()}.
                  Para {doseValue} {doseUnit} solo necesitas {fmtVol(volumeMl)} mL, que son exactamente{" "}
                  {fmtUnits(syringeUnits)} unidades en la jeringa. Esto es correcto. Los peptidos son muy
                  concentrados y las dosis son pequenias.
                </p>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      <section className="py-14 md:py-20 border-b border-border">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">Entender la cuenta</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              ¿Como se llega a esas unidades?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <p className="text-muted-foreground mb-6">
              Explicado desde cero, sin asumir que sabes nada de quimica.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className={cn(
              "mb-10 p-4 rounded-xl border flex gap-3 items-start text-sm leading-relaxed",
              isExDefault
                ? "border-border bg-card text-muted-foreground"
                : "border-primary/25 bg-primary/[0.05] text-muted-foreground"
            )}>
              <Info size={15} className="text-primary shrink-0 mt-0.5" />
              <p>
                {isExDefault ? (
                  <>
                    La calculadora de arriba esta vacia o tiene un error.{" "}
                    <strong className="text-foreground">Esta explicacion usa el ejemplo de 100mg de GHK-Cu con 2mL de agua y 1mg de dosis.</strong>{" "}
                    Carga tus propios datos arriba y la explicacion se amolda a tu peptido y dosis al instante.
                  </>
                ) : (
                  <>
                    <strong className="text-foreground">Los numeros de esta explicacion son los que ingresaste en la calculadora.</strong>{" "}
                    Cambia cualquier valor arriba y todo se actualiza al instante.
                  </>
                )}
              </p>
            </div>
          </ScrollReveal>

          {/* Step 1 */}
          <ScrollReveal delay={0}>
            <div className="flex gap-4 mb-6">
              <div className="w-8 h-8 rounded-full gradient-primary shrink-0 grid place-items-center text-primary-foreground text-sm font-bold mt-0.5">
                1
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-lg mb-3">El peptido pasa de polvo a liquido</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Cuando tenes el vial cerrado, adentro hay polvo seco. No podrias cargarlo en una jeringa aunque quisieras.
                  Cuando le agregas agua, ese polvo se disuelve y desaparece: ahora tenes un liquido.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-card border border-border rounded-xl p-4 text-center">
                    <p className="text-2xl mb-2">🧪</p>
                    <p className="text-xs font-semibold text-foreground mb-1">Antes</p>
                    <p className="text-xs text-muted-foreground">Polvo seco en el fondo del vial. No se puede medir en jeringa.</p>
                  </div>
                  <div className="bg-primary/[0.06] border border-primary/20 rounded-xl p-4 text-center">
                    <p className="text-2xl mb-2">💉</p>
                    <p className="text-xs font-semibold text-foreground mb-1">Despues</p>
                    <p className="text-xs text-muted-foreground">Liquido transparente. Ahora si se puede medir y cargar.</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Step 2 */}
          <ScrollReveal delay={80}>
            <div className="flex gap-4 mb-6">
              <div className="w-8 h-8 rounded-full gradient-primary shrink-0 grid place-items-center text-primary-foreground text-sm font-bold mt-0.5">
                2
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-lg mb-3">El agua define cuanto peptido hay en cada mL</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  El peptido se reparte de forma pareja en toda el agua que agregaste.
                  Con {exVial}mg disueltos en {exWater}mL, en cada mL hay exactamente{" "}
                  {exConcDisplay}mg. A eso se le llama <strong className="text-foreground">concentracion</strong>.
                </p>
                <div className="bg-card border border-border rounded-xl p-5">
                  <p className="text-xs text-muted-foreground mb-3 uppercase tracking-widest">
                    Tu caso: {exVial}mg en {exWater}mL
                  </p>
                  <div className="flex items-center gap-3 text-sm flex-wrap">
                    <div className="text-center">
                      <p className="font-mono font-bold text-lg text-foreground">{exVial}mg</p>
                      <p className="text-xs text-muted-foreground">en el vial</p>
                    </div>
                    <p className="text-muted-foreground">repartido en</p>
                    <div className="text-center">
                      <p className="font-mono font-bold text-lg text-foreground">{exWater}mL</p>
                      <p className="text-xs text-muted-foreground">de agua</p>
                    </div>
                    <p className="text-muted-foreground">=</p>
                    <div className="text-center bg-primary/10 border border-primary/20 rounded-lg px-4 py-2">
                      <p className="font-mono font-bold text-lg text-primary">{exConcDisplay}mg</p>
                      <p className="text-xs text-muted-foreground">por cada mL</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Step 3 */}
          <ScrollReveal delay={120}>
            <div className="flex gap-4 mb-6">
              <div className="w-8 h-8 rounded-full gradient-primary shrink-0 grid place-items-center text-primary-foreground text-sm font-bold mt-0.5">
                3
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-lg mb-3">La pregunta que resuelve todo</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Una vez que sabes cuanto peptido hay en cada mL, la unica pregunta que necesitas hacerte es:
                </p>
                <div className="bg-primary/[0.08] border border-primary/25 rounded-2xl p-5 mb-4 text-center">
                  <p className="text-base font-semibold text-foreground leading-snug">
                    "Si en 1mL tengo {exConcDisplay}mg,<br />
                    ¿cuantos mL necesito para tener {exDoseMgDisplay}mg?"
                  </p>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Y la respuesta es simplemente dividir:{" "}
                  <strong className="text-foreground font-mono">{exDoseMgDisplay}mg ÷ {exConcDisplay}mg/mL = {fmtVol(exVolume)}mL</strong>.
                  Eso es todo. La division es esa pregunta escrita en forma de cuenta.
                </p>
                {!isExDefault && doseUnit === "mcg" && (
                  <p className="text-xs text-muted-foreground mt-2 bg-secondary/50 rounded-lg px-3 py-2">
                    Ingresaste la dosis en mcg: {dose}mcg = {exDoseMgDisplay}mg. En la cuenta usamos mg porque la concentracion tambien esta en mg/mL, asi las unidades se cancelan correctamente.
                  </p>
                )}
              </div>
            </div>
          </ScrollReveal>

          {/* Step 4 */}
          <ScrollReveal delay={160}>
            <div className="flex gap-4 mb-6">
              <div className="w-8 h-8 rounded-full gradient-primary shrink-0 grid place-items-center text-primary-foreground text-sm font-bold mt-0.5">
                4
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-lg mb-3">Convertir mL a unidades en la jeringa</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Las jeringas de insulina no tienen marcas en mL: tienen marcas en unidades.
                  En una jeringa de {exSyringe}U, cada unidad equivale a 0.01mL.
                  Para saber cuantas unidades marcar, dividi los mL por 0.01.
                </p>
                <div className="bg-card border border-border rounded-xl p-5">
                  <p className="text-xs text-muted-foreground mb-4 uppercase tracking-widest">La cuenta completa</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <span className="w-5 h-5 rounded-full bg-secondary grid place-items-center text-xs font-bold shrink-0">a</span>
                      <span className="text-muted-foreground">Concentracion:</span>
                      <span className="font-mono text-foreground">{exVial}mg ÷ {exWater}mL = <strong>{exConcDisplay}mg/mL</strong></span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="w-5 h-5 rounded-full bg-secondary grid place-items-center text-xs font-bold shrink-0">b</span>
                      <span className="text-muted-foreground">Volumen para {exDoseMgDisplay}mg:</span>
                      <span className="font-mono text-foreground">{exDoseMgDisplay}mg ÷ {exConcDisplay}mg/mL = <strong>{fmtVol(exVolume)}mL</strong></span>
                    </div>
                    <div className="flex items-center gap-3 text-sm border-t border-border pt-3">
                      <span className="w-5 h-5 rounded-full gradient-primary grid place-items-center text-xs font-bold shrink-0 text-primary-foreground">c</span>
                      <span className="text-muted-foreground">Unidades en jeringa:</span>
                      <span className="font-mono text-foreground">{fmtVol(exVolume)}mL ÷ 0.01 = <strong className="text-primary">{fmtUnits(exUnits)} unidades</strong></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Step 5 - why it looks empty */}
          <ScrollReveal delay={200}>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full gradient-primary shrink-0 grid place-items-center text-primary-foreground text-sm font-bold mt-0.5">
                5
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-lg mb-3">Por que la jeringa parece casi vacia</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  En una jeringa de {exSyringe}U, llenaste hasta la marca {fmtUnits(exUnits)}.
                  Eso es {fmtUnits(exUnits)} de {exSyringe} unidades posibles,
                  o sea el {(exFill * 100).toFixed(1)}% del recorrido total. La jeringa va a parecer casi vacia, y eso es correcto.
                </p>
                <div className="bg-card border border-border rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-muted-foreground font-mono">0</span>
                    <div className="flex-1 relative h-4 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full gradient-primary-h transition-all duration-500"
                        style={{ width: `${exFill * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground font-mono">{exSyringe}</span>
                  </div>
                  <p className="text-xs text-muted-foreground text-center mb-4">
                    Marca {fmtUnits(exUnits)} de {exSyringe} - el {(exFill * 100).toFixed(1)}% de la jeringa
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed bg-secondary/50 rounded-lg p-3">
                    <strong className="text-foreground">
                      ¿Y si le pusieras {exDblWater}mL de agua en vez de {exWater}mL?
                    </strong>{" "}
                    El vial seguiria teniendo los mismos {exVial}mg, pero la concentracion seria {exDblConcDisplay}mg/mL.
                    Para {exDoseMgDisplay}mg necesitarias {fmtVol(exDblVolume)}mL = {fmtUnits(exDblUnits)} unidades.
                    La jeringa seguiria pareciendo vacia.
                    Eso demuestra que el total del vial no importa para la cuenta: lo que manda es la concentracion.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-14 md:py-20 border-b border-border">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Como reconstituir paso a paso</h2>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <p className="text-muted-foreground mb-10">El proceso correcto para no arruinar el peptido.</p>
          </ScrollReveal>
          <div className="space-y-4">
            {STEPS.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 60}>
                <div className="flex gap-4 bg-card border border-border rounded-xl p-5">
                  <div className="w-8 h-8 rounded-full gradient-primary shrink-0 grid place-items-center text-primary-foreground text-sm font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-foreground mb-1">{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container max-w-3xl">
          <ScrollReveal delay={80}>
            <h2 className="text-3xl md:text-4xl font-bold mb-10">Preguntas frecuentes</h2>
          </ScrollReveal>
          <FAQAccordion items={FAQ_ITEMS} />
        </div>
      </section>
    </Layout>
  );
};

export default ReconstitutionCalculator;
