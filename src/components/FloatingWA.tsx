import { MessageCircle, PhoneCall } from 'lucide-react';
import { getWhatsAppLink } from '../config';

export default function FloatingWA() {
  const waLink = getWhatsAppLink("Halo Tunas Bunga Taman, saya ingin konsultasi mengenai pembuatan taman rumah.");

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 group">
      
      {/* Visual tooltip bubble */}
      <div className="absolute right-16 bottom-2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none transform translate-x-2 group-hover:translate-x-0">
        <div className="bg-slate-900/95 backdrop-blur-sm text-white text-[11px] font-bold px-3.5 py-1.5 rounded-xl shadow-lg border border-slate-800 whitespace-nowrap flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          Hubungi Tukang Taman (Online)
        </div>
      </div>

      {/* Pulsing ring indicator */}
      <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-25 scale-110 pointer-events-none" />

      {/* Main floating action button */}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-14 h-14 sm:w-16 sm:h-16 bg-emerald-500 hover:bg-emerald-650 text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-emerald-200/50 hover:scale-105 active:scale-95 transition-all duration-300 pointer-events-auto"
        id="floating-wa-button"
        aria-label="Tanya via WhatsApp"
      >
        <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 fill-white/15" />
      </a>
    </div>
  );
}
