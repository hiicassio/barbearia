import { useState } from "react";
import { Menu, X, CalendarCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { NAV_LINKS } from "@/data/content";
import { useScrolled } from "@/hooks/useScrolled";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { useBooking } from "@/context/BookingContext";
import { cn, scrollToSection } from "@/lib/utils";

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export function Header() {
  const scrolled = useScrolled(24);
  const active = useActiveSection(SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);
  const { startBooking } = useBooking();
  useLockBodyScroll(menuOpen);

  const handleNav = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-ink-700/80 bg-ink-900/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <Container>
        <div className="flex h-14 items-center justify-between py-2">
          <Logo size="sm" onClick={() => setMenuOpen(false)} />

          {/* Navegação desktop */}
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={cn(
                  "relative rounded-full px-3 py-1.5 text-[0.8125rem] font-medium transition-colors",
                  active === link.id
                    ? "text-gold-300"
                    : "text-slate-300 hover:text-white"
                )}
              >
                {link.label}
                {active === link.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-400"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              className="hidden px-4 py-2 text-xs sm:inline-flex"
              onClick={() => startBooking()}
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              Agendar
            </Button>

            <button
              type="button"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className="grid h-11 w-11 place-items-center rounded-full border border-ink-600 text-slate-200 lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Menu mobile */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ink-700 bg-ink-900/98 backdrop-blur-xl lg:hidden"
          >
            <Container>
              <nav className="flex flex-col gap-1 py-4">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleNav(link.id)}
                    className={cn(
                      "rounded-xl px-4 py-3 text-left text-base font-medium transition-colors",
                      active === link.id
                        ? "bg-ink-800 text-gold-300"
                        : "text-slate-300 hover:bg-ink-800 hover:text-white"
                    )}
                  >
                    {link.label}
                  </button>
                ))}
                <Button
                  className="mt-2 w-full"
                  onClick={() => {
                    setMenuOpen(false);
                    startBooking();
                  }}
                >
                  <CalendarCheck className="h-4 w-4" />
                  Agendar Horário
                </Button>
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
