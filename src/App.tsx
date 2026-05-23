import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import USP from './components/USP';
import Testimonials from './components/Testimonials';
import Workflow from './components/Workflow';
import CTA from './components/CTA';
import Footer from './components/Footer';
import FloatingWA from './components/FloatingWA';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 antialiased selection:bg-emerald-500 selection:text-white">
      {/* Premium Header navigation */}
      <Header />

      {/* Main Container */}
      <main>
        {/* Fullscreen Slider (Hero Section) */}
        <Hero />

        {/* Tentang Kami (About Section) */}
        <About />

        {/* Layanan Kami (Services Gallery Widget) */}
        <Services />

        {/* Portfolio / Gallery (3 Columns Interactive filter Grid) */}
        <Portfolio />

        {/* Keunggulan (USP Pillars) */}
        <USP />

        {/* Testimoni Klien (Verified Reviews Grid) */}
        <Testimonials />

        {/* Cara Kerja (5 Easy Step Guided Path) */}
        <Workflow />

        {/* CTA (Closing Impact Conversions) */}
        <CTA />
      </main>

      {/* Footer Content details */}
      <Footer />

      {/* Conversion Booster Floating WhatsApp */}
      <FloatingWA />
    </div>
  );
}
