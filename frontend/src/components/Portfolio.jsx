import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import ComingSoonModal from "./ComingSoonModal";
import { fadeInUp, staggerContainer, viewportOnce } from "../lib/animations";

const FILTERS = [
  "Todos",
  "Web",
  "Mobile",
  "Tráfego",
  "Automação",
  "Audiovisual",
  "Social",
];

const PROJECTS = [
  {
    title: "Angel Doces — Ecossistema Digital",
    cat: "Web",
    metric: "+312% vendas",
    color: "from-blue-500 via-cyan-400 to-pink-400",
  },
  {
    title: "Construfé — Funil B2B",
    cat: "Tráfego",
    metric: "+187% leads",
    color: "from-cyan-400 via-blue-500 to-indigo-600",
  },
  {
    title: "Top Show — Tráfego + Audiovisual",
    cat: "Audiovisual",
    metric: "+20% faturamento",
    color: "from-red-500 via-rose-500 to-blue-500",
  },
  {
    title: "Pulse — Bot WhatsApp + IA",
    cat: "Automação",
    metric: "-58% custo SDR",
    color: "from-amber-400 via-orange-500 to-red-500",
  },
  {
    title: "Vertex — Funil EdTech",
    cat: "Mobile",
    metric: "ROAS 7,4x",
    color: "from-violet-500 via-fuchsia-500 to-pink-500",
  },
  {
    title: "Forte — Editorial Social",
    cat: "Social",
    metric: "+42k seguidores",
    color: "from-cyan-400 via-blue-500 to-indigo-600",
  },
];

export default function Portfolio() {
  const [filter, setFilter] = useState("Todos");
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const filtered =
    filter === "Todos" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);

  return (
    <section
      id="projetos"
      className="section relative bg-[#0c1322]"
      data-testid="section-portfolio"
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
            <span className="w-1.5 h-1.5 rounded-full bg-sgs-blue" /> Portfólio
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="font-display mt-5 font-extrabold text-white tracking-tight"
            style={{ fontSize: "clamp(34px, 4.6vw, 60px)", lineHeight: 1.05 }}
          >
            Projetos que viraram{" "}
            <span className="text-gradient-static">resultado</span>.
          </motion.h2>
        </motion.div>

        <div className="mt-10 flex flex-wrap gap-2" data-testid="portfolio-filters">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              data-testid={`filter-${f.toLowerCase()}`}
              className={`px-4 py-2 rounded-full text-sm transition border ${
                filter === f
                  ? "bg-white text-[#0a0e1a] border-white"
                  : "border-white/15 text-slate-300 hover:bg-white/5"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filtered.map((p, i) => (
            <motion.button
              key={p.title}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 6) * 0.05 }}
              whileHover={{ y: -6 }}
              onClick={() => {
                setSelected(p);
                setOpen(true);
              }}
              className="group text-left rounded-2xl overflow-hidden border border-white/5 bg-[#0F1729]"
              data-testid={`project-${i}`}
            >
              <div
                className={`relative aspect-[4/3] bg-gradient-to-br ${p.color} overflow-hidden`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_60%)]" />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="font-display text-3xl font-extrabold text-white drop-shadow">
                    {p.title.split(" — ")[0]}
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition grid place-items-center">
                  <div className="opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#0a0e1a] font-semibold text-sm">
                    Ver projeto <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs uppercase tracking-wider text-slate-400">
                  {p.cat}
                </div>
                <div className="mt-1 font-display text-lg font-bold text-white">
                  {p.title}
                </div>
                <div className="mt-2 text-sm text-gradient-green font-mono font-semibold">
                  {p.metric}
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      <ComingSoonModal
        open={open}
        onClose={() => setOpen(false)}
        title={selected ? `${selected.title.split(" — ")[0]} · Em breve` : "Em breve"}
        subtitle="A página completa deste projeto está sendo finalizada. Em breve você verá imagens, processo e resultados detalhados aqui."
      />
    </section>
  );
}
