import { Clock, FileCheck2, ShieldCheck, UserCheck } from "lucide-react";
import { clientConfig, type ClientDifferentiator } from "../data/clientConfig";
import { Reveal } from "./Reveal";

const DIFFERENTIATOR_ICONS: Record<ClientDifferentiator["icon"], typeof FileCheck2> = {
  "file-check": FileCheck2,
  "user-check": UserCheck,
  clock: Clock,
  "shield-check": ShieldCheck,
};

export function WhyUsSection() {
  return (
    <section
      id="por-que-elegirnos"
      className="relative py-16 sm:py-20 lg:py-24 bg-[#090D16] text-slate-50 border-y border-white/10 scroll-mt-16 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-tech-grid pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Por qué elegirnos
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-white">
              Por qué los conductores de {clientConfig.city} confían en {clientConfig.businessName}
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              Trabajamos con presupuesto previo cerrado, recambios de primeras marcas y trato directo en el {clientConfig.neighborhood.toLowerCase()}.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {clientConfig.trustMetrics.map((metric, idx) => (
            <Reveal key={metric.label} delayMs={idx * 50}>
              <div className="h-full bg-[#111827] border border-white/10 rounded-2xl p-5 sm:p-6">
                <p className="font-display text-3xl sm:text-4xl font-bold text-amber-400 tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-2 font-display font-semibold text-base text-white">
                  {metric.label}
                </p>
                <p className="mt-1 text-sm text-slate-400 leading-relaxed">
                  {metric.sublabel}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {clientConfig.differentiators.map((item, idx) => {
            const Icon = DIFFERENTIATOR_ICONS[item.icon];
            return (
              <Reveal key={item.title} delayMs={idx * 50}>
                <div className="h-full bg-[#111827]/75 border border-white/10 hover:border-amber-500/40 rounded-2xl p-6 transition-colors duration-200">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
