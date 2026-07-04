import { useMemo, useState } from "react";
import { Clock, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/data/content";
import type { ServiceCategory } from "@/types";
import { useBooking } from "@/context/BookingContext";
import { cn, formatBRL, formatDuration } from "@/lib/utils";

const FILTERS: { id: ServiceCategory | "todos"; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "corte", label: "Cortes" },
  { id: "barba", label: "Barba" },
  { id: "combo", label: "Combos" },
  { id: "tratamento", label: "Tratamentos" },
];

export function Services() {
  const [filter, setFilter] = useState<ServiceCategory | "todos">("todos");
  const { startBooking } = useBooking();

  const services = useMemo(
    () => (filter === "todos" ? SERVICES : SERVICES.filter((s) => s.category === filter)),
    [filter]
  );

  return (
    <section id="servicos" className="relative scroll-mt-24 bg-ink-950/40 py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Nossos serviços"
          title="Escolha o serviço perfeito para o seu estilo"
          description="Preços transparentes e duração estimada para você planejar sua visita."
        />

        {/* Filtros */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                filter === f.id
                  ? "border-gold-500 bg-gold-500 text-ink-950"
                  : "border-ink-600 text-slate-300 hover:border-gold-500/60 hover:text-white"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.article
              key={service.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
              className="group relative flex flex-col rounded-2xl border border-ink-700 bg-ink-850/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:bg-ink-800"
            >
              {service.popular && (
                <span className="absolute right-5 top-5 rounded-full bg-gold-500/15 px-2.5 py-1 font-condensed text-xs tracking-widest text-gold-300 uppercase">
                  Popular
                </span>
              )}

              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold-500/10 text-gold-400 ring-1 ring-gold-500/20 transition-colors group-hover:bg-gold-500/20">
                <service.icon className="h-6 w-6" />
              </span>

              <h3 className="mt-5 text-lg font-semibold text-white">{service.name}</h3>
              <p className="mt-2 flex-1 text-sm text-slate-400">{service.description}</p>

              <div className="mt-5 flex items-center justify-between border-t border-ink-700 pt-4">
                <div>
                  <p className="font-display text-xl font-bold text-white">
                    {formatBRL(service.price)}
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-400">
                    <Clock className="h-3.5 w-3.5" />
                    {formatDuration(service.durationMin)}
                  </p>
                </div>
                <button
                  onClick={() => startBooking({ serviceId: service.id })}
                  className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold text-gold-300 transition-colors hover:bg-gold-500/10"
                >
                  Agendar
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
