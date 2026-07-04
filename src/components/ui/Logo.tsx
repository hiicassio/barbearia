import { useState } from "react";
import { Scissors } from "lucide-react";
import { cn } from "@/lib/utils";
import { BRAND } from "@/data/content";

interface LogoProps {
  className?: string;
  onClick?: () => void;
  /** `sm` = header compacto; `md` = footer e demais usos */
  size?: "sm" | "md";
}

const imageSizes = {
  sm: "max-h-[44px] w-auto max-w-[5.75rem] object-contain object-left",
  md: "max-h-[56px] w-auto max-w-[7.25rem] object-contain object-left",
};

/**
 * Marca do site. Usa `/images/logo.png` quando disponível; caso contrário,
 * exibe um fallback minimalista (ícone + texto pequeno).
 */
export function Logo({ className, onClick, size = "md" }: LogoProps) {
  const [useImage, setUseImage] = useState(true);

  return (
    <a
      href="#top"
      onClick={onClick}
      aria-label={`${BRAND.name} — início`}
      className={cn("group inline-flex shrink-0 items-center", className)}
    >
      {useImage ? (
        <img
          src="/images/logo.png"
          alt={BRAND.name}
          className={imageSizes[size]}
          onError={() => setUseImage(false)}
        />
      ) : (
        <span className="inline-flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-gold-500/15 text-gold-400 ring-1 ring-gold-500/30">
            <Scissors className="h-3.5 w-3.5 -rotate-45" />
          </span>
          <span className="font-condensed text-sm leading-none tracking-[0.08em] text-white uppercase">
            {BRAND.name}
          </span>
        </span>
      )}
    </a>
  );
}
