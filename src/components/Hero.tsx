import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const slides = [
  {
    image: "https://dpa79oyyyfxcd.cloudfront.net/laravel/design/20b70250-67fa-43ee-a247-41a22a23dd0f.png",
    subtitle: "Lanskap Hijau Estetis",
    heading: "Desain Taman Rumah Masa Kini",
    description: "Pembuatan & renovasi taman minimalis dengan sentuhan asri yang sehat, segar, dan menenangkan jiwa."
  },
  {
    image: "https://platinumadisentosa.com/wp-content/uploads/2025/02/Ternyata-Begini-Cara-Membuat-Kolam-Ikan-Ideal-dan-Nyaman-1536x864.jpg",
    subtitle: "Keindahan Kolam Koi",
    heading: "Harmoni Pancuran Air Alami",
    description: "Instalasi kolam koi modern dengan sistem filtrasi canggih agar air senantiasa jernih dan asri berkilau."
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = next, -1 = prev
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, [current]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const handleDotClick = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  // Modern horizontal sliders
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      x: dir < 0 ? '100%' : '-100%',
      opacity: 0
    })
  };

  return (
    <section 
      id="beranda" 
      className="relative h-screen w-full overflow-hidden bg-emerald-950"
    >
      {/* Background Slides */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            {/* Dark overlay for rich contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40 z-10" />
            <img 
              src={slides[current].image} 
              alt={slides[current].heading} 
              className="w-full h-full object-cover select-none scale-105"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Hero Content Area */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        {/*
          As per instructions:
          - Left-aligned text on desktop, centered on mobile.
          - Text sits on the RIGHT side.
          - Left column is left EMPTY on desktop, so the right column automatically starts exactly at 50% width (horizontal center line).
          - Text has a charming fade-in animation.
          - Text sizes are modern & medium. Subtitles are very short.
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 w-full h-full items-center">
          {/* Left Column: Left Empty to enforce starting at 50% */}
          <div className="hidden md:block" />

          {/* Right Column: Content starts here */}
          <div className="text-center md:text-left flex flex-col justify-center md:pl-8 lg:pl-12 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="space-y-4 sm:space-y-6"
              >
                {/* Short Subtitle */}
                <div className="inline-flex items-center gap-2">
                  <span className="h-[2px] w-6 bg-emerald-400 hidden md:block" />
                  <span className="text-emerald-300 font-extrabold text-xs sm:text-sm tracking-widest uppercase bg-emerald-900/40 px-3 py-1 rounded-full border border-emerald-500/30">
                    🌿 {slides[current].subtitle}
                  </span>
                </div>

                {/* Heading */}
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight font-serif">
                  {slides[current].heading}
                </h1>

                {/* Short Description */}
                <p className="text-slate-200 text-sm sm:text-base lg:text-lg font-normal leading-relaxed max-w-lg mx-auto md:mx-0">
                  {slides[current].description}
                </p>

                {/* CTA Button */}
                <div className="pt-2 sm:pt-4">
                  <a
                    href="#layanan"
                    className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold px-6 py-3 rounded-full shadow-lg shadow-emerald-900/30 hover:shadow-emerald-500/20 hover:-translate-y-0.5 transition-all text-sm sm:text-base cursor-pointer"
                  >
                    Lihat Layanan
                    <ArrowRight className="w-4.5 h-4.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Navigation Controls: Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-2.5 rounded-full bg-black/20 hover:bg-emerald-600/80 text-white backdrop-blur-sm transition-all focus:outline-none"
        aria-label="Slide Sebelumnya"
        id="hero-prev-btn"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-2.5 rounded-full bg-black/20 hover:bg-emerald-600/80 text-white backdrop-blur-sm transition-all focus:outline-none"
        aria-label="Slide Selanjutnya"
        id="hero-next-btn"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => handleDotClick(idx)}
            className={`h-2 rounded-full transition-all focus:outline-none ${
              idx === current 
                ? 'w-8 bg-emerald-400' 
                : 'w-2 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Ke slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Elegant Leaf Shape Overlay at bottom to blend with next section */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white to-transparent z-10" />
    </section>
  );
}
