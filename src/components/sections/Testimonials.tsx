import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Avatar } from "@/components/ui/Avatar";
import { StarRating } from "@/components/ui/StarRating";
import { TESTIMONIALS } from "@/data/content";

export function Testimonials() {
  return (
    <section className="relative scroll-mt-24 bg-ink-950/40 py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Depoimentos"
          title="O que nossos clientes dizem"
          description="Milhares de atendimentos e uma comunidade que sempre volta."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              key={t.id}
              delay={i * 0.1}
              className="relative flex flex-col rounded-2xl border border-ink-700 bg-ink-850/70 p-7"
            >
              <Quote className="h-8 w-8 text-gold-500/40" />
              <p className="mt-4 flex-1 text-slate-300">“{t.text}”</p>
              <div className="mt-6 flex items-center gap-3 border-t border-ink-700 pt-5">
                <Avatar initials={t.initials} accent={t.accent} />
                <div className="flex-1">
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
                <StarRating rating={t.rating} size={13} />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
