import {
  ArrowRight,
  CheckCircle2,
  CircleDot,
  ClipboardCheck,
  Cpu,
  Disc,
  Droplets,
  Wrench,
} from "lucide-react";
import {
  clientConfig,
  type BentoSpanKey,
  type ServiceIconKey,
} from "../data/clientConfig";
import { Reveal } from "./Reveal";

interface ServicesSectionProps {
  onSelectService: (serviceShortLabel: string) => void;
}

const SERVICE_ICONS: Record<ServiceIconKey, typeof Wrench> = {
  wrench: Wrench,
  "clipboard-check": ClipboardCheck,
  droplets: Droplets,
  disc: Disc,
  cpu: Cpu,
  "circle-dot": CircleDot,
};

const BENTO_SPAN_CLASSES: Record<BentoSpanKey, string> = {
  featured: "md:col-span-2 lg:col-span-7",
  side: "md:col-span-2 lg:col-span-5",
  third: "lg:col-span-4",
  wide: "md:col-span-2 lg:col-span-12",
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  function handleChooseService(serviceShortLabel: string) {
    onSelectService(serviceShortLabel);
    const el = document.getElementById("pedir-cita");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <section
      id="servicios"
      className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
              Servicios multimarca
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-slate-900">
              Servicios de mecánica y mantenimiento en {clientConfig.city}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Pulsa en cualquier especialidad para preseleccionarla en la tarjeta de cita rápida y escribirnos con todo listo.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {clientConfig.services.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon];
            const spanClass = BENTO_SPAN_CLASSES[service.span];
            const delayMs = (index % 3) * 60;

            if (service.featured) {
              return (
                <Reveal key={service.id} delayMs={delayMs} className={spanClass}>
                  <article className="h-full bg-[#111827] text-slate-50 border border-white/10 hover:border-amber-500/70 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="w-12 h-12 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/30 rounded-full px-3 py-1">
                          Más solicitado · {service.benefitTag}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold text-white">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-base text-slate-300 leading-relaxed">
                        {service.description}
                      </p>

                      {service.highlights && (
                        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {service.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-center gap-2 text-sm text-slate-200 bg-[#090D16]/70 border border-white/10 rounded-xl px-3 py-2"
                            >
                              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 pt-5 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => handleChooseService(service.shortLabel)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm px-5 min-h-[48px] transition-colors duration-200 cursor-pointer"
                      >
                        <span>Elegir para cita rápida</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            }

            if (service.span === "wide") {
              return (
                <Reveal key={service.id} delayMs={delayMs} className={spanClass}>
                  <article className="bg-white border border-slate-200 hover:border-amber-500 rounded-2xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-colors duration-200">
                    <div className="flex items-start gap-4 max-w-xl">
                      <div className="w-12 h-12 rounded-xl bg-[#090D16] text-amber-400 border border-slate-800 flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 rounded-full px-2.5 py-0.5">
                          {service.benefitTag}
                        </span>
                        <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                          {service.title}
                        </h3>
                        <p className="mt-1.5 text-base text-slate-600 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    {service.highlights && (
                      <div className="flex flex-wrap gap-2 lg:max-w-xs">
                        {service.highlights.map((spec) => (
                          <span
                            key={spec}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200 rounded-lg px-3 py-1.5"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                            <span>{spec}</span>
                          </span>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => handleChooseService(service.shortLabel)}
                      className="w-full lg:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-[#090D16] hover:bg-slate-800 text-white font-semibold text-sm px-5 min-h-[48px] transition-colors duration-200 cursor-pointer"
                    >
                      <span>Pedir cita neumáticos</span>
                      <ArrowRight className="w-4 h-4 text-amber-400" />
                    </button>
                  </article>
                </Reveal>
              );
            }

            return (
              <Reveal key={service.id} delayMs={delayMs} className={spanClass}>
                <article className="h-full bg-white border border-slate-200 hover:border-amber-500 rounded-2xl p-6 flex flex-col justify-between transition-colors duration-200">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#090D16] text-amber-400 border border-slate-800 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-full px-2.5 py-1 text-right">
                        {service.benefitTag}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg sm:text-xl font-bold text-slate-900">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-base text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleChooseService(service.shortLabel)}
                      className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-2 text-sm font-semibold text-slate-900 hover:text-amber-700 min-h-[44px] cursor-pointer transition-colors duration-200"
                    >
                      <span>Pedir cita para este servicio</span>
                      <ArrowRight className="w-4 h-4 text-amber-600" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
