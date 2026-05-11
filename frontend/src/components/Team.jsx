import { motion } from "framer-motion";
import { Linkedin, Instagram } from "lucide-react";
import { fadeInUp, staggerContainer, viewportOnce } from "../lib/animations";

// Placeholders — substituir por fotos reais quando o cliente fornecer.
const MEMBERS = [
  {
    name: "Em breve",
    role: "CEO & Estrategista-chefe",
    initials: "SG",
    color: "from-blue-500 to-purple-500",
  },
  {
    name: "Em breve",
    role: "Head de Tráfego Digital",
    initials: "TD",
    color: "from-emerald-400 to-cyan-500",
  },
  {
    name: "Em breve",
    role: "Head de Tecnologia",
    initials: "TC",
    color: "from-violet-500 to-pink-500",
  },
  {
    name: "Em breve",
    role: "Head de Audiovisual",
    initials: "AV",
    color: "from-rose-500 to-orange-500",
  },
  {
    name: "Em breve",
    role: "Head de Social Media",
    initials: "SM",
    color: "from-cyan-400 to-blue-500",
  },
  {
    name: "Em breve",
    role: "Customer Success Lead",
    initials: "CS",
    color: "from-amber-400 to-pink-500",
  },
];

export default function Team() {
  return (
    <section id="equipe" className="section relative" data-testid="section-team">
      <div className="container-x">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-3xl"
        >
          <motion.span variants={fadeInUp} className="eyebrow">
            <span className="w-1.5 h-1.5 rounded-full bg-sgs-magenta" /> Time SGS
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="font-display mt-5 font-extrabold text-white tracking-tight"
            style={{ fontSize: "clamp(34px, 4.6vw, 60px)", lineHeight: 1.05 }}
          >
            Especialistas que tocam{" "}
            <span className="text-gradient-static">seu projeto</span>.
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-5 text-slate-300 text-lg max-w-xl"
          >
            Cada cliente da SGS tem um squad dedicado com líderes seniores em
            cada pilar do método.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {MEMBERS.map((m, i) => (
            <motion.article
              key={i}
              variants={fadeInUp}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="rounded-2xl border border-white/5 bg-[#0F1729] overflow-hidden group"
              data-testid={`team-${i}`}
            >
              <div
                className={`relative aspect-[4/3] bg-gradient-to-br ${m.color} overflow-hidden`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_60%)]" />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="font-display text-6xl font-extrabold text-white/95 drop-shadow group-hover:scale-110 transition-transform duration-500">
                    {m.initials}
                  </div>
                </div>
                <div className="absolute inset-0 ring-0 group-hover:ring-1 ring-white/20 transition" />
              </div>
              <div className="p-5">
                <div className="font-display text-lg font-bold text-white">
                  {m.name}
                </div>
                <div className="text-sm text-slate-400">{m.role}</div>
                <div className="mt-3 flex items-center gap-2">
                  <a
                    href="#"
                    aria-label="LinkedIn"
                    className="w-8 h-8 rounded-full border border-white/10 grid place-items-center text-slate-300 hover:bg-white/5 hover:text-white transition"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="#"
                    aria-label="Instagram"
                    className="w-8 h-8 rounded-full border border-white/10 grid place-items-center text-slate-300 hover:bg-white/5 hover:text-white transition"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
