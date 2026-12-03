import { ArrowUp, Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, clientConfig } from "../data/clientConfig";
import { Reveal } from "./Reveal";

export function LocationSection() {
  const whatsappHref = buildWhatsAppUrl(
    clientConfig.whatsappNumber,
    clientConfig.whatsappMessage
  );

  return (
    <section
      id="ubicacion"
      className="py-16 sm:py-20 lg:py-24 bg-white border-t border-slate-200 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                Ubicación y contacto
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-slate-900">
                Dónde estamos en {clientConfig.city}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                En {clientConfig.address} ({clientConfig.neighborhood.toLowerCase()}), con acceso rápido desde la Circular y el centro.
              </p>
            </div>

            <a
              href="#pedir-cita"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-800 hover:text-amber-900 min-h-[44px] shrink-0"
            >
              <span>Configurar cita por WhatsApp</span>
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <Reveal>
            <div className="h-full bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#090D16] text-amber-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Dirección del taller
                    </h3>
                    <p className="mt-1 text-base text-slate-700">
                      {clientConfig.address}
                    </p>
                    <p className="text-sm text-slate-500">
                      {clientConfig.neighborhood}
                    </p>
                    <a
                      href={clientConfig.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-800 hover:text-amber-900 min-h-[44px]"
                    >
                      <span>Cómo llegar en Google Maps</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-5 border-t border-slate-200">
                  <div className="w-10 h-10 rounded-xl bg-[#090D16] text-amber-400 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Horario de apertura
                    </h3>
                    <dl className="mt-2 space-y-1.5 text-base">
                      {clientConfig.openingHours.map((row) => (
                        <div
                          key={row.days}
                          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5"
                        >
                          <dt className="font-medium text-slate-800">{row.days}</dt>
                          <dd className="text-slate-600 tabular-nums">{row.hours}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                      {clientConfig.hoursNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
                <a
                  href={clientConfig.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#090D16] hover:bg-slate-800 text-white font-semibold text-base px-4 min-h-[50px] transition-colors duration-200 tabular-nums"
                >
                  <Phone className="w-5 h-5 text-amber-400" />
                  <span>{clientConfig.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] hover:bg-[#0F766E] text-white font-semibold text-base px-4 min-h-[50px] transition-colors duration-200"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp directo</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="h-full aspect-[4/3] lg:aspect-auto lg:min-h-[380px] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              {/* Sustituir src en clientConfig.googleMapsEmbedUrl por el iframe oficial de Google Business Profile del cliente */}
              <iframe
                src={clientConfig.googleMapsEmbedUrl}
                title={`Mapa de ubicación de ${clientConfig.businessName} en ${clientConfig.city}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 min-h-[280px]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
