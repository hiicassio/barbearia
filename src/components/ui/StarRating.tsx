import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  size?: number;
  showValue?: boolean;
  className?: string;
}

export function StarRating({ rating, size = 14, showValue = false, className }: StarRatingProps) {
  const full = Math.round(rating);
  return (
    <span className={cn("inline-flex items-center gap-1", className)}>
      <span className="inline-flex" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            style={{ width: size, height: size }}
            className={i < full ? "fill-gold-400 text-gold-400" : "text-ink-600"}
          />
        ))}
      </span>
      {showValue && <span className="text-sm font-semibold text-slate-200">{rating.toFixed(1)}</span>}
      <span className="sr-only">{rating.toFixed(1)} de 5 estrelas</span>
    </span>
  );
}
