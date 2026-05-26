import { Link } from "react-router-dom";
import { FlaskConical, Instagram, MessageCircle, Mail, ArrowUpRight } from "lucide-react";

const navLinks = [
  { to: "/catalogo", label: "Catálogo informativo" },
  { to: "/como-elegir", label: "Guía de elección" },
  { to: "/que-son-los-peptidos", label: "¿Qué son los péptidos?" },
  { to: "/contacto", label: "Contacto" },
];

const contactItems = [
  { icon: MessageCircle, text: "WhatsApp +54 221 522-7060", color: "text-success", href: "https://wa.me/542215227060" },
  { icon: Mail, text: "hola@peptidelab.ar", color: "text-primary", href: "mailto:hola@peptidelab.ar" },
  { icon: Instagram, text: "@peptidelab.ar", color: "text-primary", href: "https://instagram.com/peptidelab.ar" },
];

export const Footer = () => {
  return (
    <footer className="mt-20 relative overflow-hidden">
      {/* Gradient separator line */}
      <div className="h-px gradient-primary-h opacity-20" />

      <div className="bg-card/30 backdrop-blur-sm border-t border-border/40">
        <div className="container py-16 grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-5 w-fit group">
              <span className="w-9 h-9 rounded-xl gradient-primary grid place-items-center text-primary-foreground shadow-[0_0_20px_-4px_hsl(192_100%_50%_/_0.4)]">
                <FlaskConical size={17} strokeWidth={2.5} />
              </span>
              <span className="font-display font-bold text-[1.05rem] tracking-tight">
                PeptideLab <span className="text-gradient">AR</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[260px]">
              Portal educativo e informativo sobre péptidos de investigación. Contenido con fines exclusivamente divulgativos.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-muted-foreground mb-5">Navegación</h4>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="group text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1.5"
                  >
                    {l.label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-60 transition-opacity -mb-px" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-muted-foreground mb-5">Contacto</h4>
            <ul className="space-y-3.5">
              {contactItems.map((item) => (
                <li key={item.text}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <span className={`${item.color} shrink-0`}>
                      <item.icon size={15} />
                    </span>
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/40">
          <div className="container py-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
            <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
              <strong className="text-foreground/70 font-medium">Aviso legal:</strong>{" "}
              Este sitio web es de caracter exclusivamente educativo e informativo. No se promociona, comercializa ni vende ningun tipo de sustancia. La informacion aqui presentada no constituye consejo medico ni reemplaza la consulta con un profesional de la salud. Para mas informacion, comunicate al{" "}
              <a href="https://wa.me/5492215227060" target="_blank" rel="noreferrer" className="text-primary hover:underline">+54 9 221 522-7060</a>.
            </p>
            <p className="text-xs text-muted-foreground shrink-0">© {new Date().getFullYear()} PeptideLab AR</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
