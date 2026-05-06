export const DotGridHero = () => {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid opacity-50" />

      {/* Top-center primary orb */}
      <div className="absolute -top-[40%] left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] rounded-full bg-primary/[0.07] blur-[130px] animate-orb-drift" />

      {/* Bottom-right accent orb */}
      <div className="absolute -bottom-[30%] right-[5%] w-[700px] h-[700px] rounded-full bg-accent/[0.07] blur-[110px]" style={{ animationDelay: "3s" }} />

      {/* Left mid accent */}
      <div className="absolute top-[25%] -left-[15%] w-[500px] h-[500px] rounded-full bg-primary/[0.05] blur-[90px]" />

      {/* Top-right small warm glow */}
      <div className="absolute -top-[10%] right-[15%] w-[350px] h-[350px] rounded-full bg-accent/[0.06] blur-[80px] animate-glow-breathe" />

      {/* Radial vignette - edges fade to background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_0%,transparent_30%,hsl(var(--background))_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,transparent_0%,hsl(var(--background))_75%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,transparent_40%,hsl(var(--background))_100%)] opacity-60" />
    </div>
  );
};
