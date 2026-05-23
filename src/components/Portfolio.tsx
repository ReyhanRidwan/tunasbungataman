import { useState } from 'react';
import { Eye, Info, X, Zap, ArrowRight, CornerDownRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getWhatsAppLink } from '../config';

const portfolioItems = [
  {
    id: 1,
    title: "Taman Minimalis Zen Dekat Teras Utama",
    category: "Minimalis",
    image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1779518442/taman_minimalis2_m9anif.jpg",
    desc: "Perpaduan koral putih impor, rerumputan gajah mini presisi, dan tanaman bonsai anting putri sebagai ikon utama halaman.",
    location: "Sektor 9, Bintaro Jaya",
    size: "4m x 3m"
  },
  {
    id: 2,
    title: "Taman Depan Rumah Minimalis Asri",
    category: "Minimalis",
    image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1779518447/taman_minimalis1_bzcvo2.jpg",
    desc: "Memanfaatkan halaman depan terbatas dengan kontur tanaman berlapis (multi-tier planting) sehingga terlihat lebih luas.",
    location: "Citra Gran, Cibubur",
    size: "5m x 2m"
  },
  {
    id: 3,
    title: "Taman Tropis Rimbun Gaya Resor Bali",
    category: "Tropis",
    image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1779518439/taman_tropis1_cc8yeg.jpg",
    desc: "Penataan pohon kamboja fosil, tanaman pakis gajah, bromelia merah, dan gemericik pancuran air batu paras bali khas resort.",
    location: "Sentul City, Bogor",
    size: "8m x 6m"
  },
  {
    id: 4,
    title: "Taman Kering Modern Zen Minim Perawatan",
    category: "Taman Kering",
    image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1779518452/taman_kering_twdnj8.jpg",
    desc: "Sangat praktis untuk pemilik rumah yang sibuk. Penyusunan batu koral hitam, koral putih, batu andesit, dan bromelia hias.",
    location: "Kemang Regency, Jakarta Selatan",
    size: "6m x 3m"
  },
  {
    id: 5,
    title: "Vertical Garden Rimbun Dinding Terbuka",
    category: "Vertical Garden",
    image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1779518429/vertical_garden_lftjsp.jpg",
    desc: "Dinding hijau setinggi 4 meter dengan 3 jenis herba & pakis berkepadatan tinggi, didukung otomatisasi siram & pemupukan mandiri.",
    location: "Kelapa Gading, Jakarta Utara",
    size: "3m x 4.5m"
  },
  {
    id: 6,
    title: "Kolam Ikan Koi Tebing Air Terjun Alam",
    category: "Kolam Hias",
    image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1779518460/kolam_hias_ca6nfj.jpg",
    desc: "Kolam koi natural berlapis batu kali artistik, menghasilkan riak air deras yang kaya oksigen untuk ikan, berpadu tanaman tepian kolam.",
    location: "Kota Baru Parahyangan, Bandung",
    size: "5m x 4m"
  },
  {
    id: 7,
    title: "Hardscaping Gazebo & Paving Setapak",
    category: "Hardscape",
    image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1779518464/hardscape_agt8eu.jpg",
    desc: "Pembangunan gazebo kayu jati tahan air untuk tempat berkumpul keluarga, dipadu dengan pijakan andesit sikat anti-slip.",
    location: "Premium Cluster, BSD City",
    size: "6m x 6m"
  },
  {
    id: 8,
    title: "Kolam Ikan Koi Minimalis Panel Kaca",
    category: "Kolam Hias",
    image: "https://platinumadisentosa.com/wp-content/uploads/2025/02/Ternyata-Begini-Cara-Membuat-Kolam-Ikan-Ideal-dan-Nyaman-1536x864.jpg",
    desc: "Kolam modern dengan dinding kaca transparan tebal di sisi depan untuk menikmati keindahan liukan koi secara langsung setinggi mata.",
    location: "Pondok Indah, Jakarta Selatan",
    size: "4m x 2.5m"
  }
];

const categories = [
  "Semua",
  "Minimalis",
  "Tropis",
  "Vertical Garden",
  "Kolam Hias",
  "Hardscape"
];

