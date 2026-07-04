import { AtSign, MessageCircle, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { BRAND, NAV_LINKS } from "@/data/content";
import { scrollToSection } from "@/lib/utils";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-700 bg-ink-950">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-slate-400">
              {BRAND.tagline}. Estilo, cuidado e confiança em cada atendimento, com agendamento
              online e {6} unidades pela cidade.
            </p>
            <div className="mt-5 flex gap-3">
              <SocialLink href={`https://instagram.com/${BRAND.instagram.replace("@", "")}`} label="Instagram">
                <AtSign className="h-5 w-5" />
              </SocialLink>
              <SocialLink href={`https://wa.me/${BRAND.whatsapp}`} label="WhatsApp">
                <MessageCircle className="h-5 w-5" />
              </SocialLink>
              <SocialLink href={`mailto:${BRAND.email}`} label="E-mail">
                <Mail className="h-5 w-5" />
              </SocialLink>
            </div>
          </div>

          <div>
            <h4 className="font-condensed text-sm tracking-[0.25em] text-slate-300 uppercase">Navegação</h4>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-slate-400 transition-colors hover:text-gold-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-condensed text-sm tracking-[0.25em] text-slate-300 uppercase">Atendimento</h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>{BRAND.hours}</li>
              <li>{BRAND.phone}</li>
              <li>{BRAND.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} {BRAND.name}. Todos os direitos reservados.
          </p>
          <p>
            Projeto de portfólio • feito com React, TypeScript, Tailwind CSS e Motion.
          </p>
        </div>
      </Container>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full border border-ink-600 text-slate-300 transition-colors hover:border-gold-500 hover:text-gold-300"
    >
      {children}
    </a>
  );
}
