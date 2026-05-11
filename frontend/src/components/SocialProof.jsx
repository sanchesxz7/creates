import { motion } from "framer-motion";
import { TrendingUp, Users, BarChart3, Repeat, Quote, Play } from "lucide-react";
import CountUp, { useInView } from "./CountUp";
import { fadeInUp, staggerContainer, viewportOnce } from "../lib/animations";

const STATS = [
  {
    icon: TrendingUp,
    prefix: "R$ ",
    to: 47,
    suffix: "M+",
    label: "Receita gerada para clientes",
  },
  { icon: Users, prefix: "+", to: 200, suffix: "", label: "Empresas atendidas" },
  {
    icon: BarChart3,
    prefix: "+",
    to: 340,
    suffix: "%",
    label: "ROI médio em 12 meses",
  },
  { icon: Repeat, prefix: "", to: 98, suffix: "%", label: "Taxa de retenção" },
];

const CASES = [
  {
    name: "Aurora Moda",
    sector: "E-commerce de moda",
    metric: "+312%",
    metricLabel: "em vendas",
    period: "em 6 meses",
    quote: "A SGS reestruturou nosso funil e o ROAS triplicou no terceiro mês.",
    points: [12, 18, 16, 24, 28, 35, 42, 48, 56, 64, 72, 88],
    color: "from-emerald-400 to-blue-400",
  },
  {
    name: "Helix Saúde",
    sector: "Clínicas e telemedicina",
    metric: "+187%",
    metricLabel: "em leads qualificados",
    period: "em 90 dias",
    quote: "Automatizamos triagem e o time comercial fechou em metade do tempo.",
    points: [8, 12, 18, 22, 30, 28, 38, 44, 52, 60, 68, 75],
    color: "from-blue-400 to-purple-400",
  },
  {
    name: "Vertex Educação",
    sector: "EdTech B2C",
    metric: "+5,2x",
    metricLabel: "no faturamento",
    period: "em 12 meses",
    quote: "O método científico da SGS deu previsibilidade que nunca tivemos.",
    points: [10, 14, 22, 26, 28, 34, 42, 50, 60, 68, 76, 92],
    color: "from-purple-400 to-pink-400",
  },
];

function Sparkline({ points, gradientId }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const max = Math.max(...points);
  const min = Math.min(...points);
  const w = 280;
  const h = 80;
  const step = w / (points.length - 1);
  const path = points
    .map((p, i) => {
      const x = i * step;
      const y = h - ((p - min) / (max - min || 1)) * h;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div ref={ref} className={`sparkline ${inView ? "in-view" : ""}`}>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-20">
        <defs>
          <linearGradient id={gradientId} x1="0" x2="1">
            <stop offset="0%" stopColor="#10D981" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          <linearGradient id={gradientId + "fill"} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={`${path} L ${w} ${h} L 0 ${h} Z`}
          fill={`url(#${gradientId}fill)`}
          opacity={inView ? 0.8 : 0}
          style={{ transition: "opacity 1.4s ease 0.4s" }}
        />
        <path
          d={path}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function SocialProof() {
  return (
    <section
      id="cases"
      className="section relative bg-[#0c1322]"
      data-testid="section-social-proof"
    >
      <div className="mesh-bg opacity-50" aria-hidden />
      <div className="container-x relative z-10">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center max-w-3xl mx-auto"
        >
          <motion.span variants={fadeInUp} className="eyebrow">
            <span className="w-1.5 h-1.5 rounded-full bg-sgs-green" /> Prova social
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="font-display mt-5 font-extrabold text-white tracking-tight"
            style={{ fontSize: "clamp(34px, 4.6vw, 60px)", lineHeight: 1.05 }}
          >
            Não pedimos que você confie.{" "}
            <span className="text-gradient-static">Mostramos os números.</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-5 text-slate-300 text-lg"
          >
            Resultados reais de empresas que aplicaram nosso método.
          </motion.p>
        </motion.div>

        {/* Stats banner */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ delay: i * 0.1, duration: 0.7 }}
                className="relative"
                data-testid={`stat-${i}`}
              >
                <div className="flex flex-col items-center text-center">
                  <Icon className="w-7 h-7 text-sgs-green mb-3" />
                  <CountUp
                    to={s.to}
                    prefix={s.prefix}
                    suffix={s.suffix}
                    duration={2200}
                    className="font-display font-extrabold text-white whitespace-nowrap"
                    decimals={0}
                  />
                  <style>{`[data-testid="stat-${i}"] .font-display{font-size:clamp(34px,4.4vw,60px); line-height:1.05}`}</style>
                  <div className="mt-2 text-sm text-slate-400 max-w-[180px]">
                    {s.label}
                  </div>
                  <div className="mt-3 h-[2px] w-16 rounded-full" style={{background:"var(--gradient-signature)"}} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Cases grid */}
        <div className="mt-20 grid md:grid-cols-3 gap-6">
          {CASES.map((c, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              whileHover={{ y: -6 }}
              className="gradient-border p-6 rounded-2xl"
              data-testid={`case-${i}`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${c.color} grid place-items-center text-[#0a0e1a] font-extrabold`}
                >
                  {c.name.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-semibold">{c.name}</div>
                  <div className="text-xs text-slate-400">{c.sector}</div>
                </div>
              </div>
              <div className="font-display text-4xl font-extrabold text-gradient-green">
                {c.metric}
              </div>
              <div className="text-slate-400 text-sm">
                {c.metricLabel} · <span className="font-mono">{c.period}</span>
              </div>
              <div className="my-5">
                <Sparkline points={c.points} gradientId={`grad-${i}`} />
              </div>
              <div className="flex gap-2">
                <Quote className="w-4 h-4 text-slate-500 mt-1 shrink-0" />
                <p className="text-slate-300 text-sm italic leading-relaxed">
                  "{c.quote}"
                </p>
              </div>
              <button className="mt-5 inline-flex items-center gap-1 text-sm text-sgs-green hover:gap-2 transition-all">
                Ver case completo →
              </button>
            </motion.article>
          ))}
        </div>

        {/* Video testimonials */}
        <div className="mt-16">
          <h3 className="font-display text-white text-2xl font-bold mb-5 text-center">
            Depoimentos em vídeo
          </h3>
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 scrollbar-hide">
            {[
              { name: "Marina Alves", role: "CEO · Aurora Moda" },
              { name: "Bruno Costa", role: "CMO · Helix Saúde" },
              { name: "Carla Lima", role: "Founder · Vertex" },
              { name: "Diego Souza", role: "Head Growth · Pulse" },
              { name: "Renata Nunes", role: "CRO · Stratus" },
            ].map((p, i) => (
              <button
                key={i}
                className="snap-center shrink-0 w-[200px] aspect-[9/16] rounded-2xl relative overflow-hidden group"
                data-testid={`video-thumb-${i}`}
                style={{
                  background: `linear-gradient(135deg, hsl(${(i * 60) % 360},60%,18%), hsl(${(i * 60 + 40) % 360},60%,30%))`,
                }}
              >
                <div className="absolute inset-0 grid place-items-center">
                  <div className="w-12 h-12 rounded-full bg-white/90 grid place-items-center group-hover:scale-110 transition">
                    <Play className="w-5 h-5 text-[#0a0e1a] ml-0.5" />
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-left">
                  <div className="text-white font-semibold text-sm">{p.name}</div>
                  <div className="text-slate-300 text-xs">{p.role}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
