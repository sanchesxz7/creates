import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "./CountUp";
import { fadeInUp, staggerContainer, viewportOnce } from "../lib/animations";

const MONTHS = [
  "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
  "Jul", "Ago", "Set", "Out", "Nov", "Dez",
];

// Crescimento médio dos clientes (índice 100 = baseline)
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
  const [ref, inView] = useInView({ threshold: 0.4 });
  const pts = useMemo(() => buildPath(VALUES, W, H, PAD), []);
  const [revealed, setRevealed] = useState(0); // quantos pontos foram revelados

  useEffect(() => {
    if (!inView) return;
    setRevealed(0);
    let i = 0;
    // Animação total de ~5s: 5000ms / 12 pontos ≈ 416ms entre cada ponto
    const INTERVAL = Math.round(5000 / VALUES.length);
    const id = setInterval(() => {
      i += 1;
      setRevealed(i);
      if (i >= VALUES.length) clearInterval(id);
    }, INTERVAL);
    return () => clearInterval(id);
  }, [inView]);

  // visible points/segments based on `revealed`
  const visiblePts = pts.slice(0, revealed);
  const baselineY = H - PAD.bottom;

  const dPath = visiblePts.length
    ? visiblePts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ")
    : "";
  const lastPt = visiblePts[visiblePts.length - 1];
  const areaPath =
    visiblePts.length > 1
      ? `${dPath} L ${lastPt.x} ${baselineY} L ${visiblePts[0].x} ${baselineY} Z`
      : "";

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

  // Build colored segments (visible only)
  const segments = [];
  for (let i = 0; i < visiblePts.length - 1; i += 1) {
    const p = visiblePts[i];
    const next = visiblePts[i + 1];
    segments.push({ p, next, up: next.v >= p.v, idx: i });
  }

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
                <linearGradient id="chart-area" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#10D981" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#10D981" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Y grid */}
              {yTicks.map((t, i) => (
                <g key={`y-${i}`}>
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
                    fill="#475569"
                    fontSize="10"
                    fontFamily="JetBrains Mono"
                  >
                    {t.v}
                  </text>
                </g>
              ))}

              {/* Baseline */}
              <line
                x1={PAD.left}
                x2={W - PAD.right}
                y1={baselineY}
                y2={baselineY}
                stroke="rgba(148,163,184,0.18)"
              />

              {/* Animated area */}
              {areaPath && (
                <path
                  d={areaPath}
                  fill="url(#chart-area)"
                  style={{ transition: "opacity .3s ease" }}
                />
              )}

              {/* Colored segments (per up/down) — cada segmento desenha-se em ~380ms */}
              {segments.map((s) => (
                <motion.line
                  key={s.idx}
                  x1={s.p.x}
                  y1={s.p.y}
                  x2={s.next.x}
                  y2={s.next.y}
                  stroke={s.up ? "#10D981" : "#F43F5E"}
                  strokeWidth={s.up ? 3 : 3.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.38, ease: [0.65, 0, 0.35, 1] }}
                  style={{
                    filter: s.up
                      ? "drop-shadow(0 0 6px rgba(16,217,129,0.35))"
                      : "drop-shadow(0 0 6px rgba(244,63,94,0.35))",
                  }}
                />
              ))}

              {/* Points */}
              {visiblePts.map((p, i) => (
                <g key={`pt-${i}`}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={5}
                    fill="#0a0e1a"
                    stroke={
                      i === 0
                        ? "#10D981"
                        : visiblePts[i].v >= visiblePts[i - 1].v
                          ? "#10D981"
                          : "#F43F5E"
                    }
                    strokeWidth="2"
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

              {/* X labels — só aparecem conforme `revealed` */}
              {pts.map((p, i) => (
                <text
                  key={`x-${i}`}
                  x={p.x}
                  y={H - PAD.bottom + 22}
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="11"
                  fontFamily="Inter"
                  style={{
                    opacity: i < revealed ? 1 : 0,
                    transition: "opacity .35s ease",
                  }}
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
