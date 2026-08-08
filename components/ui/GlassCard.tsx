import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  /** Visual treatment. */
  variant?: "soft" | "strong" | "gold";
  hoverable?: boolean;
};

/**
 * Reusable glassmorphism panel used across the design system.
 */
export default function GlassCard({
  children,
  className,
  variant = "soft",
  hoverable = false,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl",
        variant === "soft" && "glass",
        variant === "strong" && "glass-strong",
        variant === "gold" && "glass-gold",
        hoverable &&
          "transition-all duration-500 hover:border-gold/40 hover:shadow-[0_24px_80px_rgba(201,168,106,0.15)] hover:-translate-y-1",
        className
      )}
    >
      {children}
    </div>
  );
}