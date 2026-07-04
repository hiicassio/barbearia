import {
  Scissors,
  Flame,
  Crown,
  Brush,
  Sparkles,
  Droplet,
  Baby,
  Palette,
} from "lucide-react";
import type { Barber, Barbershop, NavLink, Service, Testimonial } from "@/types";
import { SHOP_IMAGES } from "@/data/images";

/* ------------------------------------------------------------------ */
/*  Marca / contato                                                    */
/* ------------------------------------------------------------------ */
export const BRAND = {
  name: "Barber",
  tagline: "Barbearia & Agendamento Online",
  hero: "Estilo é um reflexo da sua atitude e da sua personalidade",
  hours: "Seg a Sáb • 9h às 20h",
  phone: "(41) 3030-1020",
  whatsapp: "5541999990000",
  email: "contato@barber.com.br",
  address: "R. das Navalhas, 123 — Centro, Curitiba/PR",
  instagram: "@barber.oficial",
  founded: 2015,
};

export const NAV_LINKS: NavLink[] = [
  { id: "sobre", label: "Sobre" },
  { id: "servicos", label: "Serviços" },
  { id: "unidades", label: "Unidades" },
  { id: "contato", label: "Contato" },
];

/* ------------------------------------------------------------------ */
/*  Serviços                                                           */
/* ------------------------------------------------------------------ */
export const SERVICES: Service[] = [
  {
    id: "corte",
    name: "Corte Masculino",
    description: "Corte na tesoura ou máquina com acabamento na navalha e finalização.",
    price: 50,
    durationMin: 45,
    category: "corte",
    icon: Scissors,
    popular: true,
  },
  {
    id: "barba",
    name: "Barba Terapia",
    description: "Toalha quente, óleo, navalha e hidratação para uma barba impecável.",
    price: 40,
    durationMin: 30,
    category: "barba",
    icon: Flame,
    popular: true,
  },
  {
    id: "combo",
    name: "Combo Corte + Barba",
    description: "A experiência completa: corte alinhado com a barba do jeito que você gosta.",
    price: 80,
    durationMin: 75,
    category: "combo",
    icon: Crown,
    popular: true,
  },
  {
    id: "pezinho",
    name: "Pezinho & Acabamento",
    description: "Retoque rápido de contorno para manter o visual sempre alinhado.",
    price: 20,
    durationMin: 15,
    category: "corte",
    icon: Brush,
  },
  {
    id: "sobrancelha",
    name: "Sobrancelha na Navalha",
    description: "Design e limpeza da sobrancelha para valorizar o olhar.",
    price: 20,
    durationMin: 15,
    category: "tratamento",
    icon: Sparkles,
  },
  {
    id: "hidratacao",
    name: "Hidratação Capilar",
    description: "Tratamento que devolve força e brilho aos fios.",
    price: 45,
    durationMin: 30,
    category: "tratamento",
    icon: Droplet,
  },
  {
    id: "infantil",
    name: "Corte Infantil",
    description: "Atendimento paciente e divertido para os pequenos clientes.",
    price: 45,
    durationMin: 40,
    category: "corte",
    icon: Baby,
  },
  {
    id: "platinado",
    name: "Platinado & Coloração",
    description: "Descoloração e coloração profissional com produtos premium.",
    price: 150,
    durationMin: 120,
    category: "tratamento",
    icon: Palette,
  },
];

/* ------------------------------------------------------------------ */
/*  Barbeiros                                                          */
/* ------------------------------------------------------------------ */
export const BARBERS: Barber[] = [
  {
    id: "rafael",
    name: "Rafael Nunes",
    role: "Barbeiro Master",
    specialty: "Degradê & navalha",
    rating: 4.9,
    initials: "RN",
    accent: "#d4a257",
  },
  {
    id: "diego",
    name: "Diego Sales",
    role: "Barbeiro Sênior",
    specialty: "Barba & toalha quente",
    rating: 4.8,
    initials: "DS",
    accent: "#5b8def",
  },
  {
    id: "lucas",
    name: "Lucas Prado",
    role: "Barbeiro",
    specialty: "Cortes clássicos",
    rating: 4.7,
    initials: "LP",
    accent: "#3fb6a8",
  },
  {
    id: "bruno",
    name: "Bruno Tavares",
    role: "Barbeiro",
    specialty: "Freestyle & desenhos",
    rating: 4.9,
    initials: "BT",
    accent: "#a06ff0",
  },
];

