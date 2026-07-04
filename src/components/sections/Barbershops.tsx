import { useMemo, useState } from "react";
import { Search, MapPin, Navigation, Star, CalendarCheck } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { StarRating } from "@/components/ui/StarRating";
import { BARBERSHOPS, BARBERS } from "@/data/content";
import { useBooking } from "@/context/BookingContext";
import { cn, formatDistance } from "@/lib/utils";

type SortKey = "distance" | "rating";

const barberById = new Map(BARBERS.map((b) => [b.id, b]));

export function Barbershops() {
  const [query, setQuery] = useState("");
  const [openOnly, setOpenOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("distance");
  const { startBooking } = useBooking();

  const shops = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BARBERSHOPS.filter((s) => {
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.neighborhood.toLowerCase().includes(q) ||
        s.address.toLowerCase().includes(q);
      const matchesOpen = !openOnly || s.openNow;
      return matchesQuery && matchesOpen;
    }).sort((a, b) =>
      sort === "distance" ? a.distanceKm - b.distanceKm : b.rating - a.rating
    );
  }, [query, openOnly, sort]);

  return (
    <section id="unidades" className="relative scroll-mt-24 py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Unidades próximas"
          title="Encontre a barbearia mais perto de você"
          description="Compare avaliações, distância e horários. Escolha a unidade e agende na hora."
        />

        {/* Controles */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por bairro, endereço ou unidade..."
              className="w-full rounded-full border border-ink-600 bg-ink-850 py-3 pl-12 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-gold-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setOpenOnly((o) => !o)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors",
                openOnly
                  ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-300"
                  : "border-ink-600 text-slate-300 hover:text-white"
              )}
            >
              <span className={cn("h-2 w-2 rounded-full", openOnly ? "bg-emerald-400" : "bg-slate-500")} />
              Abertas agora
            </button>

            <div className="inline-flex rounded-full border border-ink-600 p-1">
              {(["distance", "rating"] as SortKey[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setSort(key)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                    sort === key ? "bg-gold-500 text-ink-950" : "text-slate-300 hover:text-white"
                  )}
                >
                  {key === "distance" ? "Mais perto" : "Melhor nota"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Lista de unidades */}
        {shops.length === 0 ? (
          <p className="mt-16 text-center text-slate-400">
            Nenhuma unidade encontrada para “{query}”.
          </p>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {shops.map((shop, i) => (
              <motion.article
                key={shop.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-ink-700 bg-ink-850/70 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40"
              >
                <div className="relative h-44">
                  <SmartImage source={shop.image} className="h-full w-full" imgClassName="transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 to-transparent" />
                  <span
                    className={cn(
                      "absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-md",
                      shop.openNow
                        ? "bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40"
                        : "bg-ink-900/70 text-slate-300 ring-1 ring-ink-600"
                    )}
                  >
                    <span className={cn("h-1.5 w-1.5 rounded-full", shop.openNow ? "bg-emerald-400" : "bg-slate-500")} />
                    {shop.openNow ? "Aberta agora" : "Fechada"}
                  </span>
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-ink-900/70 px-2.5 py-1 text-xs font-semibold text-gold-300 backdrop-blur-md">
                    <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
                    {shop.rating.toFixed(1)}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold text-white">{shop.name}</h3>
                    <span className="shrink-0 rounded-full bg-ink-800 px-2.5 py-1 text-xs font-semibold text-gold-300">
                      {formatDistance(shop.distanceKm)}
                    </span>
                  </div>

                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-slate-400">
                    <MapPin className="h-4 w-4 text-slate-500" />
                    {shop.address} — {shop.neighborhood}
                  </p>

                  <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                    <StarRating rating={shop.rating} size={13} />
                    <span>({shop.reviews} avaliações)</span>
                    <span>•</span>
                    <span>{shop.hours}</span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {shop.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-ink-800 px-2.5 py-1 text-xs text-slate-300">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {shop.barberIds.map((id) => {
                        const b = barberById.get(id);
                        return b ? <Avatar key={id} initials={b.initials} accent={b.accent} size={30} /> : null;
                      })}
                    </div>
                    <span className="text-xs text-slate-400">
                      {shop.barberIds.length} profissionais
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-ink-700 pt-4">
                    <Button size="sm" className="flex-1" onClick={() => startBooking({ shopId: shop.id })}>
                      <CalendarCheck className="h-4 w-4" />
                      Agendar aqui
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${shop.address} ${shop.neighborhood}`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Navigation className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
