import { useState } from "react";
import { MessageCircle, Instagram, Mail, Send } from "lucide-react";
import { Layout } from "@/components/Layout";
import { DotGridHero } from "@/components/DotGridHero";
import { PrimaryButton } from "@/components/PrimaryButton";
import { peptides } from "@/data/peptides";
import { toast } from "@/hooks/use-toast";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", peptide: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Mensaje enviado", description: "Te contactaremos a la brevedad por email o WhatsApp." });
    setForm({ name: "", email: "", peptide: "", message: "" });
  };

  return (
    <Layout>
      <section className="relative py-16 border-b border-border overflow-hidden">
        <DotGridHero />
        <div className="container relative z-10 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3 animate-fade-in">Contacto</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-5 animate-fade-in"><span className="text-gradient">Hablemos</span></h1>
          <p className="text-lg text-muted-foreground animate-fade-in">
            La forma más rápida de respondernos es por WhatsApp. También podés escribirnos desde el formulario.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container grid lg:grid-cols-[1fr_400px] gap-10">
          <form onSubmit={submit} className="bg-card border border-border rounded-2xl p-6 md:p-8 space-y-5">
            <Field label="Nombre">
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
            </Field>
            <Field label="Email">
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} />
            </Field>
            <Field label="Péptido de interés">
              <select value={form.peptide} onChange={(e) => setForm({ ...form, peptide: e.target.value })} className={inputCls}>
                <option value="">Seleccionar…</option>
                {peptides.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
                <option value="otro">Otro / consulta general</option>
              </select>
            </Field>
            <Field label="Mensaje">
              <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={inputCls + " resize-none"} />
            </Field>
            <PrimaryButton type="submit" className="px-6 py-3">
              Enviar mensaje <Send size={14} />
            </PrimaryButton>
          </form>

          <aside className="space-y-4">
            <a
              href="https://wa.me/542215227060"
              target="_blank" rel="noreferrer"
              className="block bg-whatsapp hover:brightness-110 transition-all rounded-2xl p-6 text-white"
            >
              <MessageCircle size={32} className="mb-3" />
              <div className="font-display text-xl font-bold mb-1">WhatsApp directo</div>
              <div className="text-sm opacity-90">+54 221 522-7060</div>
              <div className="text-xs opacity-80 mt-3">Respuesta en horario comercial · Lun-Sáb</div>
            </a>

            <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
              <a href="mailto:hola@peptidelab.ar" className="flex items-center gap-3 text-muted-foreground hover:text-foreground">
                <span className="w-10 h-10 rounded-lg bg-primary/10 text-primary grid place-items-center"><Mail size={18} /></span>
                <div>
                  <div className="text-xs uppercase tracking-wider">Email</div>
                  <div className="text-foreground">hola@peptidelab.ar</div>
                </div>
              </a>
              <a href="#" className="flex items-center gap-3 text-muted-foreground hover:text-foreground">
                <span className="w-10 h-10 rounded-lg bg-primary/10 text-primary grid place-items-center"><Instagram size={18} /></span>
                <div>
                  <div className="text-xs uppercase tracking-wider">Instagram</div>
                  <div className="text-foreground">@peptidelab.ar</div>
                </div>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
};

const inputCls = "w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors";

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">{label}</span>
    {children}
  </label>
);

export default Contact;
