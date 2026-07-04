import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 font-condensed text-sm tracking-[0.35em] text-gold-400 uppercase">
          <span className="h-px w-8 bg-gold-500/60" />
          {eyebrow}
        </span>
      )}
      <h2 className="max-w-3xl text-3xl font-bold text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className={cn("max-w-2xl text-base text-slate-400", align === "center" && "mx-auto")}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
