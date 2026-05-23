import { MapPin, Phone, Instagram, ShieldCheck, Mail, ArrowRight, CornerDownRight } from 'lucide-react';
import { SOCIAL_LINKS, getWhatsAppLink } from '../config';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 text-sm border-t border-slate-800">
      
      {/* Upper Footer: Logo + Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-14">
          
          {/* Logo, name & details */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#beranda" className="flex items-center gap-3">
              <img 
                src="https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1779518938/tunasbungataman_1_ohofav.jpg" 
                alt="Tunas Bunga Taman Logo" 
                className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500 shadow-md"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col text-left">
                <span className="text-xl font-black text-white tracking-tight">
                  tunasbungataman
                </span>
                <span className="text-[10px] tracking-widest uppercase font-bold text-emerald-400">
                  Landscape & Garden Designer
                </span>
              </div>
            </a>
            
            <p className="text-slate-400 leading-relaxed text-xs sm:text-sm">
              Penyedia layanan <span className="font-semibold text-white">jasa taman</span>, <span className="font-semibold text-white">tukang taman</span>, dan <span className="font-semibold text-white">jasa landscape</span> profesional untuk pembuatan taman rumah minimalist, taman tropis, taman kering, vertical garden, kolam koi hias artistik, dan hardscape di wilayah Jabodetabek dan Jawa Barat.
            </p>

            {/* Social media links list */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href={SOCIAL_LINKS.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 text-slate-300 hover:bg-emerald-600 hover:text-white rounded-xl flex items-center justify-center transition-all cursor-pointer"
                aria-label="Instagram Tunas Bunga Taman"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href={getWhatsAppLink()} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 text-slate-300 hover:bg-emerald-600 hover:text-white rounded-xl flex items-center justify-center transition-all cursor-pointer"
                aria-label="WhatsApp Tunas Bunga Taman"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Service categories */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-emerald-500 pl-3">
              Layanan Utama
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {[
                { label: "🌿 Taman Minimalis", href: "#layanan" },
                { label: "🌴 Taman Tropis Resort", href: "#layanan" },
                { label: "🧱 Taman Kering (Zen)", href: "#layanan" },
                { label: "🌱 Vertical Garden Dinding", href: "#layanan" },
                { label: "💧 Kolam Ikan Koi Artistik", href: "#layanan" },
                { label: "🪵 Gazebo Kayu Kelapa", href: "#layanan" }
              ].map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="hover:text-emerald-400 transition-colors flex items-center gap-1 group">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500">→</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Wilayah Layanan */}
          <div className="lg:col-span-2 space-y-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-emerald-500 pl-3">
              Wilayah Layanan
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {[
                "Jabodetabek",
                "DKI Jakarta",
                "Bogor",
                "Depok",
                "Tangerang",
                "Bekasi",
                "Bandung",
                "Jawa Barat"
              ].map((area, idx) => (
                <li key={idx} className="flex items-center gap-1.5 text-slate-400">
                  <CornerDownRight className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Hubungi kami widget */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-emerald-500 pl-3">
              Kontak Kami
            </h3>
            <div className="space-y-4 text-xs sm:text-sm">
              <a 
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-white transition-colors group"
              >
                <Phone className="w-5 h-5 text-emerald-400 mt-0.5 group-hover:scale-110 transition-transform flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-300">WhatsApp / Telp</p>
                  <p className="text-slate-400 font-medium text-xs sm:text-sm">+62 821-2345-6789</p>
                </div>
              </a>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-300">Lokasi Workshop</p>
                  <p className="text-slate-400 text-xs leading-relaxed">Jl. Raya H. Jawi No.18, Jasa Landscape & Pertamanan, Jawa Barat / Jabodetabek</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-300">Email Instansi</p>
                  <p className="text-slate-400 text-xs font-semibold">contact@tunasbungataman.com</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Lower Footer: copyright */}
      <div className="bg-slate-950 py-6 text-xs text-center text-slate-500 border-t border-slate-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {currentYear} <strong className="font-bold text-slate-300">tunasbungataman</strong>. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#tentang" className="hover:text-emerald-400">Tentang Kami</a>
            <span>•</span>
            <a href="#layanan" className="hover:text-emerald-400">Layanan</a>
            <span>•</span>
            <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              Verifikasi Aman WA
            </a>
          </div>
        </div>
      </div>

    </footer>
  );
}
