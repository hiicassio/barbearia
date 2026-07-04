import { useState } from "react";
import { Scissors } from "lucide-react";
import { cn } from "@/lib/utils";
import { BRAND } from "@/data/content";

interface LogoProps {
  className?: string;
  onClick?: () => void;
}

/**
 * Marca do topo. Tenta usar /images/logo.png (solte a sua logo lá) e, se não
 * existir, exibe a versão em texto com fonte script + ícone.
 */
export function Logo({ className, onClick }: LogoProps) {
  const [useImage, setUseImage] = useState(true);

  return (
    <a
      href="#top"
      onClick={onClick}
      aria-label={`${BRAND.name} — início`}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      {useImage ? (
        <img
          src="/images/logo.png"
          alt={BRAND.name}
          className="h-9 w-auto"
          onError={() => setUseImage(false)}
        />
      ) : (
        <>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gold-500/15 text-gold-400 ring-1 ring-gold-500/30 transition-colors group-hover:bg-gold-500/25">
            <Scissors className="h-[1.05rem] w-[1.05rem] -rotate-45" />
          </span>
          <span className="font-condensed text-2xl leading-none tracking-[0.16em] text-white uppercase">
            {BRAND.name}
          </span>
        </>
      )}
    </a>
  );
}
