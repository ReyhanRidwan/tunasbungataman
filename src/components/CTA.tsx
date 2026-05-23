import { PhoneCall, MessageSquareCode, ShieldCheck, FileCheck2, Sparkle } from 'lucide-react';
import { getWhatsAppLink } from '../config';

export default function CTA() {
  const customWALink = getWhatsAppLink("Halo Tunas Bunga Taman, saya ingin konsultasi free survey lokasi untuk pembuatan taman rumah.");

  return (
    <section className="relative py-28 bg-emerald-950 overflow-hidden">
      {/* Decorative premium elements for authentic feel */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#047857,transparent_50%)] opacity-30" />
      <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-800/20 rounded-full blur-3xl" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white space-y-8">
        
        {/* Decorative Badge */}
        <div className="inline-flex items-center gap-2 bg-emerald-900/40 border border-emerald-500/30 px-4 py-1.5 rounded-full">
          <Sparkle className="w-4.5 h-4.5 text-emerald-400 fill-emerald-100" />
          <span className="text-xs font-black uppercase tracking-widest text-emerald-300">
            Penawaran Hari Ini • Jadwal Terbatas
          </span>
        </div>

        {/* Closing Main Typography */}
        <div className="space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif tracking-tight leading-tight">
            Wujudkan Taman Impian Anda Sekarang
          </h2>
          <p className="text-emerald-100 text-sm sm:text-base lg:text-lg leading-relaxed font-light">
            Jangan biarkan halaman rumah Anda gersang tanpa makna. Konsultasikan rancangan taman, kolam hias, atau vertical garden idaman Anda bersama <strong className="font-extrabold text-emerald-400">tunasbungataman</strong>. Kami siap mengubahnya menjadi oase asri yang menyejukkan.
          </p>
        </div>

        {/* Huge Call to Action Button */}
        <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href={customWALink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-base sm:text-lg px-8 py-4 rounded-2xl shadow-xl shadow-emerald-950/50 hover:shadow-emerald-500/30 hover:-translate-y-1 transition-all"
            id="cta-wa-btn"
          >
            <MessageSquareCode className="w-6 h-6 animate-bounce" />
            Chat WhatsApp Sekarang
          </a>
          
          <a
            href="tel:+6282123456789" // Just a dummy tel reference
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-extrabold text-sm sm:text-base px-6 py-4 rounded-2xl transition-all"
          >
            <PhoneCall className="w-4.5 h-4.5" />
            Hubungi via Panggilan Langsung
          </a>
        </div>

        {/* Assurance grid under button */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 max-w-3xl mx-auto divide-y sm:divide-y-0 sm:divide-x divide-emerald-800 text-xs text-emerald-200">
          <div className="flex flex-col items-center gap-1 py-3 sm:py-0">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <span className="font-bold">GARANSI HIDUP VEGETASI</span>
            <span className="text-[10px] text-emerald-300">Setiap tanaman digaransi ganti baru</span>
          </div>
          <div className="flex flex-col items-center gap-1 py-3 sm:py-0">
            <FileCheck2 className="w-6 h-6 text-emerald-400" />
            <span className="font-bold">RAB TRANSMUTABLE</span>
            <span className="text-[10px] text-emerald-300">Transparan terperinci tanpa biaya siluman</span>
          </div>
          <div className="flex flex-col items-center gap-1 py-3 sm:py-0">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <span className="font-bold">100% BEBAS BIAYA SURVEY</span>
            <span className="text-[10px] text-emerald-300">Gratis biaya bensin, survey & hitung budget</span>
          </div>
        </div>

      </div>
    </section>
  );
}
