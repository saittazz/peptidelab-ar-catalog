import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";
import { PrimaryButton } from "./PrimaryButton";

const links = [
  { to: "/", label: "Inicio" },
  { to: "/catalogo", label: "Catálogo" },
  { to: "/calculadora", label: "Calculadora" },
  { to: "/como-elegir", label: "Guía de elección" },
  { to: "/que-son-los-peptidos", label: "Educación" },
  { to: "/contacto", label: "Contacto" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled || open
          ? "bg-background/75 backdrop-blur-2xl border-b border-border/60 shadow-[0_1px_40px_-10px_hsl(222_60%_2%_/_0.8)]"
          : "bg-transparent"
      )}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <span className="relative w-9 h-9 rounded-xl gradient-primary grid place-items-center text-primary-foreground shadow-[0_0_20px_-4px_hsl(192_100%_50%_/_0.5)] group-hover:shadow-[0_0_30px_-4px_hsl(192_100%_50%_/_0.7)] transition-shadow duration-300">
            <FlaskConical size={17} strokeWidth={2.5} />
          </span>
          <span className="font-display font-bold text-[1.05rem] tracking-tight">
            PeptideLab <span className="text-gradient">AR</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                cn(
                  "relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"
                )
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full gradient-primary-h" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <PrimaryButton
            as="a"
            href="https://wa.me/5492215227060?text=Hola%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20p%C3%A9ptidos"
            target="_blank"
            rel="noreferrer"
            className="text-sm px-5 py-2.5"
          >
            Más información
          </PrimaryButton>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-colors"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background/90 backdrop-blur-2xl animate-fade-in">
          <div className="container py-4 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "px-4 py-3 rounded-lg text-[0.9rem] font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="pt-3 pb-1">
              <PrimaryButton
                as="a"
                href="https://wa.me/5492215227060?text=Hola%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20p%C3%A9ptidos"
                target="_blank"
                rel="noreferrer"
                className="w-full justify-center"
              >
                Más información
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
