import { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { getWhatsAppLink } from '../config';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Tentang Kami', href: '#tentang' },
    { label: 'Layanan', href: '#layanan' },
    { label: 'Portofolio', href: '#portofolio' },
    { label: 'Keunggulan', href: '#keunggulan' },
    { label: 'Cara Kerja', href: '#alur' },
  ];

  return (
    <header 
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md py-2 text-slate-800' 
          : 'bg-black/20 backdrop-blur-[2px] py-4 text-white'
      }`}
    >
      {/* Top micro bar for visual prestige */}
      <div className={`hidden md:block border-b text-xs pb-2 mb-2 transition-colors duration-300 ${
        isScrolled ? 'border-slate-100 text-slate-500' : 'border-white/10 text-white/80'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-500" />
              Layanan Wilayah: Jabodetabek, Jawa Barat & Sekitarnya
            </span>
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-emerald-500" />
              Konsultasi & Survey Lokasi Gratis!
            </span>
          </div>
          <div>
            <span className="font-medium hover:text-emerald-500 transition-colors">
              Tukang Taman & Jasa Landscape Profesional
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand Name */}
          <a href="#beranda" className="flex items-center gap-3 group">
            <img 
              src="https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1779518938/tunasbungataman_1_ohofav.jpg" 
              alt="Tunas Bunga Taman Logo" 
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border-2 border-emerald-500 shadow-md group-hover:scale-105 transition-transform duration-300"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col">
              <span className={`text-lg sm:text-xl font-extrabold tracking-tight transition-colors duration-300 ${
                isScrolled ? 'text-emerald-800' : 'text-white'
              }`}>
                tunasbungataman
              </span>
              <span className={`text-[10px] tracking-widest uppercase font-bold transition-colors duration-300 ${
                isScrolled ? 'text-emerald-600' : 'text-emerald-300'
              }`}>
                Landscape & Garden Designer
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                className={`text-sm font-semibold hover:text-emerald-500 transition-colors relative py-2 group`}
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            
            <a 
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-full text-sm font-bold shadow-md hover:shadow-emerald-200/50 transition-all hover:-translate-y-0.5 flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Hubungi Kami
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-1.5 rounded-lg transition-colors ${
                isScrolled ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-slate-100 overflow-hidden transform transition-all duration-300 z-50 animate-fadeIn">
          <div className="px-4 pt-3 pb-6 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2.5 rounded-md text-base font-medium text-slate-700 hover:text-emerald-600 hover:bg-emerald-50/50 transition-all"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 px-3">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md"
              >
                <Phone className="w-5 h-5" />
                Hubungi via WhatsApp
              </a>
              <p className="text-center text-xs text-slate-500 mt-3 font-medium">
                📍 Melayani Jabodetabek & Jawa Barat
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
