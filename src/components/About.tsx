import { useState, useEffect, useRef } from 'react';
import { Check, ShieldCheck, Sun, Palette, Leaf, Trees } from 'lucide-react';

function Counter({ target, duration = 1500 }: { target: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );
    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    
    const numericTarget = parseInt(target.replace(/[^0-9]/g, ''), 10);
    if (isNaN(numericTarget)) return;

    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * numericTarget));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(numericTarget);
      }
    };
    requestAnimationFrame(step);
  }, [hasStarted, target, duration]);

  // Format with plus sign if it existed originally
  const isPlus = target.includes('+');
  return (
    <span ref={elementRef} className="tabular-nums">
      {count}{isPlus ? '+' : ''}
    </span>
  );
}

export default function About() {
  const highlights = [
    {
      title: "Desainer Lanskap Kreatif",
      desc: "Menghadirkan visualisasi desain 2D/3D kustom yang selaras dengan arsitektur rumah Anda.",
      icon: Palette,
    },
    {
      title: "Tim Profesional & Terlatih",
      desc: "Didukung oleh perajin batu dan ahli botani berpengalaman dengan dedikasi kerja tinggi.",
      icon: Trees,
    },
    {
      title: "Garansi Tanaman Segar",
      desc: "Kami menjamin kualitas tanaman tropis & minimalis terbaik, sehat, dan tumbuh asri.",
      icon: Leaf,
    }
  ];

  return (
    <section id="tentang" className="py-24 bg-white overflow-hidden scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Image side */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl group">
              <img 
                src="https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1775644289/gambarproyek2_chtuzp.jpg" 
                alt="Proyek Tunas Bunga Taman" 
                className="w-full h-[320px] sm:h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 text-white">
                <p className="text-emerald-400 font-bold text-xs uppercase tracking-widest mb-1">PROYEK TERBARU</p>
                <h4 className="font-extrabold text-lg sm:text-xl">Landscape Residensial Eksklusif</h4>
                <p className="text-sm text-slate-200">Kombinasi taman tropis modern dan alur air natural.</p>
              </div>
            </div>
            {/* Decors */}
            <div className="absolute -top-4 -left-4 w-48 h-48 bg-emerald-50 rounded-2xl z-0 -rotate-3" />
            <div className="absolute -bottom-4 -right-4 w-48 h-48 bg-amber-50 rounded-2xl z-0 rotate-3" />
          </div>

          {/* Description side */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="text-emerald-600 font-extrabold text-sm uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full inline-block">
                TENTANG TUNAS BUNGATAMAN
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight font-serif">
                Penyedia Jasa Landscape & Tukang Taman Profesional Terpercaya
              </h2>
            </div>

            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Kami di <span className="font-bold text-emerald-700">tunasbungataman</span> percaya bahwa taman yang asri adalah perpanjangan estetika terbaik bagi sebuah hunian kelas atas. Sebagai spesialis dalam <span className="text-emerald-700 font-semibold">jasa taman</span>, <span className="text-emerald-700 font-semibold">tukang taman</span>, dan <span className="text-emerald-700 font-semibold">jasa landscape</span> berpengalaman, kami menawarkan solusi holistik dari hulu ke hilir.
            </p>

            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Dari tahap <span className="font-semibold text-slate-800">perencanaan & jasa desain taman 2D/3D</span> yang detail, <span className="font-semibold text-slate-800">pembuatan taman</span> dengan eksekusi rapi, hingga program <span className="font-semibold text-slate-800">perawatan taman</span> komprehensif agar ruang hijau Anda senantiasa memancarkan kesegaran prima seiring bergantinya musim.
            </p>

            {/* Core Features Check */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "Pengerjaan Rapit & Presisi",
                "Desain Kustom Sesuai Budget",
                "Pilihan Tanaman Premium Kualitas No.1",
                "Survey Lokasi & Estimasi Biaya Gratis",
                "Layanan Garansi Pemeliharaan Pasca-Proyek",
                "Konsultasi Interaktif 24/7 via WhatsApp"
              ].map((text, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <div className="mt-1 bg-emerald-100 rounded-full p-0.5 text-emerald-700">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700">{text}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 pt-10 border-t border-slate-100">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex gap-4 p-5 rounded-2xl hover:bg-emerald-50/40 transition-colors">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-base mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section with Counter Anim */}
        <div className="mt-16 bg-gradient-to-br from-emerald-800 to-teal-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          {/* Subtle nature details in bg */}
          <div className="absolute right-0 bottom-0 opacity-10 select-none pointer-events-none translate-x-12 translate-y-12">
            <Trees className="w-80 h-80" />
          </div>
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-emerald-700/60 text-center">
            
            <div className="space-y-2 py-4 sm:py-0">
              <div className="text-4xl sm:text-5xl font-black text-emerald-300 font-serif">
                <Counter target="320" />+
              </div>
              <p className="text-emerald-100 text-sm font-bold uppercase tracking-wider">Proyek Diselesaikan</p>
              <p className="text-xs text-emerald-200">Residensi, villa, cafe, & perkantoran</p>
            </div>

            <div className="space-y-2 py-4 sm:py-0">
              <div className="text-4xl sm:text-5xl font-black text-emerald-300 font-serif">
                <Counter target="300" />+
              </div>
              <p className="text-emerald-100 text-sm font-bold uppercase tracking-wider">Klien Puas</p>
              <p className="text-xs text-emerald-200">99.8% tingkat kepuasan layanan & desain</p>
            </div>

            <div className="space-y-2 py-4 sm:py-0">
              <div className="text-4xl sm:text-5xl font-black text-emerald-300 font-serif">
                <Counter target="12" />+
              </div>
              <p className="text-emerald-100 text-sm font-bold uppercase tracking-wider">Tahun Pengalaman</p>
              <p className="text-xs text-emerald-200">Keahlian profesional teruji di lapangan</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
