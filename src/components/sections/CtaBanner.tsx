import { CalendarCheck, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";
import { BRAND } from "@/data/content";
import { IMAGES } from "@/data/images";
import { useBooking } from "@/context/BookingContext";

export function CtaBanner() {
  const { startBooking } = useBooking();

  return (
    <section className="relative overflow-hidden">
      <SmartImage source={IMAGES.cta} className="absolute inset-0 h-full w-full" imgClassName="grayscale" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-900/85 to-ink-900/55" />

      <Container className="relative z-10 py-20 lg:py-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-condensed text-sm tracking-[0.35em] text-gold-400 uppercase">
            {BRAND.name} — {BRAND.tagline}
          </p>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Pronto para renovar o visual e a confiança?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-300">
            Agende em segundos, escolha seu barbeiro e chegue na hora certa. Sem filas, sem
            complicação.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button size="lg" onClick={() => startBooking()}>
              <CalendarCheck className="h-5 w-5" />
              Agendar Horário
            </Button>
            <Button size="lg" variant="outline" href={`tel:${BRAND.phone.replace(/\D/g, "")}`}>
              <Phone className="h-5 w-5" />
              {BRAND.phone}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
