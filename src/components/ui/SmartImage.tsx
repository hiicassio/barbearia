import { useState } from "react";
import { Scissors } from "lucide-react";
import type { ImageSource } from "@/types";
import { cn } from "@/lib/utils";

interface SmartImageProps {
  source: ImageSource;
  /** Classe do wrapper (defina aqui aspect-ratio / tamanho). */
  className?: string;
  imgClassName?: string;
  loading?: "lazy" | "eager";
}

/**
 * Imagem resiliente: tenta a foto local (suas imagens), depois a remota
 * (Unsplash) e, por fim, exibe um placeholder da marca — nunca fica quebrada.
 */
export function SmartImage({ source, className, imgClassName, loading = "lazy" }: SmartImageProps) {
  const candidates = [source.local, source.remote].filter(Boolean) as string[];
  const [index, setIndex] = useState(0);
  const exhausted = index >= candidates.length;

  return (
    <div className={cn("overflow-hidden bg-ink-800", className)}>
      {!exhausted ? (
        <img
          key={candidates[index]}
          src={candidates[index]}
          alt={source.alt}
          loading={loading}
          decoding="async"
          onError={() => setIndex((i) => i + 1)}
          className={cn("h-full w-full object-cover", imgClassName)}
        />
      ) : (
        <div
          role="img"
          aria-label={source.alt}
          className="bg-grid flex h-full w-full items-center justify-center bg-gradient-to-br from-ink-700 via-ink-800 to-ink-950"
        >
          <div className="flex flex-col items-center gap-2 text-ink-500">
            <Scissors className="h-8 w-8 text-gold-600/60" />
            <span className="font-condensed text-xs tracking-[0.3em] text-slate-500 uppercase">
              Barber
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
