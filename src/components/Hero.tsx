import { Clock, MapPin, MessageCircle, Phone, ShieldCheck, Star } from "lucide-react";
import { buildWhatsAppUrl, clientConfig } from "../data/clientConfig";
import { WhatsAppBookingWidget } from "./WhatsAppBookingWidget";

interface HeroProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

export function Hero({ selectedService, onServiceChange }: HeroProps) {
  const filledStars = Math.round(clientConfig.googleRatingValue);
  const preItvWhatsappUrl = buildWhatsAppUrl(
    clientConfig.whatsappNumber,
    clientConfig.preItvWhatsappMessage
  );

  return (
    <section className="relative bg-[#090D16] text-slate-50 py-12 sm:py-16 lg:py-20 border-b border-white/10 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-tech-grid pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#090D16]/20 via-transparent to-[#090D16] pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="#resenas"
              className="inline-flex items-center gap-2 rounded-full bg-[#111827] border border-white/10 px-3.5 py-1.5 text-sm text-slate-200 hover:border-amber-500/60 transition-colors duration-200"
            >
              <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-3.5 h-3.5 ${
                      idx < filledStars
                        ? "fill-amber-400 text-amber-400"
                        : "text-slate-500"
                    }`}
                  />
                ))}
              </span>
              <span className="font-semibold text-white tabular-nums">
                {clientConfig.googleRating} ★ en Google
              </span>
              <span className="text-slate-500">·</span>
              <span className="text-slate-300 tabular-nums">
                {clientConfig.reviewCount} reseñas
              </span>
            </a>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#111827] border border-white/10 px-3 py-1.5 text-xs font-medium text-amber-400">
              <MapPin className="w-3.5 h-3.5" />
              <span>{clientConfig.neighborhood}</span>
            </span>
          </div>

          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-white leading-[1.06] tracking-tight">
            {clientConfig.headline}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
            {clientConfig.subheadline}
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3.5">
            <a
              href={preItvWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-base px-5 min-h-[52px] transition-colors duration-200"
            >
              <MessageCircle className="w-5 h-5 shrink-0" />
              <span>Pedir cita Pre-ITV por WhatsApp</span>
            </a>

            <a
              href={clientConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#111827] hover:bg-slate-800 border border-white/15 text-white font-semibold text-base px-5 min-h-[52px] transition-colors duration-200 tabular-nums"
            >
              <Phone className="w-5 h-5 text-amber-400 shrink-0" />
              <span>{clientConfig.phoneDisplay}</span>
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white tabular-nums">
                  08:30–14:00 · 16:00–20:00
                </p>
                <p className="text-xs text-slate-400">Lunes a viernes</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Presupuesto previo
                </p>
                <p className="text-xs text-slate-400">Cerrado y sin compromiso</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white">
                  C/ Nicasio Pérez, 7
                </p>
                <p className="text-xs text-slate-400">47005 Valladolid</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <WhatsAppBookingWidget
            selectedService={selectedService}
            onServiceChange={onServiceChange}
          />
        </div>
      </div>
    </section>
  );
}
