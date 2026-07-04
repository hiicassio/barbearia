import { CalendarCheck, MapPin, Clock, Star } from "lucide-react";
import { motion, type Variants } from "motion/react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SmartImage } from "@/components/ui/SmartImage";
import { BRAND, STATS } from "@/data/content";
import { IMAGES } from "@/data/images";
import { useBooking } from "@/context/BookingContext";
import { scrollToSection } from "@/lib/utils";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  const { startBooking } = useBooking();

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Imagem de fundo + overlays */}
      <SmartImage
        source={IMAGES.hero}
        loading="eager"
        className="absolute inset-0 h-full w-full"
        imgClassName="scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-950/80 to-ink-900/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-ink-900/70" />

      <Container className="relative z-10 pt-28 pb-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-2xl"
        >
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 font-condensed text-sm tracking-[0.25em] text-gold-300 uppercase"
          >
            <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
            Barbearia premium desde {BRAND.founded}
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl"
          >
            {BRAND.hero.split(" e ").map((part, i) =>
              i === 0 ? (
                <span key={i}>
                  {part} <br className="hidden sm:block" />e{" "}
                </span>
              ) : (
                <span key={i} className="text-gradient-gold">
                  {part}
                </span>
              )
            )}
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg text-slate-300">
            Corte, barba e cuidado com a assinatura dos melhores profissionais. Encontre a
            unidade mais perto de você e agende em segundos.
          </motion.p>

          <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-gold-400" />
              {BRAND.hours}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold-400" />
              6 unidades na cidade
            </span>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" onClick={() => startBooking()}>
              <CalendarCheck className="h-5 w-5" />
              Agendar Horário
            </Button>
            <Button size="lg" variant="outline" onClick={() => scrollToSection("unidades")}>
              <MapPin className="h-5 w-5" />
              Ver unidades próximas
            </Button>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-14 grid max-w-lg grid-cols-2 gap-6 border-t border-ink-700/70 pt-8 sm:grid-cols-4"
          >
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs text-slate-400">{stat.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </Container>
    </section>
  );
}
