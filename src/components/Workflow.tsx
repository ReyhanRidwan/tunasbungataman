import { MessageSquare, MapPin, Palette, Hammer, Sparkles, ChevronRight } from 'lucide-react';
import { getWhatsAppLink } from '../config';

const steps = [
  {
    order: "01",
    title: "Konsultasi WhatsApp",
    desc: "Hubungi kami via WhatsApp. Kirimkan ukuran kasar halaman, lokasi perumahan, serta foto inspirasi taman yang Anda sukai jika ada.",
    icon: MessageSquare,
    color: "text-emerald-600 bg-emerald-50 border-emerald-100"
  },
  {
    order: "02",
    title: "Survey & Pengukuran",
    desc: "Tim arsitek landscape kami akan datang langsung ke alamat Anda untuk mengukur bidang space tanah, mengecek kontur air, dan mendata vegetasi sekitar.",
    icon: MapPin,
    color: "text-amber-600 bg-amber-50 border-amber-100"
  },
  {
    order: "03",
    title: "Desain 3D & RAB",
    desc: "Kami buatkan rancangan gambar visualisasi desain taman kustom 3D serta rincian estimasi biaya secara transparan sesuai budget yang diajukan.",
    icon: Palette,
    color: "text-teal-600 bg-teal-50 border-teal-100"
  },
  {
    order: "04",
    title: "Tahap Konstruksi",
    desc: "Setelah kesepakatan penawaran, tim ahli terampil kami akan mulai pengerjaan penanaman pohon, instalasi kolam koi, dan penataan batu dengan teliti.",
    icon: Hammer,
    color: "text-sky-600 bg-sky-50 border-sky-100"
  },
  {
    order: "05",
    title: "Finishing & Garansi",
    desc: "Pembersihan menyeluruh, pemupukan hayati awal, serta pembekalan edukasi cara perawatan mandiri. Kami sertakan garansi hidup tanaman pasca pengerjaan.",
    icon: Sparkles,
    color: "text-purple-600 bg-purple-50 border-purple-100"
  }
];

export default function Workflow() {
  return (
    <section id="alur" className="py-24 bg-slate-50 scroll-mt-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-emerald-600 font-extrabold text-sm uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full inline-block">
            ALUR KERJA MUDAH
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-serif">
            Bagaimana Proses Pembuatan Taman Dimulai?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Mewujudkan ruang hijau impian dirancang sesederhana mungkin bagi Anda. Kami menangani seluruh perencanaan mendalam agar pengerjaan efisien dan presisi.
          </p>
        </div>

        {/* Workflow Diagram */}
        <div className="relative">
          {/* Central Connecting line in desktop */}
          <div className="hidden lg:block absolute top-[44px] left-8 right-8 h-0.5 bg-gradient-to-r from-emerald-100 via-amber-100 to-purple-100 -z-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((st, idx) => {
              const Icon = st.icon;
              return (
                <div 
                  key={st.order}
                  className="bg-white rounded-3xl p-6 border border-slate-100/60 shadow-sm relative flex flex-col justify-between group hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  id={`workflow-step-${st.order}`}
                >
                  {/* Floating Step Number badge top-right */}
                  <span className="absolute top-4 right-4 text-xs font-black text-slate-300 tracking-widest select-none bg-slate-100 px-2 py-1 rounded-md">
                    LANGKAH {st.order}
                  </span>

                  <div>
                    {/* Icon Container */}
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border font-bold ${st.color} mb-6 transition-transform duration-300 group-hover:scale-105`}>
                      <Icon className="w-7 h-7" />
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-slate-800 mb-2 font-serif">
                      {st.title}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6">
                      {st.desc}
                    </p>
                  </div>

                  {/* Flow footer indicator in step box except the last one */}
                  {idx < steps.length - 1 && (
                    <div className="hidden lg:flex justify-end text-emerald-300 mt-2">
                      <ChevronRight className="w-6 h-6 animate-pulse" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive action note */}
        <div className="mt-16 text-center max-w-xl mx-auto space-y-4">
          <p className="text-sm font-semibold text-slate-600">
            Mari mulai langkah pertama sekarang. Survey dan estimasi harga sama sekali tidak dipungut biaya!
          </p>
          <a
            href={getWhatsAppLink()}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm px-6 py-3.5 rounded-2xl transition-all shadow-md"
          >
            Mulai Hubungi WhatsApp kami
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
