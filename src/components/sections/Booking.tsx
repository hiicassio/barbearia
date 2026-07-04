import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import type { UseFormRegister, FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import {
  Store,
  Scissors,
  User,
  CalendarDays,
  ClipboardList,
  Check,
  ChevronLeft,
  ChevronRight,
  Star,
  Clock,
  MapPin,
  CheckCircle2,
  CalendarPlus,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { SmartImage } from "@/components/ui/SmartImage";
import { BARBERS, BARBERSHOPS, SERVICES } from "@/data/content";
import type { Booking as BookingType } from "@/types";
import { useBooking } from "@/context/BookingContext";
import { getDateOptions, getSlotAvailability, saveBooking, TIME_SLOTS } from "@/lib/booking";
import { cn, formatBRL, formatDateLabel, formatDuration } from "@/lib/utils";

const STEPS = [
  { id: "unidade", label: "Unidade", icon: Store },
  { id: "servico", label: "Serviço", icon: Scissors },
  { id: "profissional", label: "Profissional", icon: User },
  { id: "horario", label: "Data & Hora", icon: CalendarDays },
  { id: "dados", label: "Seus dados", icon: ClipboardList },
] as const;

const ANY_BARBER = "any";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome completo"),
  phone: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, "").length >= 10, "Telefone inválido (com DDD)"),
  notes: z.string().trim().max(280, "Máximo de 280 caracteres").optional(),
});
type ContactValues = z.infer<typeof contactSchema>;

const DATE_OPTIONS = getDateOptions(12);

