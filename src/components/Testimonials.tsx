import { Star, Quote, Heart } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Ir. Budi Hermawan",
    location: "BSD City, Tangerang",
    project: "Taman Minimalis & Kolam Koi Minimalis",
    rating: 5,
    avatar: "👨‍💼",
    text: "Sangat puas dengan kinerja dari tim tunasbungataman. Mulai dari layout gambar desain 3D yang rapi sesuai request, sampai pengerjaan kolam koi bermutu tinggi. Air kolam pun tetap bening kristal berkat sistem filter buatan mereka. Sangat direkomendasikan!"
  },
  {
    id: 2,
    name: "Ibu Shinta Larasati",
    location: "Sentul City, Bogor",
    project: "Taman Tropis Modern & Gazebo Kelapa",
    rating: 5,
    avatar: "👩‍💼",
    text: "Taman belakang kami sekarang disulap persis seperti villa mewah di Bali! Proses survey pengerjaan cepat dan ramah, timnya profesional, serta semua jenis tanaman yang dipasang rimbun dan sehat segar. Gazebo kayunya pun sangat kokoh untuk santai."
  },
  {
    id: 3,
    name: "Bpk. Aditya Nugraha",
    location: "Pondok Indah, Jakarta Selatan",
    project: "Vertical Garden Otomatis & Zen Garden",
    rating: 5,
    avatar: "🧔",
    text: "Pembuatan taman vertikal di dinding luar balkon lantai 2 benar-benar rapi. Sistem pengairan tetes otomatis yang mereka pasang memudahkan saya karena tidak perlu menyiram sendiri secara manual setiap hari. Respon WhatsApp admin juga cepat."
  },
  {
    id: 4,
    name: "Dr. Amanda Melly",
    location: "Dago Residensial, Bandung",
    project: "Taman Kering Batu Koral & Taman Minimalis",
    rating: 5,
    avatar: "👩‍⚕️",
    text: "Kesan modern nan asri sangat terasa selepas halaman depan kami dirombak. Tim tunasbungataman sangat transparan soal rincian anggaran biaya (RAB) dan tidak bermasalah ketika saya meminta sedikit kustomisasi jenis batu koral di tengah jalan."
  }
];

export default function Testimonials() {
  return (
    <section id="testimoni" className="py-24 bg-white overflow-hidden scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-emerald-600 font-extrabold text-sm uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full inline-block">
            TESTIMONI KLIEN
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-serif">
            Apa Kata Mereka Tentang Layanan Kami?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Kepercayaan klien adalah segalanya bagi kami. Berikut ulasan murni tanpa rekayasa dari pemilik rumah yang halaman huniannya telah kami transformasikan secara estetik.
          </p>
        </div>

        {/* Testimonials grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {testimonials.map((test) => (
            <div 
              key={test.id}
              className="bg-slate-50 border border-slate-100/80 rounded-3xl p-6 sm:p-8 relative flex flex-col justify-between hover:shadow-lg transition-shadow duration-300"
              id={`testi-${test.id}`}
            >
              {/* Quote mark icon absolute */}
              <div className="absolute top-6 right-6 text-emerald-700/10">
                <Quote className="w-16 h-16 transform rotate-180" />
              </div>

              {/* Speech detail */}
              <div className="space-y-4 relative z-10">
                {/* Stars container */}
                <div className="flex gap-1">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Speech text */}
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed italic">
                  "{test.text}"
                </p>
              </div>

              {/* User Bio under Speech */}
              <div className="mt-8 pt-6 border-t border-slate-200/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl bg-white p-2 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center w-12 h-12">
                    {test.avatar}
                  </span>
                  <div>
                    <h4 className="font-extrabold text-slate-800 text-sm sm:text-base">{test.name}</h4>
                    <p className="text-xs text-slate-500 font-medium">{test.location}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-block text-[10px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md">
                    🔧 {test.project}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Extra trust note */}
        <div className="mt-12 text-center">
          <p className="text-sm text-slate-500 font-medium flex items-center justify-center gap-2">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            Lebih dari 300+ keluarga di Jawa Barat & Jabodetabek merekomendasikan jasa kami.
          </p>
        </div>

      </div>
    </section>
  );
}
