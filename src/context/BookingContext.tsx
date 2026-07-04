import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { scrollToSection } from "@/lib/utils";

interface StartBookingOptions {
  shopId?: string;
  serviceId?: string;
}

/** "Intenção" de agendamento — cada clique com pré-seleção incrementa o id. */
export interface BookingIntent {
  id: number;
  shopId: string | null;
  serviceId: string | null;
}

interface BookingContextValue {
  intent: BookingIntent;
  /** Abre o fluxo de agendamento, opcionalmente já com unidade/serviço. */
  startBooking: (options?: StartBookingOptions) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [intent, setIntent] = useState<BookingIntent>({ id: 0, shopId: null, serviceId: null });

  const startBooking = useCallback((options?: StartBookingOptions) => {
    // Só cria uma nova intenção (que reinicia/pré-seleciona o wizard) quando
    // há unidade ou serviço; o botão genérico apenas rola até a seção.
    if (options?.shopId || options?.serviceId) {
      setIntent((prev) => ({
        id: prev.id + 1,
        shopId: options.shopId ?? null,
        serviceId: options.serviceId ?? null,
      }));
    }
    scrollToSection("agendar");
  }, []);

  const value = useMemo<BookingContextValue>(
    () => ({ intent, startBooking }),
    [intent, startBooking]
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking deve ser usado dentro de <BookingProvider>");
  return ctx;
}