export function Booking() {
  const { intent } = useBooking();

  const [step, setStep] = useState(0);
  const [shopId, setShopId] = useState<string | null>(null);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [barberSel, setBarberSel] = useState<string | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<BookingType | null>(null);
  const [appliedIntent, setAppliedIntent] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  // Aplica pré-seleções vindas dos botões "Agendar" (padrão de ajuste de
  // estado durante o render, sem effect — não gera renders em cascata).
  if (intent.id !== appliedIntent) {
    setAppliedIntent(intent.id);
    if (intent.shopId) setShopId(intent.shopId);
    if (intent.serviceId) setServiceId(intent.serviceId);
    setConfirmed(null);
    if (intent.shopId && intent.serviceId) setStep(2);
    else if (intent.shopId) setStep(1);
    else setStep(0);
  }

  const shop = useMemo(() => BARBERSHOPS.find((s) => s.id === shopId) ?? null, [shopId]);
  const service = useMemo(() => SERVICES.find((s) => s.id === serviceId) ?? null, [serviceId]);
  const barber = useMemo(
    () => (barberSel && barberSel !== ANY_BARBER ? BARBERS.find((b) => b.id === barberSel) ?? null : null),
    [barberSel]
  );
  const shopBarbers = useMemo(
    () => (shop ? BARBERS.filter((b) => shop.barberIds.includes(b.id)) : []),
    [shop]
  );

  const availability = useMemo(
    () =>
      shopId && date
        ? getSlotAvailability(shopId, date, barberSel === ANY_BARBER ? null : barberSel)
        : {},
    [shopId, date, barberSel]
  );

  const canAdvance = [
    Boolean(shopId),
    Boolean(serviceId),
    Boolean(barberSel),
    Boolean(date && time),
  ][step];

  const goNext = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = (values: ContactValues) => {
    if (!shopId || !serviceId || !date || !time) return;
    const booking = saveBooking({
      shopId,
      serviceId,
      barberId: barberSel === ANY_BARBER ? null : barberSel,
      date,
      time,
      name: values.name,
      phone: values.phone,
      notes: values.notes,
    });
    setConfirmed(booking);
  };

  const resetFlow = () => {
    setConfirmed(null);
    setStep(0);
    setShopId(null);
    setServiceId(null);
    setBarberSel(null);
    setDate(null);
    setTime(null);
  };

  return (
    <section id="agendar" className="relative scroll-mt-24 py-24 lg:py-32">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Agende online"
          title="Reserve seu horário em poucos passos"
          description="Escolha a unidade, o serviço, seu barbeiro e o melhor horário. Simples assim."
        />

        <div className="mx-auto mt-12 max-w-5xl">
          <AnimatePresence mode="wait">
            {confirmed ? (
              <Confirmation
                key="confirmation"
                booking={confirmed}
                onReset={resetFlow}
              />
            ) : (
              <motion.div
                key="wizard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="overflow-hidden rounded-3xl border border-ink-700 bg-ink-850/80 shadow-[var(--shadow-panel)]"
              >
                <Stepper current={step} onSelect={setStep} />

                <div className="grid gap-0 lg:grid-cols-[1fr_20rem]">
                  {/* Etapas */}
                  <div className="min-h-[22rem] p-6 sm:p-8">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.28 }}
                      >
                        {step === 0 && <StepShop shopId={shopId} onSelect={setShopId} />}
                        {step === 1 && <StepService serviceId={serviceId} onSelect={setServiceId} />}
                        {step === 2 && (
                          <StepBarber
                            barbers={shopBarbers}
                            selected={barberSel}
                            onSelect={setBarberSel}
                          />
                        )}
                        {step === 3 && (
                          <StepSchedule
                            date={date}
                            time={time}
                            onDate={(d) => {
                              setDate(d);
                              setTime(null);
                            }}
                            onTime={setTime}
                            availability={availability}
                          />
                        )}
                        {step === 4 && (
                          <StepContact register={register} errors={errors} />
                        )}
                      </motion.div>
                    </AnimatePresence>

                    {/* Navegação */}
                    <div className="mt-8 flex items-center justify-between gap-3 border-t border-ink-700 pt-6">
                      <Button
                        variant="ghost"
                        onClick={goBack}
                        disabled={step === 0}
                        className={cn(step === 0 && "invisible")}
                      >
                        <ChevronLeft className="h-4 w-4" />
                        Voltar
                      </Button>

                      {step < STEPS.length - 1 ? (
                        <Button onClick={goNext} disabled={!canAdvance}>
                          Continuar
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      ) : (
                        <Button onClick={handleSubmit(onSubmit)}>
                          <Check className="h-4 w-4" />
                          Confirmar agendamento
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Resumo */}
                  <Summary shop={shop} service={service} barber={barber} anyBarber={barberSel === ANY_BARBER} date={date} time={time} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}

/* ================================================================== */
/*  Stepper                                                            */
/* ================================================================== */
function Stepper({ current, onSelect }: { current: number; onSelect: (n: number) => void }) {
  return (
    <div className="flex items-center gap-1 overflow-x-auto border-b border-ink-700 bg-ink-900/60 px-4 py-4 sm:gap-2 sm:px-6">
      {STEPS.map((s, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={s.id} className="flex items-center">
            <button
              onClick={() => i <= current && onSelect(i)}
              disabled={i > current}
              className={cn(
                "flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors",
                active && "bg-gold-500/15 text-gold-300",
                done && "text-slate-300 hover:text-white",
                !active && !done && "text-slate-500"
              )}
            >
              <span
                className={cn(
                  "grid h-6 w-6 place-items-center rounded-full text-xs font-bold",
                  active && "bg-gold-500 text-ink-950",
                  done && "bg-emerald-500/20 text-emerald-300",
                  !active && !done && "bg-ink-700 text-slate-400"
                )}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </span>
              <span className="hidden sm:inline">{s.label}</span>
            </button>
            {i < STEPS.length - 1 && <span className="mx-0.5 h-px w-3 bg-ink-600 sm:w-5" />}
          </div>
        );
      })}
    </div>
  );
}

/* ================================================================== */
/*  Etapas                                                             */
/* ================================================================== */
function StepShop({ shopId, onSelect }: { shopId: string | null; onSelect: (id: string) => void }) {
  return (
    <div>
      <StepTitle title="Escolha a unidade" subtitle="Selecione a barbearia mais conveniente para você." />
      <div className="grid gap-3 sm:grid-cols-2">
        {BARBERSHOPS.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelect(s.id)}
            className={cn(
              "flex items-center gap-3 rounded-2xl border p-3 text-left transition-all",
              shopId === s.id
                ? "border-gold-500 bg-gold-500/10"
                : "border-ink-700 hover:border-ink-500"
            )}
          >
            <SmartImage source={s.image} className="h-14 w-14 shrink-0 rounded-xl" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-white">{s.name}</p>
              <p className="truncate text-xs text-slate-400">{s.neighborhood}</p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-gold-300">
                <Star className="h-3 w-3 fill-gold-400 text-gold-400" />
                {s.rating.toFixed(1)} • {s.distanceKm.toLocaleString("pt-BR")} km
              </p>
            </div>
            {shopId === s.id && <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-400" />}
          </button>
        ))}
      </div>
    </div>
  );
}

function StepService({ serviceId, onSelect }: { serviceId: string | null; onSelect: (id: string) => void }) {
  return (
    <div>
      <StepTitle title="Escolha o serviço" subtitle="O que você quer fazer hoje?" />
      <div className="grid gap-3 sm:grid-cols-2">
        {SERVICES.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelect(s.id)}
            className={cn(
              "flex items-center gap-3 rounded-2xl border p-4 text-left transition-all",
              serviceId === s.id
                ? "border-gold-500 bg-gold-500/10"
                : "border-ink-700 hover:border-ink-500"
            )}
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold-500/10 text-gold-400">
              <s.icon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-white">{s.name}</p>
              <p className="text-xs text-slate-400">
                {formatBRL(s.price)} • {formatDuration(s.durationMin)}
              </p>
            </div>
            {serviceId === s.id && <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-400" />}
          </button>
        ))}
      </div>
    </div>
  );
}

