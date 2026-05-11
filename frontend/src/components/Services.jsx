import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  TrendingUp,
  Bot,
  Clapperboard,
  Users,
  Check,
  ArrowRight,
} from "lucide-react";
import { staggerContainer, fadeInUp, viewportOnce } from "../lib/animations";

const SERVICES = [
  {
    icon: Globe,
    title: "Desenvolvimento Web",
    desc: "Sites, plataformas SaaS e e-commerces de alta performance, otimizados para conversão e SEO.",
    bullets: [
      "Landing pages de alta conversão",
      "Plataformas SaaS sob medida",
      "E-commerce escalável (Shopify, Magento, custom)",
      "Performance Core Web Vitals 90+",
      "Integrações via API REST/GraphQL",
    ],
  },
  {
    icon: Smartphone,
    title: "Aplicativos Mobile",
    desc: "Apps iOS, Android e PWA com UX premium, push notifications e analytics integrado.",
    bullets: [
      "Native iOS e Android",
      "React Native cross-platform",
      "Progressive Web Apps",
      "Publicação App Store / Play Store",
      "Analytics e crash reporting",
    ],
  },
  {
    icon: TrendingUp,
    title: "Gestão de Tráfego Digital",
    desc: "Mídia paga em Meta, Google e TikTok com foco em ROAS e CPL otimizados continuamente.",
    bullets: [
      "Meta Ads · Google Ads · TikTok",
      "Funis de aquisição multi-canal",
      "Pixel, GTM e CAPI configurados",
      "Otimização semanal de campanhas",
      "Relatórios em tempo real",
    ],
  },
  {
    icon: Bot,
    title: "Automação Empresarial",
    desc: "Fluxos automatizados com n8n, Make e ChatGPT integrados a CRMs e plataformas de atendimento.",
    bullets: [
      "Chatbots WhatsApp + IA",
      "Pipelines de vendas no CRM",
      "Automações com n8n e Make",
      "Integração entre 50+ ferramentas",
      "Dashboards executivos",
    ],
  },
  {
    icon: Clapperboard,
    title: "Serviço de Audiovisual",
    desc: "Produção de vídeos para tráfego pago, conteúdo orgânico e institucionais com direção premiada.",
    bullets: [
      "Vídeos verticais (Reels, Shorts, TikTok)",
      "VSLs e vídeos de tráfego",
      "Institucionais e branding",
      "Edição com motion graphics",
      "Legendagem e localização",
    ],
  },
  {
    icon: Users,
    title: "Gestão de Social Media",
    desc: "Estratégia editorial, design e community management para construir audiência qualificada.",
    bullets: [
      "Planejamento editorial mensal",
      "Design de posts e stories",
      "Copy persuasiva PT-BR",
      "Community management",
      "Relatórios de engajamento",
    ],
  },
];

export default function Services() {
  return (
    <section id="servicos" className="section relative" data-testid="section-services">
      <div className="container-x">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-3xl"
        >
          <motion.span variants={fadeInUp} className="eyebrow">
            <span className="w-1.5 h-1.5 rounded-full bg-sgs-blue" /> O que entregamos
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="font-display mt-5 font-extrabold text-white tracking-tight"
            style={{ fontSize: "clamp(34px, 4.6vw, 60px)", lineHeight: 1.05 }}
          >
            Soluções completas para{" "}
            <span className="text-gradient-static">seu negócio</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-5 text-slate-300 text-lg max-w-2xl"
          >
            Da estratégia ao código, da campanha ao conteúdo. Um time único
            executando todos os pilares do crescimento digital.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="gradient-border rounded-2xl p-7 group cursor-pointer"
                data-testid={`service-${i}`}
              >
                <div
                  className="w-14 h-14 rounded-2xl grid place-items-center mb-5 group-hover:scale-110 transition"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(59,130,246,0.18), rgba(139,92,246,0.18))",
                    boxShadow:
                      "inset 0 0 0 1px rgba(255,255,255,0.05), 0 0 24px rgba(59,130,246,0.15)",
                  }}
                >
                  <Icon className="w-7 h-7 text-sgs-blue group-hover:text-white transition" />
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">
                  {s.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {s.desc}
                </p>
                <ul className="space-y-2 mb-5">
                  {s.bullets.map((b, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2 text-sm text-slate-300"
                    >
                      <Check className="w-4 h-4 text-sgs-green mt-0.5 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
                <button className="inline-flex items-center gap-1.5 text-sm text-white border border-white/15 px-4 py-2 rounded-full hover:bg-white/5 transition">
                  Saiba mais <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
