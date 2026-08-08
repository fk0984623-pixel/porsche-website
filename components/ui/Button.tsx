"use client";

import type {
  ButtonHTMLAttributes,
  AnchorHTMLAttributes,
  ReactNode,
} from "react";
import Magnetic from "@/components/ui/Magnetic";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";
type Size = "md" | "lg";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  /** When provided, renders an <a>; otherwise a <button>. */
  href?: string;
  magnetic?: boolean;
};

type ButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps>;

const baseClasses =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-sans font-semibold tracking-[0.18em] uppercase transition-all duration-500 will-change-transform";

const variants: Record<Variant, string> = {
  primary:
    "text-void bg-[linear-gradient(110deg,#8a6a2f,#c9a86a_35%,#e9d5a3_50%,#c9a86a_65%,#8a6a2f)] bg-[length:200%_auto] hover:bg-[position:right_center] shadow-[0_12px_40px_rgba(201,168,106,0.28)] hover:shadow-[0_16px_60px_rgba(201,168,106,0.45)]",
  outline:
    "border border-gold/40 text-champagne bg-white/[0.03] backdrop-blur-md hover:border-gold hover:bg-gold/10 hover:shadow-[0_0_45px_rgba(201,168,106,0.35)]",
  ghost: "text-champagne/80 hover:text-champagne bg-transparent",
};

const sizes: Record<Size, string> = {
  md: "px-7 py-3 text-[0.7rem]",
  lg: "px-10 py-4 text-[0.75rem]",
};

function ButtonInner(props: ButtonProps) {
  const {
    children,
    className,
    variant = "primary",
    size = "md",
    href,
    magnetic,
    ...rest
  } = props;
  const classes = cn(baseClasses, variants[variant], sizes[size], className);

  const label = (
    <span className="relative z-10 inline-flex items-center gap-3">
      {children}
    </span>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {label}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {label}
    </button>
  );
}

/**
 * Luxury call-to-action button. Wraps itself in a Magnetic field by default.
 */
export default function Button(props: ButtonProps) {
  const magnetic = props.magnetic ?? true;
  const inner = <ButtonInner {...props} />;
  if (!magnetic) return inner;
  return (
    <Magnetic strength={props.variant === "ghost" ? 0.2 : 0.4}>{inner}</Magnetic>
  );
}
