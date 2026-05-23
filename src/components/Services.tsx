import { Leaf, Trees, Shovel, Flame, Droplet, Store } from 'lucide-react';
import { getWhatsAppLink } from '../config';

const services = [
  {
    id: "minimalis",
    title: "Taman Minimalis",
    desc: "Desain taman modern hemat tempat dengan perpaduan asri tanaman hias terpilih dan batu alam yang rapi untuk memaksimalkan halaman depan maupun belakang rumah minimalis.",
    image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1779518442/taman_minimalis2_m9anif.jpg",
    icon: Leaf,
    tag: "Terpopuler"
  },
  {
    id: "tropis",
    title: "Taman Tropis",
    desc: "Menghadirkan pesona hutan hujan tropis yang rimbun dan teduh dengan aneka pohon rindang, tanaman paku eksotis, dan talas hias berukuran besar khas nuansa villa mewah Bali.",
    image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1779518439/taman_tropis1_cc8yeg.jpg",
    icon: Trees,
    tag: "Lush & Teduh"
  },
  {
    id: "kering",
    title: "Taman Kering (Zen Garden)",
    desc: "Konsep ala Jepang modern yang sangat praktis dan minim perawatan. Memadukan hamparan batu kerikil estetis, batu kali besar, serta tanaman bromelia atau sukulen elegan.",
    image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1779518452/taman_kering_twdnj8.jpg",
    icon: Shovel,
    tag: "Rendah Perawatan"
  },
  {
    id: "vertical",
    title: "Vertical Garden",
    desc: "Inovasi taman vertikal (green wall) untuk area dinding vertikal yang terbatas. Dilengkapi sistem penyiraman otomatis (automatic drip irrigation) agar tanaman tumbuh rapat & subur.",
    image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1779518429/vertical_garden_lftjsp.jpg",
    icon: Flame, // Creative representing rising green wall
    tag: "Hemat Ruang"
  },
  {
    id: "kolam",
    title: "Kolam Hias & Air Mancur",
    desc: "Pembuatan kolam koi natural dengan dinding batu paras, tebing buatan, air terjun berundak, serta sistem filtrasi multi-chamber modern yang menjamin air tetap bening tanpa keruh.",
    image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1779518460/kolam_hias_ca6nfj.jpg",
    icon: Droplet,
    tag: "Relaksasi Alami"
  },
  {
    id: "gazebo",
    title: "Gazebo & Hardscape",
    desc: "Elemen struktural taman berkualitas tinggi berupa gazebo kayu kelapa kokoh, jalan setapak (stepping stones), lantai batu sikat, kolam tebing artistik, dan pemasangan lampu sorot taman.",
    image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1779518464/hardscape_agt8eu.jpg",
    icon: Store,
    tag: "Struktur Artistik"
  }
];

export default function Services() {
  return (
    <section id="layanan" className="py-24 bg-slate-50 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-emerald-600 font-extrabold text-sm uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full inline-block">
            LAYANAN KAMI
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-serif">
            Jasa Pembuatan Taman Rumah & Landscape Lengkap
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Dari konsepsi gambar desain, pencarian bibit tanaman bermutu unggul, pengerjaan tebing air mancur, hingga perawatan pasca pengerjaan untuk mewujudkan kebun rumah idaman Anda.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc) => {
            const IconComponent = svc.icon;
            const waCustomLink = getWhatsAppLink(`Halo Tunas Bunga Taman, saya ingin menanyakan dan konsultasi estimasi harga untuk jasa pembuatan "${svc.title}" di rumah saya.`);
            
            return (
              <div 
                key={svc.id} 
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group border border-slate-100 hover:-translate-y-1"
                id={`service-${svc.id}`}
              >
                {/* Image Section with badge */}
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={svc.image} 
                    alt={svc.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                  
                  {/* Tag badge */}
                  <span className="absolute top-4 right-4 bg-emerald-600 text-white font-bold text-xs uppercase px-2.5 py-1 rounded-md shadow-sm">
                    {svc.tag}
                  </span>

                  {/* Icon circle float */}
                  <div className="absolute -bottom-6 left-6 w-12 h-12 bg-white rounded-full flex items-center justify-center text-emerald-700 shadow-md border border-emerald-50 z-10 group-hover:bg-emerald-700 group-hover:text-white transition-colors duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 pt-10 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-2 font-serif group-hover:text-emerald-700 transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-6">
                      {svc.desc}
                    </p>
                  </div>

                  <div className="border-t border-slate-100 pt-4 mt-auto">
                    <a 
                      href={waCustomLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-extrabold text-emerald-700 hover:text-emerald-800 transition-colors"
                    >
                      Konsultasi Layanan Ini
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
