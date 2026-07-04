import type { ImageSource } from "@/types";

/**
 * Ponto único de configuração das imagens do site.
 *
 * Estratégia (ver componente <SmartImage />):
 *   1. tenta a imagem LOCAL em `/public/images/...` (as suas fotos);
 *   2. se ainda não existir, cai no `remote` (Unsplash) para o site já
 *      nascer bonito;
 *   3. se nada carregar, exibe um placeholder elegante da marca.
 *
 * Para deixar 100% fiel ao seu protótipo, basta soltar os arquivos com os
 * nomes abaixo em `public/images/` (veja public/images/README.md).
 */

const unsplash = (id: string, w = 1600): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

// Fotos livres do Unsplash usadas como fallback padrão.
const REMOTE = {
  barberClippers: unsplash("1770253980732-dfed1cfdfa43"),
  modernSalon: unsplash("1776850476481-2bccba2e35c7"),
  scissorsCut: unsplash("1768363530219-2db2db454b46"),
};

export const IMAGES = {
  hero: {
    local: "/images/hero.png",
    remote: REMOTE.modernSalon,
    alt: "Barbeiro aplicando creme de barbear com pincel em ambiente clássico",
  },
  aboutMain: {
    local: "/images/about-1.png",
    remote: REMOTE.barberClippers,
    alt: "Barbeiro aparando o cabelo de um cliente com máquina",
  },
  aboutSecondary: {
    local: "/images/about-2.jpg",
    remote: REMOTE.scissorsCut,
    alt: "Corte de cabelo masculino sendo feito com tesoura",
  },
  aboutTertiary: {
    local: "/images/about-3.png",
    remote: REMOTE.modernSalon,
    alt: "Cliente recebendo toalha quente e barbear na barbearia",
  },
  cta: {
    local: "/images/cta.jpg",
    remote: REMOTE.barberClippers,
    alt: "Detalhe de barba bem cuidada após atendimento profissional",
  },
} satisfies Record<string, ImageSource>;

// Imagens rotativas para os cards de unidades.
export const SHOP_IMAGES: ImageSource[] = [
  {
    local: "/images/unidade-1.jpg",
    remote: REMOTE.modernSalon,
    alt: "Fachada e interior de barbearia moderna",
  },
  {
    local: "/images/unidade-2.jpg",
    remote: REMOTE.barberClippers,
    alt: "Ambiente de barbearia com cadeiras clássicas",
  },
  {
    local: "/images/unidade-3.jpg",
    remote: REMOTE.scissorsCut,
    alt: "Estação de trabalho de barbeiro com ferramentas",
  },
];
