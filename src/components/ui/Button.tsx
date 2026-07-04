import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-gold-500 text-ink-950 shadow-[var(--shadow-gold)] hover:bg-gold-400 hover:-translate-y-0.5 active:translate-y-0",
  outline:
    "border border-ink-600 text-slate-100 hover:border-gold-500 hover:text-gold-300 hover:-translate-y-0.5",
  ghost: "text-slate-300 hover:text-gold-300 hover:bg-ink-800",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps>;

interface ButtonAsLink extends BaseProps {
  href: string;
  target?: string;
  rel?: string;
}

function isLink(props: ButtonAsButton | ButtonAsLink): props is ButtonAsLink {
  return "href" in props && typeof props.href === "string";
}

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const classes = cn(
    base,
    variants[props.variant ?? "primary"],
    sizes[props.size ?? "md"],
    props.className
  );

  if (isLink(props)) {
    const { href, target, rel, children } = props;
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {children}
      </a>
    );
  }

  const { variant, size, className, children, ...rest } = props;
  void variant;
  void size;
  void className;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
