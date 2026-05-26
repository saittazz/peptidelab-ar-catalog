import { MessageCircle, Instagram, Mail, ShieldAlert } from "lucide-react";
import { Layout } from "@/components/Layout";
import { DotGridHero } from "@/components/DotGridHero";

const Contact = () => {
  return (
    <Layout>
      <section className="relative py-16 border-b border-border overflow-hidden">
        <DotGridHero />
        <div className="container relative z-10 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3 animate-fade-in">Contacto</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-5 animate-fade-in"><span className="text-gradient">Consultas</span></h1>
          <p className="text-lg text-muted-foreground animate-fade-in">
            Si tenes dudas sobre el contenido de este portal o necesitas mas informacion, escribinos por WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-2xl space-y-6">
          <a
            href="https://wa.me/5492215227060?text=Hola%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20p%C3%A9ptidos"
            target="_blank" rel="noreferrer"
            className="block bg-whatsapp hover:brightness-110 transition-all rounded-2xl p-8 text-white text-center"
          >
            <MessageCircle size={40} className="mb-4 mx-auto" />
            <div className="font-display text-2xl font-bold mb-2">WhatsApp</div>
            <div className="text-lg opacity-90">+54 9 221 522-7060</div>
            <div className="text-sm opacity-80 mt-3">Para mas informacion, escribinos directamente</div>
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

          {/* Disclaimer */}
          <div className="p-5 rounded-2xl border border-warning/25 bg-warning/[0.04] flex gap-3.5">
            <ShieldAlert size={19} className="text-warning shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground font-medium">Aviso legal:</strong>{" "}
              Este sitio web es de caracter exclusivamente educativo e informativo. No se comercializa, promociona ni vende ningun tipo de sustancia. La informacion aqui presentada no constituye consejo medico ni reemplaza la consulta con un profesional de la salud.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
