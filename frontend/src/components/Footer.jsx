import {
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";
import SgsLogo from "./SgsLogo";

const SERVICES = [
  "Desenvolvimento Web",
  "Aplicativos Mobile",
  "Gestão de Tráfego",
  "Automação Empresarial",
  "Audiovisual",
  "Social Media",
];
const COMPANY = ["Sobre", "Método", "Cases", "Carreiras", "Blog"];

export default function Footer() {
  return (
    <footer
      className="relative pt-16 pb-10 bg-[#0a1020] border-t border-white/5"
      data-testid="footer"
    >
      <div
        aria-hidden
        className="absolute top-0 inset-x-0 h-[1px]"
        style={{ background: "var(--gradient-signature)", opacity: 0.5 }}
      />
      <div className="container-x grid lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-10">
        <div>
          <div className="flex items-center gap-3">
            <SgsLogo size={40} />
            <span className="font-display font-extrabold text-white text-lg">
              Sanches Group System
            </span>
          </div>
          <p className="mt-4 text-slate-400 max-w-sm">
            Códigos que escalam negócios. Soluções digitais corporativas para o
            crescimento mensurável.
          </p>
          <div className="mt-5 flex items-center gap-2">
            {[Instagram, Linkedin, Youtube, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Rede social"
                className="w-9 h-9 grid place-items-center rounded-full border border-white/10 text-slate-300 hover:bg-white/5 hover:text-white transition"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wider text-slate-500 mb-4">
            Serviços
          </div>
          <ul className="space-y-2">
            {SERVICES.map((s) => (
              <li key={s}>
                <a
                  href="#servicos"
                  className="text-slate-300 hover:text-white transition"
                >
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-slate-500 mb-4">
            Empresa
          </div>
          <ul className="space-y-2">
            {COMPANY.map((s) => (
              <li key={s}>
                <a href="#" className="text-slate-300 hover:text-white transition">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wider text-slate-500 mb-4">
            Contato
          </div>
          <ul className="space-y-3 text-slate-300 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-sgs-blue mt-0.5" /> São Paulo · SP
              · Brasil
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-sgs-blue" /> +55 (11) 99999-9999
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-sgs-blue" /> contato@sanchesgroup.com
            </li>
          </ul>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-5 flex items-center gap-2"
          >
            <input
              type="email"
              placeholder="Receber novidades"
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-white/30"
            />
            <button
              type="submit"
              className="w-10 h-10 rounded-full bg-sgs-green text-[#04231b] grid place-items-center hover:scale-105 transition"
              aria-label="Inscrever na newsletter"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      <div className="container-x mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <div>
          © {new Date().getFullYear()} Sanches Group System · CNPJ
          00.000.000/0001-00
        </div>
        <div className="flex items-center gap-5">
          <a href="#" className="hover:text-white transition">
            Política de Privacidade
          </a>
          <a href="#" className="hover:text-white transition">
            Termos de Uso
          </a>
        </div>
      </div>
    </footer>
  );
}