// Map filter to array search category
const mapFilter = (filter: string, itemCategory: string) => {
  if (filter === "Semua") return true;
  if (filter === "Hardscape" && itemCategory === "Hardscape") return true;
  if (filter === "Vertical Garden" && itemCategory === "Vertical Garden") return true;
  if (filter === "Kolam Hias" && itemCategory === "Kolam Hias") return true;
  if (filter === "Taman Kering" && itemCategory === "Taman Kering") return true;
  
  // Custom: Let's support general matching or matching exact
  return itemCategory.toLowerCase() === filter.toLowerCase() || 
         (filter === "Hardscape" && itemCategory === "Hardscape") ||
         (filter === "Vertical Garden" && itemCategory === "Vertical Garden");
};

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [selectedProject, setSelectedProject] = useState<typeof portfolioItems[0] | null>(null);

  // Filter items
  const filteredItems = portfolioItems.filter(item => {
    if (activeFilter === "Semua") return true;
    
    // Check if the item belongs to active filter category
    // Since we have a mix of categories, if user selects 'Hardscape', maps to 'Hardscape'
    // If 'Vertical Garden', maps to 'Vertical Garden'
    // Let's check exact match
    return item.category === activeFilter;
  });

  return (
    <section id="portofolio" className="py-24 bg-white scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-emerald-600 font-extrabold text-sm uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full inline-block">
            GALERI PORTOFOLIO
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-serif">
            Karya Lanskap Nyata Terbaik Kami
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Fokus utama kami adalah kualitas visual, kerapian, dan harmoni material. Silakan filter proyek berdasarkan jenis taman yang Anda inginkan untuk hunian Anda.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all border duration-300 ${
                activeFilter === cat 
                  ? 'bg-emerald-700 border-emerald-700 text-white shadow-md shadow-emerald-700/20' 
                  : 'bg-slate-50 border-slate-200/80 text-slate-600 hover:bg-slate-100 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3 Columns Responsive Grid - Exactly 3 columns on desktop (grid-cols-3) as requested! */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-500">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative cursor-pointer overflow-hidden rounded-2xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
                onClick={() => setSelectedProject(item)}
                id={`portfolio-item-${item.id}`}
              >
                {/* Horizontal rectangular aspect ratio container */}
                <div className="h-64 sm:h-72 w-full overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-750 ease-out group-hover:scale-105"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  {/* Backdrop overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/10 to-transparent opacity-100 lg:opacity-60 lg:group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Floating Magnifier Info Overlay on Center */}
                  <div className="absolute inset-0 flex items-center justify-center translate-y-4 lg:group-hover:translate-y-0 opacity-0 lg:group-hover:opacity-100 transition-all duration-300 z-10">
                    <div className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full p-3.5 shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                      <Eye className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Top-left category tag */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider bg-white/95 text-slate-800 px-3 py-1 rounded-md shadow-sm">
                      📍 {item.category}
                    </span>
                  </div>
                </div>

                {/* Bottom Card Content */}
                <div className="p-5 relative z-10 bg-white border-t border-slate-50">
                  <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1 mb-1">
                    <Zap className="w-3 h-3 fill-emerald-100" />
                    {item.location}
                  </span>
                  <h3 className="font-extrabold text-slate-850 text-base sm:text-lg mb-2 leading-tight font-serif tracking-tight truncate">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
                    <span className="text-slate-400">Dimensi: <strong className="text-slate-700">{item.size}</strong></span>
                    <span className="text-emerald-700 font-extrabold uppercase tracking-wide flex items-center gap-1 group-hover:text-emerald-500">
                      Detail Proyek <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Display banner CTA inside Portfolio below grids */}
        <div className="mt-16 bg-slate-50 border border-slate-200/60 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-extrabold text-slate-800 text-lg">Punya Foto Inspirasi Taman Sendiri?</h4>
            <p className="text-sm text-slate-500 max-w-xl">Kami bisa membuatkan persis seperti foto referensi yang Anda miliki dari internet, Pinterest, atau majalah desain luar negeri.</p>
          </div>
          <a
            href={getWhatsAppLink("Halo Tunas Bunga Taman, saya memiliki foto referensi taman sendiri dan ingin berkonsultasi apakah bisa dibuatkan yang serupa.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold px-6 py-3 rounded-xl text-sm transition-all shadow-md flex items-center gap-2"
          >
            Kirim Foto Referensi Anda
            <CornerDownRight className="w-4 h-4" />
          </a>
        </div>

      </div>

      {/* LIGHTBOX MODAL for detail display project */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop layer */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            
            {/* Box Content */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: "spring", bounce: 0.15 }}
              className="relative bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-3xl z-10 max-h-[90vh] flex flex-col"
            >
              {/* Image Section */}
              <div className="relative h-64 sm:h-96 w-full flex-shrink-0 bg-slate-100">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Close Button top-right */}
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 bg-black/60 hover:bg-emerald-600 text-white p-2 rounded-full cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Text / Action section */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-emerald-50 text-emerald-800 text-xs font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {selectedProject.category}
                  </span>
                  <span className="text-slate-500 text-xs">
                    📍 {selectedProject.location}
                  </span>
                  <span className="text-slate-500 text-xs">•</span>
                  <span className="text-slate-500 text-xs font-bold">
                    Dimensi: {selectedProject.size}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-serif leading-tight">
                  {selectedProject.title}
                </h3>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {selectedProject.desc}
                </p>

                {/* Footer and dynamic WA button */}
                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="text-left w-full sm:w-auto">
                    <p className="text-xs text-slate-400">Tertarik membuat taman seperti ini?</p>
                    <p className="text-sm font-bold text-slate-700">Estimasi Survey & Desain: <span className="text-emerald-700">GRATIS</span></p>
                  </div>
                  
                  <a
                    href={getWhatsAppLink(`Halo Tunas Bunga Taman, saya tertarik dengan proyek "${selectedProject.title}" di ${selectedProject.location}. Berapa estimasi kasar biaya dan kapan jadwal survey lokasi?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-3 rounded-xl shadow-lg shadow-emerald-700/20 text-center text-sm transition-all"
                  >
                    Tanya Estimasi Biaya via WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
