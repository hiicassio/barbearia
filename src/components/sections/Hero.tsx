import { CalendarCheck, Clock } from "lucide-react";
import { motion, type Variants } from "motion/react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SmartImage } from "@/components/ui/SmartImage";
import { BRAND } from "@/data/content";
import { IMAGES } from "@/data/images";
import { useBooking } from "@/context/BookingContext";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  const { startBooking } = useBooking();

  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Fundo fiel ao protótipo */}
      <SmartImage
        source={IMAGES.hero}
        loading="eager"
        className="absolute inset-0 h-full w-full"
        imgClassName="object-cover object-center"
      />
      <div className="absolute inset-0 bg-ink-950/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-950/20 to-ink-950/45" />

      <Container className="relative z-10 pt-24 pb-16">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-3xl text-center"
        >
          <motion.h1
            variants={item}
            className="text-2xl font-bold leading-snug text-white drop-shadow-lg sm:text-3xl md:text-4xl"
          >
            {BRAND.hero}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 inline-flex items-center justify-center gap-2 text-sm text-slate-200 sm:text-base"
          >
            <Clock className="h-4 w-4 text-gold-400" />
            Horário de funcionamento {BRAND.hours.replace("Seg a Sáb • ", "")}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex justify-center">
            <Button size="lg" onClick={() => startBooking()}>
              <CalendarCheck className="h-5 w-5" />
              Agendar Horário
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
