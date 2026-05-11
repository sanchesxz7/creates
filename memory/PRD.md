# PRD — Sanches Group System Landing Page

## Problem Statement
Construir o site institucional da **Sanches Group System** (empresa brasileira de Soluções Digitais Corporativas). Referência V4 Company. Foco total em conversão. Identidade visual própria (azul-noite + gradiente azul/roxo/magenta + verde de CTA). Mobile-first. PT-BR. Animações ricas.

## Stack
- React (CRA) + Tailwind + Framer Motion + Lenis (smooth scroll)
- FastAPI + MongoDB (backend para leads)
- shadcn/ui disponível em /app/frontend/src/components/ui

## Implementado
- [x] Hero animado com partículas, mockup glassmorphism com tilt 3D, count-ups e ticker de notificações
- [x] Logo hexagonal extraído (transparente) — sem texto "Sanches Group System" embutido
- [x] Navbar sticky com blur, drawer mobile, CTA com glow
- [x] Marquee infinito de logos
- [x] Prova social: 4 stats agregados com count-up + 3 cases com sparklines + 5 thumbnails de vídeo
- [x] Serviços: 6 cards (Web, Mobile, Tráfego, Automação, Audiovisual, Social) com hover lift e gradient borders
- [x] Método científico: diagrama circular com 4 pilares (Aquisição, Engajamento, Monetização, Retenção) + modal detalhado + typewriter "nunca pare de vender"
- [x] Como Trabalhamos: timeline vertical com scroll-linked progress (5 etapas)
- [x] Portfólio: grid filtrável (6 categorias) com hover overlay
- [x] Sobre/Diferenciais: split layout com colagem
- [x] FAQ accordion com 8 perguntas
- [x] CTA Final com formulário (nome, contato, faturamento, msg) que persiste em MongoDB → /obrigado
- [x] Footer com newsletter, links, contato
- [x] Botão flutuante WhatsApp com pulse (NÚMERO PLACEHOLDER 5511999999999 — usuário deve trocar)
- [x] SEO básico (meta tags, OG, schema.org Organization), prefers-reduced-motion, mobile responsive

## Backend (FastAPI)
- POST /api/leads — cria lead em MongoDB
- GET /api/leads — lista leads (admin)
- GET /api/leads/count — contagem
- POST /api/status, GET /api/status (legado)

## Backlog / Next
- P1: Trocar número WhatsApp pelo real do cliente
- P1: Conectar GA4/Pixel/GTM (placeholders prontos no index.html)
- P2: Adicionar página de cases individual
- P2: Integração com SendGrid/Resend para notificar lead por e-mail
- P2: Blog dinâmico (Markdown)
