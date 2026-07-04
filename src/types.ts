import type { LucideIcon } from "lucide-react";

export type ServiceCategory = "corte" | "barba" | "combo" | "tratamento";

export interface Service {
  id: string;
  name: string;
  description: string;
  /** Preço em reais (BRL) */
  price: number;
  /** Duração estimada em minutos */
  durationMin: number;
  category: ServiceCategory;
  icon: LucideIcon;
  popular?: boolean;
}

export interface Barber {
  id: string;
  name: string;
  role: string;
  specialty: string;
  rating: number;
  /** Iniciais usadas no avatar gerado via CSS */
  initials: string;
  /** Cor de destaque do avatar (valor CSS) */
  accent: string;
}

export interface ImageSource {
  /** Caminho local preferencial (ex.: "/images/hero.jpg"). */
  local?: string;
  /** URL remota usada como fallback quando não há imagem local. */
  remote?: string;
  alt: string;
}

export interface Barbershop {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  distanceKm: number;
  rating: number;
  reviews: number;
  openNow: boolean;
  hours: string;
  tags: string[];
  image: ImageSource;
  barberIds: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  initials: string;
  accent: string;
}

export interface Booking {
  id: string;
  shopId: string;
  serviceId: string;
  /** null = "sem preferência de profissional" */
  barberId: string | null;
  date: string;
  time: string;
  name: string;
  phone: string;
  notes?: string;
  createdAt: string;
}

export interface NavLink {
  id: string;
  label: string;
}
