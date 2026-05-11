# PRD — Sanches Group System Landing Page

## Problem Statement
Site institucional da **Sanches Group System** (Soluções Digitais Corporativas, BR). Referência V4 Company. Foco em conversão, paleta azul-noite + gradient azul/roxo/magenta + verde de CTA, PT-BR, mobile-first, animações ricas.

## Stack
- React (CRA) + Tailwind + Framer Motion + Lenis
- FastAPI + MongoDB (captura de leads)
- shadcn/ui em `/app/frontend/src/components/ui`

## Implementado (Iteração 1)
- Hero animado (partículas, dashboard glassmorphism com tilt 3D, count-ups, ticker)
- Navbar sticky + drawer mobile
- Marquee infinito de logos
- Prova social com count-ups, cases, sparklines, thumbs de vídeo
- Serviços (6 cards)
- Método científico (diagrama circular + modal + typewriter)
- Como Trabalhamos (timeline scroll-linked)
- Portfólio filtrável
- Sobre / FAQ / CTA Final (form → /api/leads → /obrigado)
- Footer + WhatsApp float
- Backend POST/GET /api/leads (testing: 8/8 ✅)

## Implementado (Iteração 2)
- **Cases reais com logos**: Angel Doces (+312% vendas), Construfé (+187% leads em 90d), Top Show (+20% faturamento em 90d). Imagens em `public/assets/case_*.png`.
- **Vídeos de depoimento + cards de Portfólio** abrem `ComingSoonModal` ("Em breve 🚀")
- **CTA Hero** com nova animação `cta-primary` (gradient fill + glow pulsante) e `cta-secondary` (preenchimento gradient no hover, texto preto)
- **AnimatedChart** — gráfico de linha Jan-Dez com segmentos verde (subida) / vermelho (queda), área gradiente, tooltips
- **VIP Live Tracking** — feed de projetos blocado por blur, botão "Solicitar acesso" + "Demo: desbloquear" para revelar barras de progresso animadas
- **Team** — grid de 6 placeholders (cliente vai fornecer fotos)
- **Contato atualizado**: Instagram @sgsystem.oficial, WhatsApp (11) 97873-4770 (`5511978734770`), email contato@sanchesxz.com.br, **sem localização física**
- **ExitIntent** popup (mouseleave top, armado 8s, sessionStorage anti-repeat)
- **StickyWhatsAppMobile** banner fixo na base no mobile
- **Páginas**: `/cases/:slug` (CaseStudy com 3 cases) + `/blog` (Em breve)
- Navbar atualizado: Cases, Equipe, VIP, Contato

## Backend
- POST /api/leads — cria lead (name, contact, revenue, message?, source?)
- GET /api/leads — lista (desc)
- GET /api/leads/count

## Próximos passos / Backlog
- P1: Substituir fotos da Equipe quando o cliente enviar
- P1: Conectar GA4 / Meta Pixel / GTM (placeholders no `index.html`)
- P1: Conectar webhook/email (Resend/SendGrid) para notificar leads
- P2: Estudo de caso completo (imagens, vídeos) por slug
- P2: Blog dinâmico em Markdown
- P2: Área VIP real autenticada (login + dashboard por cliente)
