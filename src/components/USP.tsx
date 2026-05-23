import { HelpCircle, PiggyBank, Users, Clock, ShieldAlert, BadgeCheck } from 'lucide-react';

const uspList = [
  {
    title: "100% Gratis Konsultasi & Survey",
    desc: "Kami datang langsung ke lokasi Hunian Anda di wilayah Jabodetabek & Jawa Barat untuk melakukan pengukuran presisi dan diskusi konsep tanpa biaya komitmen apapun.",
    icon: HelpCircle,
    color: "bg-emerald-50 text-emerald-700 border-emerald-100"
  },
  {
    title: "Desain Fleksibel Sesuai Budget",
    desc: "Halaman asri tidak harus mahal. Kami menyesuaikan pemilihan jenis tanaman, tebal batu alam, dan dimensi kolam sesuai alokasi dana yang Anda anggarkan.",
    icon: PiggyBank,
    color: "bg-amber-50 text-amber-700 border-amber-100"
  },
  {
    title: "Tim Solid & Sangat Berpengalaman",
    desc: "Dikerjakan langsung oleh tukang taman profesional spesialis pemahat tebing batu alam, perajin gazebo kayu kelapa, serta desainer lanskap bersertifikat.",
    icon: Users,
    color: "bg-teal-50 text-teal-700 border-teal-100"
  },
  {
    title: "Pengerjaan Rapi & Tepat Waktu",
    desc: "Kami bekerja terencana mengikuti timeline ketat (SOP). Memastikan pengerjaan bersih dari sampah sisa tanah, rapi hingga ke sudut terkecil, dan serah terima presisi.",
    icon: Clock,
    color: "bg-blue-50 text-blue-700 border-blue-100"
  }
];

export default function USP() {
  return (
    <section id="keunggulan" className="py-24 bg-slate-50 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-emerald-600 font-extrabold text-sm uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full inline-block">
              VALUASI PRESTIGE & USP
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-serif leading-tight">
              Mengapa Tunas Bunga Taman Adalah Mitra Terbaik Anda?
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Membuat taman bukan sekadar menanam pohon acak di atas tanah kosong. Diperlukan presisi pola drainase air agar tidak banjir, pemahaman jenis pupuk hayati, hingga nilai estetika visual spasial yang selaras. Kami menjamin kepuasan penuh Anda melalui 4 pilar keunggulan utama.
            </p>
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {uspList.map((usp, idx) => {
            const Icon = usp.icon;
            return (
              <div 
                key={idx} 
                className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-350 flex flex-col sm:flex-row gap-6 group hover:-translate-y-0.5"
                id={`usp-${idx}`}
              >
                <div className={`flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center font-bold border ${usp.color} transition-transform duration-300 group-hover:scale-105`}>
                  <Icon className="w-7 h-7" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-800 font-serif">
                    {usp.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {usp.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 bg-white border border-slate-150 rounded-2xl p-6 flex flex-wrap justify-around items-center gap-6 text-center">
          <div className="flex items-center gap-2.5 text-slate-700">
            <BadgeCheck className="w-6 h-6 text-emerald-600 flex-shrink-0" />
            <span className="text-sm font-bold tracking-tight">GARANSI TANAMAN TUMBUH</span>
          </div>
          <div className="flex items-center gap-2.5 text-slate-700">
            <BadgeCheck className="w-6 h-6 text-emerald-600 flex-shrink-0" />
            <span className="text-sm font-bold tracking-tight">KONTRAK KERJA TRANSPARAN (RAB)</span>
          </div>
          <div className="flex items-center gap-2.5 text-slate-700">
            <BadgeCheck className="w-6 h-6 text-emerald-600 flex-shrink-0" />
            <span className="text-sm font-bold tracking-tight">MATERIAL BATU & TANAH LOKAL TERBAIK</span>
          </div>
        </div>

      </div>
    </section>
  );
}
