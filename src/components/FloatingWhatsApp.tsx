import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, clientConfig } from "../data/clientConfig";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    clientConfig.whatsappNumber,
    clientConfig.whatsappMessage
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contactar con ${clientConfig.businessName} por WhatsApp`}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 font-semibold text-sm px-4 py-3 min-h-[52px] shadow-xl shadow-black/30 border border-emerald-700/20 transition-colors duration-200"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
