import { MapPin, Phone, Wrench } from "lucide-react";
import { clientConfig } from "../data/clientConfig";
import type { LegalDocType } from "./LegalModal";

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#090D16] text-slate-300 border-t border-white/10 pt-14 pb-24 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-amber-500 text-slate-950">
                <Wrench className="w-4 h-4" />
              </span>
              <span className="font-display font-bold text-lg text-white">
                {clientConfig.businessName}
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              {clientConfig.legal.tagline}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              NIF / CIF: {clientConfig.legal.nifPlaceholder}
            </p>
          </div>

          <div>
            <h3 className="font-display font-semibold text-base text-white">
              Contacto y ubicación
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{clientConfig.address}</span>
              </li>
              <li>
                <a
                  href={clientConfig.phoneHref}
                  className="inline-flex items-center gap-2 text-slate-200 hover:text-amber-400 transition-colors duration-200 min-h-[44px] sm:min-h-0 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{clientConfig.phoneDisplay}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-base text-white">
              Información legal
            </h3>
            <ul className="mt-3 flex flex-col gap-1 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal("aviso")}
                  className="text-slate-300 hover:text-amber-400 transition-colors duration-200 py-1.5 min-h-[44px] sm:min-h-0 text-left cursor-pointer"
                >
                  Aviso Legal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal("privacidad")}
                  className="text-slate-300 hover:text-amber-400 transition-colors duration-200 py-1.5 min-h-[44px] sm:min-h-0 text-left cursor-pointer"
                >
                  Política de Privacidad
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal("cookies")}
                  className="text-slate-300 hover:text-amber-400 transition-colors duration-200 py-1.5 min-h-[44px] sm:min-h-0 text-left cursor-pointer"
                >
                  Política de Cookies
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {currentYear} {clientConfig.legal.legalEntity}. Todos los derechos reservados.
          </p>
          <p>{clientConfig.city} · España</p>
        </div>
      </div>
    </footer>
  );
}
