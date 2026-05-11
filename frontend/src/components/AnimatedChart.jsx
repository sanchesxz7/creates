import { useMemo } from "react";
import { motion } from "framer-motion";
import { useInView } from "./CountUp";
import { fadeInUp, staggerContainer, viewportOnce } from "../lib/animations";

const MONTHS = [
  "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
  "Jul", "Ago", "Set", "Out", "Nov", "Dez",
];

// Dados ilustrativos do crescimento médio de clientes (índice 100 = baseline)
const VALUES = [100, 112, 108, 124, 138, 132, 156, 174, 168, 192, 220, 248];

const W = 1100;
const H = 360;
const PAD = { top: 30, right: 40, bottom: 50, left: 60 };

function buildPath(values, w, h, padding) {
  const innerW = w - padding.left - padding.right;
  const innerH = h - padding.top - padding.bottom;
  const max = Math.max(...values) * 1.05;
  const min = Math.min(...values) * 0.95;
  const stepX = innerW / (values.length - 1);
  return values.map((v, i) => {
    const x = padding.left + i * stepX;
    const y = padding.top + innerH - ((v - min) / (max - min)) * innerH;
    return { x, y, v };
  });
}

export default function AnimatedChart() {
  const [ref, inView] = useInView({ threshold: 0.25 });
  const pts = useMemo(() => buildPath(VALUES, W, H, PAD), []);
  const dPath = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaPath = `${dPath} L ${pts[pts.length - 1].x} ${H - PAD.bottom} L ${pts[0].x} ${H - PAD.bottom} Z`;

  // Build per-segment colored polylines for up/down indication
  const segments = pts.slice(0, -1).map((p, i) => {
    const next = pts[i + 1];
    const up = next.v >= p.v;
    return { p, next, up };
  });

  // y-axis ticks
  const max = Math.max(...VALUES) * 1.05;
  const min = Math.min(...VALUES) * 0.95;
  const ticks = 4;
  const yTicks = Array.from({ length: ticks + 1 }, (_, i) => {
    const v = min + (i / ticks) * (max - min);
    const y =
      PAD.top + (H - PAD.top - PAD.bottom) * (1 - (v - min) / (max - min));
    return { v: Math.round(v), y };
  });

  return (
    <section
      id="grafico"
      ref={ref}
      className="section relative"
      data-testid="section-chart"
    >
      <div className="container-x">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-3xl"
        >
          <motion.span variants={fadeInUp} className="eyebrow">
            <span className="w-1.5 h-1.5 rounded-full bg-sgs-green" /> Performance média
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="font-display mt-5 font-extrabold text-white tracking-tight"
            style={{ fontSize: "clamp(34px, 4.6vw, 60px)", lineHeight: 1.05 }}
          >
            12 meses de{" "}
            <span className="text-gradient-static">crescimento real</span>.
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-5 text-slate-300 text-lg max-w-xl"
          >
            Índice médio de performance dos clientes que aplicam o método SGS.
            Base 100 em Janeiro.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7 }}
          className="mt-12 glass-card rounded-3xl p-4 sm:p-7"
        >
          <div className="overflow-x-auto">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="w-full h-[300px] sm:h-[400px] min-w-[680px]"
              role="img"
              aria-label="Gráfico de performance dos clientes ao longo dos 12 meses"
            >
              <defs>
                <linearGradient id="chart-line" x1="0" x2="1">
                  <stop offset="0%" stopColor="#10D981" />
                  <stop offset="50%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
                <linearGradient id="chart-area" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#10D981" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#10D981" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Y grid */}
              {yTicks.map((t, i) => (
                <g key={i}>
                  <line
                    x1={PAD.left}
                    x2={W - PAD.right}
                    y1={t.y}
                    y2={t.y}
                    stroke="rgba(148,163,184,0.12)"
                    strokeDasharray="3 5"
                  />
                  <text
                    x={PAD.left - 12}
                    y={t.y + 4}
                    textAnchor="end"
                    fill="#64748b"
                    fontSize="11"
                    fontFamily="JetBrains Mono"
                  >
                    {t.v}
                  </text>
                </g>
              ))}

              {/* Area */}
              <motion.path
                d={areaPath}
                fill="url(#chart-area)"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 1.2, delay: 1.2 }}
              />

              {/* Base smooth line */}
              <motion.path
                d={dPath}
                fill="none"
                stroke="url(#chart-line)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Per-segment colored overlays (green up, red down) */}
              {segments.map((s, i) => (
                <motion.line
                  key={i}
                  x1={s.p.x}
                  y1={s.p.y}
                  x2={s.next.x}
                  y2={s.next.y}
                  stroke={s.up ? "#10D981" : "#F43F5E"}
                  strokeWidth={s.up ? 2.5 : 3}
                  strokeLinecap="round"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: s.up ? 0.85 : 1 } : {}}
                  transition={{ delay: 2.2 + i * 0.05, duration: 0.4 }}
                />
              ))}

              {/* Points with hover tooltips */}
              {pts.map((p, i) => (
                <g key={i} className="group">
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={5}
                    fill="#0a0e1a"
                    stroke="#10D981"
                    strokeWidth="2"
                    className="cursor-pointer"
                  />
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={16}
                    fill="transparent"
                    className="cursor-pointer pointer-events-auto"
                  >
                    <title>
                      {MONTHS[i]} — índice {p.v}
                    </title>
                  </circle>
                </g>
              ))}

              {/* X labels */}
              {pts.map((p, i) => (
                <text
                  key={`x-${i}`}
                  x={p.x}
                  y={H - PAD.bottom + 22}
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="12"
                  fontFamily="Inter"
                >
                  {MONTHS[i]}
                </text>
              ))}
            </svg>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#10D981]" />
              Subida (mês positivo)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#F43F5E]" />
              Queda (mês ajustado)
            </span>
            <span className="ml-auto font-mono text-white">
              ▲ +148% em 12 meses
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