/* ------------------------------------------------------------------ */
/*  Unidades próximas                                                  */
/* ------------------------------------------------------------------ */
export const BARBERSHOPS: Barbershop[] = [
  {
    id: "centro",
    name: "Barber • Centro",
    neighborhood: "Centro",
    address: "R. das Navalhas, 123",
    distanceKm: 0.8,
    rating: 4.9,
    reviews: 328,
    openNow: true,
    hours: "9h às 20h",
    tags: ["Corte", "Barba", "Combo"],
    image: SHOP_IMAGES[0],
    barberIds: ["rafael", "diego"],
  },
  {
    id: "batel",
    name: "Barber • Batel",
    neighborhood: "Batel",
    address: "Av. do Batel, 890",
    distanceKm: 2.3,
    rating: 4.8,
    reviews: 214,
    openNow: true,
    hours: "9h às 21h",
    tags: ["Corte", "Barba", "Platinado"],
    image: SHOP_IMAGES[1],
    barberIds: ["bruno", "lucas"],
  },
  {
    id: "agua-verde",
    name: "Barber • Água Verde",
    neighborhood: "Água Verde",
    address: "R. Brasílio Itiberê, 45",
    distanceKm: 3.1,
    rating: 4.7,
    reviews: 176,
    openNow: true,
    hours: "9h às 19h",
    tags: ["Corte", "Infantil"],
    image: SHOP_IMAGES[2],
    barberIds: ["lucas", "diego"],
  },
  {
    id: "bigorrilho",
    name: "Barber • Bigorrilho",
    neighborhood: "Bigorrilho",
    address: "R. Padre Anchieta, 1200",
    distanceKm: 4.5,
    rating: 4.9,
    reviews: 261,
    openNow: false,
    hours: "10h às 20h",
    tags: ["Combo", "Barba", "Sobrancelha"],
    image: SHOP_IMAGES[0],
    barberIds: ["rafael", "bruno"],
  },
  {
    id: "portao",
    name: "Barber • Portão",
    neighborhood: "Portão",
    address: "Av. República Argentina, 300",
    distanceKm: 5.2,
    rating: 4.6,
    reviews: 142,
    openNow: true,
    hours: "9h às 19h",
    tags: ["Corte", "Barba"],
    image: SHOP_IMAGES[1],
    barberIds: ["diego", "lucas"],
  },
  {
    id: "cabral",
    name: "Barber • Cabral",
    neighborhood: "Cabral",
    address: "R. Nilo Cairo, 78",
    distanceKm: 6.0,
    rating: 4.8,
    reviews: 189,
    openNow: false,
    hours: "10h às 20h",
    tags: ["Corte", "Hidratação", "Combo"],
    image: SHOP_IMAGES[2],
    barberIds: ["bruno", "rafael"],
  },
];

/* ------------------------------------------------------------------ */
/*  Depoimentos                                                        */
/* ------------------------------------------------------------------ */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Marcelo A.",
    role: "Cliente há 3 anos",
    text: "Melhor barbearia da cidade. O agendamento online é rápido e nunca mais peguei fila. Corte impecável toda vez.",
    rating: 5,
    initials: "MA",
    accent: "#d4a257",
  },
  {
    id: "t2",
    name: "Thiago R.",
    role: "Cliente",
    text: "Ambiente top, profissionais atenciosos e a barba terapia é surreal. Recomendo demais para quem busca qualidade.",
    rating: 5,
    initials: "TR",
    accent: "#5b8def",
  },
  {
    id: "t3",
    name: "João P.",
    role: "Cliente",
    text: "Escolhi a unidade mais próxima pelo site, agendei em segundos e fui super bem atendido. Virei cliente fiel.",
    rating: 5,
    initials: "JP",
    accent: "#a06ff0",
  },
];

/* ------------------------------------------------------------------ */
/*  Estatísticas exibidas no Hero / Sobre                              */
/* ------------------------------------------------------------------ */
export const STATS = [
  { value: "10+", label: "Anos de experiência" },
  { value: "6", label: "Unidades na cidade" },
  { value: "25k+", label: "Clientes atendidos" },
  { value: "4.9", label: "Nota média" },
];
