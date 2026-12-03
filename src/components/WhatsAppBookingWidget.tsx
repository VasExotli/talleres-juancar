import { useState } from "react";
import { Calendar, Check, Clock, MessageCircle, Wrench } from "lucide-react";
import { buildWhatsAppUrl, clientConfig } from "../data/clientConfig";

interface WhatsAppBookingWidgetProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

export function WhatsAppBookingWidget({
  selectedService,
  onServiceChange,
}: WhatsAppBookingWidgetProps) {
  const [selectedDay, setSelectedDay] = useState<string>(clientConfig.booking.days[0]);
  const [selectedTimeId, setSelectedTimeId] = useState<"manana" | "tarde">("manana");
  const [carModel, setCarModel] = useState<string>("");

  const activeTimeSlot =
    clientConfig.booking.timeSlots.find((slot) => slot.id === selectedTimeId) ??
    clientConfig.booking.timeSlots[0];

  const cleanCarModel = carModel.trim();
  const composedMessage = [
    `Hola ${clientConfig.businessName}, me gustaría pedir cita sin compromiso.`,
    `• Servicio: ${selectedService}`,
    `• Día preferido: ${selectedDay}`,
    `• Horario preferido: ${activeTimeSlot.label} (${activeTimeSlot.hours})`,
    cleanCarModel ? `• Vehículo: ${cleanCarModel}` : null,
    "¿Tenéis hueco disponible?",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = buildWhatsAppUrl(
    clientConfig.whatsappNumber,
    composedMessage
  );

  return (
    <div
      id="pedir-cita"
      className="scroll-mt-24 bg-[#111827]/85 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-black/40"
    >
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-amber-500 via-amber-400/60 to-transparent"
      />

      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 rounded-full bg-[#25D366] shrink-0"
            />
            <h2 className="font-display text-lg sm:text-xl font-bold text-white">
              Diagnóstico y Cita Rápida
            </h2>
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/25 rounded-full px-2.5 py-1">
            Respuesta en el día
          </span>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 mb-2.5">
            <Wrench className="w-3.5 h-3.5 text-amber-400" />
            <span>1. Servicio que necesitas</span>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {clientConfig.services.map((service) => {
              const isSelected = selectedService === service.shortLabel;
              return (
                <button
                  key={service.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onServiceChange(service.shortLabel)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl text-left text-sm font-medium border transition-colors duration-200 flex items-center justify-between gap-2 cursor-pointer ${
                    isSelected
                      ? "bg-amber-500 border-amber-400 text-slate-950 font-semibold"
                      : "bg-[#090D16]/70 border-white/10 text-slate-200 hover:bg-slate-800/80 hover:border-white/25"
                  }`}
                >
                  <span className="truncate">{service.shortLabel}</span>
                  {isSelected && <Check className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 mb-2.5">
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            <span>2. Día preferido</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {clientConfig.booking.days.map((day) => {
              const isSelected = selectedDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedDay(day)}
                  className={`min-h-[44px] px-3 rounded-lg text-xs sm:text-sm font-medium border transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-amber-500 border-amber-400 text-slate-950 font-semibold"
                      : "bg-[#090D16]/70 border-white/10 text-slate-200 hover:bg-slate-800/80 hover:border-white/25"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 mb-2">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>3. Franja horaria</span>
            </p>
            <div className="grid grid-cols-2 gap-2">
              {clientConfig.booking.timeSlots.map((slot) => {
                const isSelected = selectedTimeId === slot.id;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedTimeId(slot.id)}
                    className={`min-h-[44px] px-2.5 py-2 rounded-xl text-left border transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-amber-500 border-amber-400 text-slate-950"
                        : "bg-[#090D16]/70 border-white/10 text-slate-200 hover:bg-slate-800/80 hover:border-white/25"
                    }`}
                  >
                    <span className="block text-sm font-semibold leading-tight">
                      {slot.label}
                    </span>
                    <span
                      className={`block text-[11px] mt-0.5 tabular-nums ${
                        isSelected ? "text-slate-900 font-medium" : "text-slate-400"
                      }`}
                    >
                      {slot.hours}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="car-model-input"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
            >
              4. Modelo de coche (opcional)
            </label>
            <input
              id="car-model-input"
              type="text"
              value={carModel}
              onChange={(event) => setCarModel(event.target.value)}
              placeholder="Ej. Seat León 2019"
              className="w-full min-h-[44px] rounded-xl bg-[#090D16]/80 border border-white/15 px-3.5 py-2 text-base sm:text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        <div className="rounded-xl bg-[#090D16]/80 border border-white/10 px-3.5 py-2.5 text-xs text-slate-300 leading-relaxed whitespace-pre-line">
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Mensaje listo para WhatsApp
          </span>
          {composedMessage}
        </div>

        <div className="space-y-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 font-semibold text-base px-5 min-h-[52px] transition-colors duration-200"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Pedir cita por WhatsApp</span>
          </a>
          <p className="text-[11px] text-slate-400 text-center">
            Sin compromiso · Presupuesto previo antes de reparar
          </p>
        </div>
      </div>
    </div>
  );
}
