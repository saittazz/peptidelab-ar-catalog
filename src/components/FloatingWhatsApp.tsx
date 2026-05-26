import { MessageCircle } from "lucide-react";

export const FloatingWhatsApp = () => {
  return (
    <a
      href="https://wa.me/5492215227060?text=Hola%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20p%C3%A9ptidos"
      target="_blank"
      rel="noreferrer"
      className="fixed z-40 bottom-5 right-5 md:bottom-6 md:right-6 inline-flex items-center gap-2.5 bg-whatsapp hover:brightness-110 text-white font-medium px-5 py-3.5 rounded-full shadow-[0_8px_30px_-4px_hsl(142_70%_49%_/_0.5)] transition-all hover:scale-105"
      aria-label="WhatsApp"
    >
      <MessageCircle size={20} strokeWidth={2.4} />
      <span className="hidden sm:inline text-sm">Mas informacion</span>
    </a>
  );
};
