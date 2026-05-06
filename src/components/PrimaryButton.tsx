import { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export function PrimaryButton<T extends ElementType = "button">({
  as,
  children,
  variant = "primary",
  className,
  ...rest
}: Props<T>) {
  const Comp = (as || "button") as ElementType;
  return (
    <Comp
      className={cn(
        "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-[0.97]",
        variant === "primary" && [
          "gradient-primary text-primary-foreground",
          "shadow-[0_4px_24px_-6px_hsl(192_100%_50%_/_0.55)]",
          "hover:brightness-110 hover:shadow-[0_6px_32px_-6px_hsl(192_100%_50%_/_0.7)]",
          "hover:-translate-y-px",
        ],
        variant === "outline" && [
          "border border-border text-muted-foreground",
          "hover:border-primary/60 hover:text-foreground hover:bg-primary/[0.04]",
        ],
        variant === "ghost" && [
          "text-muted-foreground hover:text-foreground hover:bg-white/[0.06]",
        ],
        className
      )}
      {...rest}
    >
      {children}
    </Comp>
  );
}
