import { X } from "lucide-react";
import { clientConfig } from "../data/clientConfig";

interface PreviewBannerProps {
  visible: boolean;
  onClose: () => void;
}

export function PreviewBanner({ visible, onClose }: PreviewBannerProps) {
  if (!visible) return null;

  return (
    <div className="bg-[#090D16] text-white text-xs py-2 px-4 border-b border-white/10">
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-3 relative pr-8">
        <p className="text-center leading-snug text-slate-300">
          Propuesta de diseño web preparada para{" "}
          <span className="font-semibold text-amber-400">
            {clientConfig.businessName}
          </span>{" "}
          · Vista previa interactiva
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar aviso de vista previa"
          className="absolute right-0 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-7 h-7 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors duration-200 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
