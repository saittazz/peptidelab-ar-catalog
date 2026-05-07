import type { CSSProperties, ReactNode } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export const ScrollReveal = ({ children, delay = 0, className }: ScrollRevealProps) => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  const innerStyle: CSSProperties = isVisible
    ? {
        animation: "fade-in-up 700ms cubic-bezier(0.22, 1, 0.36, 1) both",
        animationDelay: `${delay}ms`,
      }
    : {
        opacity: 0,
        transform: "translateY(24px)",
      };

  return (
    <div ref={ref} style={{ display: "contents" }}>
      <div className={className} style={innerStyle}>
        {children}
      </div>
    </div>
  );
};

export default ScrollReveal;
