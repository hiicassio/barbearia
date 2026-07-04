import { cn } from "@/lib/utils";

interface AvatarProps {
  initials: string;
  accent: string;
  size?: number;
  className?: string;
}

/** Avatar gerado via CSS (iniciais) — sem dependência de imagem externa. */
export function Avatar({ initials, accent, size = 44, className }: AvatarProps) {
  return (
    <span
      className={cn(
        "inline-grid shrink-0 place-items-center rounded-full font-display font-semibold text-ink-950 ring-2 ring-ink-900",
        className
      )}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(140deg, ${accent}, ${accent}bb)`,
      }}
      aria-hidden
    >
      {initials}
    </span>
  );
}
