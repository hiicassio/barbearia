import { Clock, ShieldCheck, Sparkles, ThumbsUp } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";
import { BRAND } from "@/data/content";
import { IMAGES } from "@/data/images";

const HIGHLIGHTS = [
  { icon: ShieldCheck, title: "Profissionais certificados", text: "Equipe treinada e especializada em cada tipo de corte." },
  { icon: Sparkles, title: "Ambiente premium", text: "Conforto, higiene e uma experiência do início ao fim." },
  { icon: ThumbsUp, title: "Satisfação garantida", text: "Milhares de clientes fiéis e nota média 4.9." },
];

const imageShadow = "shadow-[0_28px_55px_-22px_rgba(15,23,42,0.4)]";

export function About() {
  return (
    <section id="sobre" className="relative scroll-mt-24 bg-[#f5f3ef] py-24 lg:py-32">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Composição de imagens sobrepostas */}
          <div className="relative">
            <div className="relative mx-auto aspect-[4/5] max-w-md lg:mx-0">
              <motion.div
                initial={{ opacity: 0, x: -30, rotate: -4 }}
                whileInView={{ opacity: 1, x: 0, rotate: -3 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 top-0 h-[62%] w-[58%]"
              >
                <SmartImage
                  source={IMAGES.aboutMain}
                  className={`h-full w-full rounded-2xl ring-4 ring-white ${imageShadow}`}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -30, rotate: 5 }}
                whileInView={{ opacity: 1, y: 0, rotate: 3 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-0 top-[8%] h-[52%] w-[50%]"
              >
                <SmartImage
                  source={IMAGES.aboutSecondary}
                  className={`h-full w-full rounded-2xl ring-4 ring-white ${imageShadow}`}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-0 left-[18%] h-[52%] w-[62%]"
              >
                <SmartImage
                  source={IMAGES.aboutTertiary}
                  className={`h-full w-full rounded-2xl ring-4 ring-gold-500 ${imageShadow}`}
                />
              </motion.div>
            </div>
          </div>

          {/* Texto */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 font-condensed text-sm tracking-[0.35em] text-gold-600 uppercase">
                <span className="h-px w-8 bg-gold-600/60" />
                Sobre a {BRAND.name}
              </span>
              <h2 className="mt-4 text-3xl font-bold text-ink-900 sm:text-4xl">
                Mais do que um corte, uma experiência de cuidado
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-5 text-slate-600">
                Desde {BRAND.founded} elevamos o padrão da barbearia masculina. Unimos técnica,
                produtos de alta qualidade e um atendimento pensado em cada detalhe para que
                você saia daqui com o visual e a confiança renovados.
              </p>
              <p className="mt-4 text-slate-600">
                São {new Date().getFullYear() - BRAND.founded}+ anos aperfeiçoando cortes
                clássicos e modernos, barbas desenhadas na navalha e tratamentos que fazem a
                diferença. Tudo com agendamento simples e sem filas.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-black/10 bg-white px-5 py-4 shadow-sm">
                <Clock className="h-6 w-6 text-gold-600" />
                <div>
                  <p className="text-xs tracking-wide text-slate-500 uppercase">Horário de funcionamento</p>
                  <p className="font-display text-lg font-semibold text-ink-900">{BRAND.hours}</p>
                </div>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {HIGHLIGHTS.map((h, i) => (
                <Reveal
                  key={h.title}
                  delay={0.1 * i}
                  className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <h.icon className="h-6 w-6 text-gold-600" />
                  <h3 className="mt-3 text-sm font-semibold text-ink-900">{h.title}</h3>
                  <p className="mt-1 text-xs text-slate-500">{h.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
