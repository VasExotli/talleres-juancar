import { useState } from "react";
import { Menu, Phone, Wrench, X } from "lucide-react";
import { clientConfig } from "../data/clientConfig";

const NAV_LINKS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Por qué elegirnos", href: "#por-que-elegirnos" },
  { label: "Reseñas", href: "#resenas" },
  { label: "Ubicación", href: "#ubicacion" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#090D16]/80 backdrop-blur-md border-b border-white/10 text-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#"
          className="flex items-center gap-2.5 min-h-[44px] shrink-0 group"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-amber-500 text-slate-950 border border-amber-400/50 shrink-0">
            <Wrench className="w-5 h-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display font-bold text-base sm:text-lg text-white tracking-tight">
              {clientConfig.businessName}
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-slate-400 mt-0.5 tabular-nums">
              {clientConfig.city} · 47005
            </span>
          </span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200 py-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={clientConfig.phoneHref}
            className="hidden lg:inline-flex items-center gap-1.5 text-sm font-medium text-slate-200 hover:text-amber-400 transition-colors duration-200 min-h-[44px] px-2 tabular-nums"
          >
            <Phone className="w-4 h-4 text-amber-400" />
            <span>{clientConfig.phoneDisplay}</span>
          </a>
          <a
            href="#pedir-cita"
            className="inline-flex items-center justify-center rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm px-4 min-h-[44px] transition-colors duration-200"
          >
            {clientConfig.primaryCtaLabel}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-white/15 bg-[#111827] text-slate-100 hover:bg-slate-800 transition-colors duration-200 cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#090D16]/95 backdrop-blur-md px-4 py-4">
          <nav
            aria-label="Navegación móvil"
            className="flex flex-col gap-1"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[48px] flex items-center px-3 rounded-lg text-base font-medium text-slate-200 hover:bg-white/5 hover:text-white transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 pt-3 border-t border-white/10 flex flex-col gap-2.5">
            <a
              href={clientConfig.phoneHref}
              onClick={() => setMobileOpen(false)}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#111827] text-slate-100 hover:bg-slate-800 font-semibold text-base px-4 tabular-nums"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Llamar al {clientConfig.phoneDisplay}</span>
            </a>
            <a
              href="#pedir-cita"
              onClick={() => setMobileOpen(false)}
              className="min-h-[48px] inline-flex items-center justify-center rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-base px-4"
            >
              {clientConfig.primaryCtaLabel}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
