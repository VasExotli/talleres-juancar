import { X } from "lucide-react";
import { clientConfig } from "../data/clientConfig";

export type LegalDocType = "aviso" | "privacidad" | "cookies" | null;

interface LegalModalProps {
  doc: LegalDocType;
  onClose: () => void;
}

const TITLES: Record<Exclude<LegalDocType, null>, string> = {
  aviso: "Aviso Legal",
  privacidad: "Política de Privacidad",
  cookies: "Política de Cookies",
};

export function LegalModal({ doc, onClose }: LegalModalProps) {
  if (!doc) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 sm:p-7 text-slate-800 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <h3 id="legal-modal-title" className="text-xl font-bold text-slate-900">
            {TITLES[doc]}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana legal"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors duration-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
          {doc === "aviso" && (
            <>
              <p>
                En cumplimiento de la Ley 34/2002 (LSSI-CE), se informa de que este sitio web corresponde a{" "}
                <strong className="text-slate-900">{clientConfig.legal.legalEntity}</strong>, con domicilio en{" "}
                {clientConfig.address}, NIF/CIF {clientConfig.legal.nifPlaceholder} y teléfono de contacto{" "}
                <a href={clientConfig.phoneHref} className="text-orange-700 font-medium underline">
                  {clientConfig.phoneDisplay}
                </a>
                .
              </p>
              <p>
                Plantilla informativa pendiente de completar con los datos registrales definitivos antes de la publicación final.
              </p>
            </>
          )}

          {doc === "privacidad" && (
            <>
              <p>
                De acuerdo con el RGPD (UE) 2016/679 y la LOPDGDD, los datos facilitados voluntariamente por teléfono o WhatsApp se utilizarán únicamente para gestionar citas y presupuestos solicitados a{" "}
                <strong className="text-slate-900">{clientConfig.legal.legalEntity}</strong>.
              </p>
              <p>
                Puedes ejercer tus derechos de acceso, rectificación y supresión contactando en{" "}
                {clientConfig.address} o llamando al{" "}
                <a href={clientConfig.phoneHref} className="text-orange-700 font-medium underline">
                  {clientConfig.phoneDisplay}
                </a>
                .
              </p>
            </>
          )}

          {doc === "cookies" && (
            <>
              <p>
                Esta página web no utiliza cookies publicitarias ni de seguimiento propias. El mapa embebido de Google Maps puede cargar cookies técnicas de terceros al visualizarse.
              </p>
              <p>
                Puedes configurar o bloquear las cookies en cualquier momento desde los ajustes de tu navegador habitual.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-colors duration-200 cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