function StepBarber({
  barbers,
  selected,
  onSelect,
}: {
  barbers: typeof BARBERS;
  selected: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <div>
      <StepTitle title="Escolha o profissional" subtitle="Tem preferência? Escolha quem vai te atender." />
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          onClick={() => onSelect(ANY_BARBER)}
          className={cn(
            "flex items-center gap-3 rounded-2xl border p-4 text-left transition-all",
            selected === ANY_BARBER ? "border-gold-500 bg-gold-500/10" : "border-ink-700 hover:border-ink-500"
          )}
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink-700 text-gold-400">
            <Sparkles className="h-5 w-5" />
          </span>
          <div className="flex-1">
            <p className="font-semibold text-white">Sem preferência</p>
            <p className="text-xs text-slate-400">Atende o primeiro disponível</p>
          </div>
          {selected === ANY_BARBER && <CheckCircle2 className="h-5 w-5 text-gold-400" />}
        </button>

        {barbers.map((b) => (
          <button
            key={b.id}
            onClick={() => onSelect(b.id)}
            className={cn(
              "flex items-center gap-3 rounded-2xl border p-4 text-left transition-all",
              selected === b.id ? "border-gold-500 bg-gold-500/10" : "border-ink-700 hover:border-ink-500"
            )}
          >
            <Avatar initials={b.initials} accent={b.accent} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-white">{b.name}</p>
              <p className="truncate text-xs text-slate-400">{b.specialty}</p>
            </div>
            {selected === b.id && <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-400" />}
          </button>
        ))}
      </div>
    </div>
  );
}

function StepSchedule({
  date,
  time,
  onDate,
  onTime,
  availability,
}: {
  date: string | null;
  time: string | null;
  onDate: (d: string) => void;
  onTime: (t: string) => void;
  availability: Record<string, boolean>;
}) {
  return (
    <div>
      <StepTitle title="Data e horário" subtitle="Escolha o dia e o horário disponíveis." />

      <p className="mb-2 text-xs font-semibold tracking-wide text-slate-400 uppercase">Data</p>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {DATE_OPTIONS.map((d) => (
          <button
            key={d.iso}
            onClick={() => onDate(d.iso)}
            className={cn(
              "flex min-w-16 flex-col items-center rounded-xl border px-3 py-2 transition-all",
              date === d.iso ? "border-gold-500 bg-gold-500/10 text-white" : "border-ink-700 text-slate-300 hover:border-ink-500"
            )}
          >
            <span className="text-xs text-slate-400 capitalize">{d.weekday}</span>
            <span className="text-lg font-bold">{d.day}</span>
            <span className="text-[0.65rem] text-slate-500 capitalize">{d.month}</span>
          </button>
        ))}
      </div>

      <p className="mt-6 mb-2 text-xs font-semibold tracking-wide text-slate-400 uppercase">Horário</p>
      {!date ? (
        <p className="text-sm text-slate-500">Selecione uma data para ver os horários.</p>
      ) : (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
          {TIME_SLOTS.map((t) => {
            const free = availability[t];
            return (
              <button
                key={t}
                disabled={!free}
                onClick={() => onTime(t)}
                className={cn(
                  "rounded-lg border py-2 text-sm font-medium transition-all",
                  time === t
                    ? "border-gold-500 bg-gold-500 text-ink-950"
                    : free
                      ? "border-ink-700 text-slate-200 hover:border-gold-500/60"
                      : "cursor-not-allowed border-ink-800 text-slate-600 line-through"
                )}
              >
                {t}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function StepContact({
  register,
  errors,
}: {
  register: UseFormRegister<ContactValues>;
  errors: FieldErrors<ContactValues>;
}) {
  return (
    <div>
      <StepTitle title="Seus dados" subtitle="Só precisamos disso para confirmar seu horário." />
      <div className="grid gap-4">
        <Field label="Nome completo" error={errors.name?.message}>
          <input
            {...register("name")}
            placeholder="Ex.: João da Silva"
            className={inputCls}
            autoComplete="name"
          />
        </Field>
        <Field label="Telefone / WhatsApp" error={errors.phone?.message}>
          <input
            {...register("phone")}
            placeholder="(41) 99999-0000"
            inputMode="tel"
            className={inputCls}
            autoComplete="tel"
          />
        </Field>
        <Field label="Observações (opcional)" error={errors.notes?.message}>
          <textarea
            {...register("notes")}
            rows={3}
            placeholder="Alguma preferência ou observação?"
            className={cn(inputCls, "resize-none")}
          />
        </Field>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Resumo lateral                                                     */
/* ================================================================== */
function Summary({
  shop,
  service,
  barber,
  anyBarber,
  date,
  time,
}: {
  shop: (typeof BARBERSHOPS)[number] | null;
  service: (typeof SERVICES)[number] | null;
  barber: (typeof BARBERS)[number] | null;
  anyBarber: boolean;
  date: string | null;
  time: string | null;
}) {
  return (
    <aside className="border-t border-ink-700 bg-ink-900/50 p-6 lg:border-t-0 lg:border-l">
      <p className="font-condensed text-sm tracking-[0.3em] text-gold-400 uppercase">Resumo</p>
      <dl className="mt-4 space-y-4 text-sm">
        <SummaryRow icon={MapPin} label="Unidade" value={shop?.name} hint={shop?.neighborhood} />
        <SummaryRow icon={Scissors} label="Serviço" value={service?.name} />
        <SummaryRow
          icon={User}
          label="Profissional"
          value={barber ? barber.name : anyBarber ? "Sem preferência" : undefined}
        />
        <SummaryRow
          icon={CalendarDays}
          label="Data e hora"
          value={date && time ? `${formatDateLabel(date)} • ${time}` : undefined}
        />
      </dl>

      {service && (
        <div className="mt-6 space-y-2 border-t border-ink-700 pt-4 text-sm">
          <div className="flex items-center justify-between text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-4 w-4" /> Duração
            </span>
            <span>{formatDuration(service.durationMin)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium text-slate-300">Total</span>
            <span className="font-display text-2xl font-bold text-gold-300">
              {formatBRL(service.price)}
            </span>
          </div>
        </div>
      )}
    </aside>
  );
}

function SummaryRow({
  icon: Icon,
  label,
  value,
  hint,
}: {
  icon: typeof MapPin;
  label: string;
  value?: string;
  hint?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-ink-800 text-gold-400">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <dt className="text-xs text-slate-500">{label}</dt>
        <dd className={cn("truncate font-medium", value ? "text-white" : "text-slate-600")}>
          {value ?? "—"}
        </dd>
        {hint && value && <p className="truncate text-xs text-slate-500">{hint}</p>}
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Confirmação                                                        */
/* ================================================================== */
function Confirmation({ booking, onReset }: { booking: BookingType; onReset: () => void }) {
  const shop = BARBERSHOPS.find((s) => s.id === booking.shopId);
  const service = SERVICES.find((s) => s.id === booking.serviceId);
  const barber = booking.barberId ? BARBERS.find((b) => b.id === booking.barberId) : null;

  return (
    <motion.div
      key="confirmation"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-3xl border border-ink-700 bg-ink-850/80 p-8 text-center shadow-[var(--shadow-panel)] sm:p-12"
    >
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 18 }}
        className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-400/40"
      >
        <CheckCircle2 className="h-10 w-10" />
      </motion.span>

      <h3 className="mt-6 text-2xl font-bold text-white">Agendamento confirmado!</h3>
      <p className="mt-2 text-slate-400">
        Enviamos os detalhes para você. Chegue com 5 minutos de antecedência.
      </p>

      <div className="mx-auto mt-8 max-w-md rounded-2xl border border-ink-700 bg-ink-900/60 p-6 text-left">
        <div className="flex items-center justify-between">
          <span className="font-condensed tracking-[0.25em] text-gold-400 uppercase">Comprovante</span>
          <span className="text-xs text-slate-500">#{booking.id.replace("bk_", "").toUpperCase()}</span>
        </div>
        <dl className="mt-4 space-y-3 text-sm">
          <Line label="Cliente" value={booking.name} />
          <Line label="Unidade" value={shop?.name ?? "—"} />
          <Line label="Serviço" value={service?.name ?? "—"} />
          <Line label="Profissional" value={barber?.name ?? "Sem preferência"} />
          <Line label="Data e hora" value={`${formatDateLabel(booking.date)} às ${booking.time}`} />
          {service && <Line label="Valor" value={formatBRL(service.price)} highlight />}
        </dl>
      </div>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button onClick={onReset}>
          <CalendarPlus className="h-4 w-4" />
          Fazer novo agendamento
        </Button>
      </div>
    </motion.div>
  );
}

function Line({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-ink-800 pb-2 last:border-0">
      <span className="text-slate-500">{label}</span>
      <span className={cn("text-right font-medium", highlight ? "text-gold-300" : "text-white")}>
        {value}
      </span>
    </div>
  );
}

/* ================================================================== */
/*  Auxiliares de UI                                                   */
/* ================================================================== */
const inputCls =
  "w-full rounded-xl border border-ink-600 bg-ink-900/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-gold-500 focus:outline-none";

function StepTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-6">
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-300">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-400">{error}</span>}
    </label>
  );
}
