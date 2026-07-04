import { MapPin, Phone, Mail, Clock, AtSign, MessageCircle, Navigation } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { BRAND } from "@/data/content";
import { useBooking } from "@/context/BookingContext";

const CONTACTS = [
  { icon: MapPin, label: "Endereço", value: BRAND.address },
  { icon: Phone, label: "Telefone", value: BRAND.phone, href: `tel:${BRAND.phone.replace(/\D/g, "")}` },
  { icon: Mail, label: "E-mail", value: BRAND.email, href: `mailto:${BRAND.email}` },
  { icon: Clock, label: "Funcionamento", value: BRAND.hours },
];

export function Contact() {
  const { startBooking } = useBooking();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BRAND.address)}`;

  return (
    <section id="contato" className="relative scroll-mt-24 py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Contato"
          title="Fale com a gente ou visite uma unidade"
          description="Estamos prontos para te atender. Tire dúvidas ou já garanta seu horário."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Infos */}
          <Reveal className="flex flex-col gap-4">
            <ul className="grid gap-3 sm:grid-cols-2">
              {CONTACTS.map((c) => (
                <li
                  key={c.label}
                  className="rounded-2xl border border-ink-700 bg-ink-850/60 p-5"
                >
                  <c.icon className="h-6 w-6 text-gold-400" />
                  <p className="mt-3 text-xs tracking-wide text-slate-500 uppercase">{c.label}</p>
                  {c.href ? (
                    <a href={c.href} className="mt-1 block font-medium text-white hover:text-gold-300">
                      {c.value}
                    </a>
                  ) : (
                    <p className="mt-1 font-medium text-white">{c.value}</p>
                  )}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <Button
                href={`https://wa.me/${BRAND.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                variant="outline"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </Button>
              <Button
                href={`https://instagram.com/${BRAND.instagram.replace("@", "")}`}
                target="_blank"
                rel="noreferrer"
                variant="outline"
              >
                <AtSign className="h-4 w-4" />
                {BRAND.instagram}
              </Button>
              <Button onClick={() => startBooking()}>Agendar Horário</Button>
            </div>
          </Reveal>

          {/* "Mapa" */}
          <Reveal delay={0.1}>
            <div className="relative flex h-full min-h-72 flex-col justify-end overflow-hidden rounded-3xl border border-ink-700 bg-ink-850">
              <div className="bg-grid absolute inset-0 opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-900/40 to-transparent" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="relative grid h-12 w-12 place-items-center rounded-full bg-gold-500 text-ink-950 shadow-[var(--shadow-gold)]">
                  <MapPin className="h-6 w-6" />
                  <span className="absolute -z-10 h-full w-full animate-ping rounded-full bg-gold-500/50" />
                </span>
              </span>
              <div className="relative m-5 rounded-2xl border border-ink-700 bg-ink-900/80 p-5 backdrop-blur-sm">
                <p className="font-semibold text-white">{BRAND.name} — Unidade Centro</p>
                <p className="mt-1 text-sm text-slate-400">{BRAND.address}</p>
                <Button
                  size="sm"
                  variant="outline"
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4"
                >
                  <Navigation className="h-4 w-4" />
                  Abrir no Google Maps
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
