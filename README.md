# Barber — Barbearia & Agendamento Online

SPA (Single Page Application) de uma barbearia premium, com **agendamento de
horário em etapas** e **busca de unidades próximas**. Projeto de portfólio com
foco em UI/UX sofisticada, arquitetura de front-end organizada e código limpo.

> Tema escuro (azul-marinho + dourado), animações suaves e totalmente
> responsivo.

## ✨ Funcionalidades

- **Agendamento funcional em 5 etapas** — unidade → serviço → profissional →
  data/horário → dados do cliente, com **validação** (Zod + React Hook Form),
  **disponibilidade de horários** e **comprovante de confirmação**. Os
  agendamentos ficam salvos no navegador (`localStorage`).
- **Unidades próximas** — busca por bairro/endereço, filtro "abertas agora" e
  ordenação por distância ou avaliação.
- **Catálogo de serviços** com filtro por categoria e preços transparentes.
- **Navegação com scroll suave**, header inteligente (muda no scroll) e
  destaque da seção ativa.
- **Depoimentos, sobre e seção de contato** com links para WhatsApp, e-mail e
  Google Maps.
- **Acessibilidade**: foco visível, `aria-label`s, respeito a
  `prefers-reduced-motion`.

## 🧱 Stack

| Camada       | Tecnologia                          |
| ------------ | ----------------------------------- |
| Base         | [Vite](https://vitejs.dev) + React 19 + TypeScript |
| Estilo       | [Tailwind CSS v4](https://tailwindcss.com) (design tokens via `@theme`) |
| Animações    | [Motion](https://motion.dev) (Framer Motion) |
| Formulários  | React Hook Form + [Zod](https://zod.dev) |
| Ícones       | [lucide-react](https://lucide.dev) |

## 🚀 Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Ambiente de desenvolvimento
npm run dev        # http://localhost:5173

# 3. Build de produção
npm run build
npm run preview    # pré-visualiza o build

# Lint
npm run lint
```

Requisitos: Node.js 20+.

## 🖼️ Adicionando suas imagens

O site já nasce bonito usando fotos de exemplo. Para deixá-lo **100% fiel** ao
seu negócio, basta soltar suas imagens em `public/images/` com os nomes
indicados em [`public/images/README.md`](public/images/README.md) (ex.:
`hero.jpg`, `about-1.jpg`, `logo.png`...). Não precisa mexer no código — se o
arquivo não existir, um placeholder elegante entra no lugar.

Para trocar textos, preços, serviços e unidades, edite
[`src/data/content.ts`](src/data/content.ts).

## 🗂️ Estrutura

```
src/
├─ components/
│  ├─ layout/      # Header, Footer
│  ├─ sections/    # Hero, About, Services, Barbershops, CtaBanner, Booking, ...
│  └─ ui/          # Button, Container, SmartImage, Reveal, Avatar, ...
├─ context/        # BookingContext (integra os botões "Agendar")
├─ data/           # content.ts (mocks) e images.ts (mapa de imagens)
├─ hooks/          # useScrolled, useActiveSection, useLockBodyScroll
├─ lib/            # utils.ts e booking.ts (horários, disponibilidade, storage)
├─ types.ts        # tipos compartilhados
├─ index.css       # design system (tokens, base, utilitários)
└─ App.tsx
```

## 🎨 Design system

As cores e fontes ficam centralizadas em `src/index.css` via `@theme` do
Tailwind v4 — mude os tokens (`--color-gold-500`, `--color-ink-900`, fontes)
em um único lugar e o site inteiro acompanha.

## 📦 Deploy

Gera um site estático (`dist/`) — publique em Vercel, Netlify, GitHub Pages ou
qualquer host de estáticos.

---

Feito como peça de portfólio. Sinta-se livre para clonar e adaptar.
