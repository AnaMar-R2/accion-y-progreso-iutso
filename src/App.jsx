import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  MapPin,
  BarChart,
  Smartphone,
  Share2,
  Users,
  Menu,
  X,
  Briefcase,
  User,
  Mail,
  GraduationCap,
  Store,
  Search,
  PenTool
} from 'lucide-react';
import './App.css';

const navLinks = [
  { text: 'Inicio', href: '#hero' },
  { text: 'Tendencias', href: '#tendencias' },
  { text: 'Vida Universitaria', href: '#vida-universitaria' },
  { text: 'Mercado Local', href: '#mercado' },
];

// Modal Overlay Component
const Modal = ({ isOpen, onClose, title, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#231f20]/50 backdrop-blur-md z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-[90%] max-w-lg bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden"
          >
            <div className="flex justify-between items-center p-6 sm:p-8 border-b border-gray-100">
              <h3 className="text-2xl font-black text-[#231f20] pr-8">{title}</h3>
              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 bg-gray-100 text-gray-500 rounded-full hover:bg-gray-200 hover:text-gray-800 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null); // 'register', 'demo' or null

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const openRegisterModal = (e) => {
    e?.preventDefault();
    setActiveModal('register');
    setMenuOpen(false);
  };

  const openDemoModal = (e) => {
    e?.preventDefault();
    setActiveModal('demo');
  };

  return (
    <div className="min-h-screen bg-[#f9f9fa] text-[#231f20] overflow-x-hidden font-sans selection:bg-[#00a69c] selection:text-white">
      {/* Navbar con Glassmorphism */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'glass py-4 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center font-black text-[#00a69c] text-2xl border border-gray-200 shadow-sm relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#8dc63f]/20 to-[#00a69c]/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              IUT
            </div>
            <div className="font-bold leading-tight">
              <span className="text-[#00a69c] block text-xl tracking-tight">IUTSO</span>
              <span className="text-[#8dc63f] text-sm font-semibold tracking-wider uppercase">Marketing Lab</span>
            </div>
          </div>

          <div className="hidden md:flex gap-8 items-center bg-white/50 backdrop-blur-md px-8 py-3 rounded-full border border-white/40 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)]">
            {navLinks.map((link) => (
              <a key={link.text} href={link.href} className="text-sm font-semibold text-[#231f20]/70 hover:text-[#00a69c] transition-colors relative group">
                {link.text}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00a69c] transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <button onClick={openRegisterModal} className="px-6 py-3 bg-[#00a69c] text-white text-sm font-bold rounded-full hover:bg-[#00a69c]/90 transition-all duration-300 shadow-lg shadow-[#00a69c]/30 hover:shadow-[#00a69c]/50 hover:-translate-y-0.5 inline-flex items-center gap-2">
              Únete al Lab
            </button>
          </div>

          <button className="md:hidden text-[#231f20] p-2 bg-white rounded-full shadow-sm" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Menú Móvil */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl md:hidden pt-24 px-6 flex flex-col items-center"
          >
            {navLinks.map((link) => (
              <a key={link.text} href={link.href} onClick={() => setMenuOpen(false)} className="text-2xl font-bold py-4 text-[#231f20] hover:text-[#00a69c] transition-colors">
                {link.text}
              </a>
            ))}
            <button onClick={openRegisterModal} className="mt-8 px-8 py-4 bg-[#00a69c] text-white text-lg font-bold rounded-full shadow-lg shadow-[#00a69c]/30 w-full text-center">
              Únete al Lab
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="hero" className="pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto relative min-h-[90vh] flex items-center justify-center">
        <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-[#8dc63f]/15 rounded-full blur-[120px] -z-10 animate-pulse transition-all duration-1000"></div>
        <div className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-[#00a69c]/15 rounded-full blur-[100px] -z-10 animate-pulse transition-all duration-1000 delay-500"></div>

        <motion.div
          initial="hidden" animate="visible" variants={staggerContainer}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur border border-gray-100 text-[#00a69c] text-sm md:text-md font-bold mb-8 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#8dc63f] animate-ping"></span>
            Innovación + Estrategia
          </motion.div>
          <motion.h1 variants={fadeIn} className="text-[7.5vw] sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8 text-[#231f20] leading-tight flex flex-col items-center">
            <span className="whitespace-nowrap">Donde la teoría se</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00a69c] to-[#8dc63f] relative inline-block whitespace-nowrap">
              convierte en práctica.
              <svg className="absolute w-[95%] h-4 -bottom-1 left-2 text-[#8dc63f]/30" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00003 6.99999C41.7249 2.50346 122.951 -2.71617 198 6.99999" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </motion.h1>
          <motion.p variants={fadeIn} className="text-lg md:text-xl text-[#231f20]/60 mb-12 max-w-2xl mx-auto font-medium">
            El laboratorio de análisis de mercado y portafolio interactivo exclusivo para estudiantes de Marketing y Publicidad del IUTSO.
          </motion.p>
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button onClick={openDemoModal} className="px-8 py-4 bg-[#231f20] text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto">
              Explorar Investigaciones
            </button>
            <button onClick={openDemoModal} className="px-8 py-4 bg-white text-[#231f20] border-2 border-gray-100 rounded-full font-bold text-lg hover:border-[#00a69c]/30 hover:bg-gray-50 transition-all duration-300 w-full sm:w-auto">
              Ver Portafolios
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Tendencias de Marketing - Bento Grid */}
      <section id="tendencias" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Tendencias <span className="text-[#00a69c]">Digitales</span></h2>
            <p className="text-[#231f20]/60 font-medium text-lg leading-relaxed">Artículos, herramientas e insights descubiertos por nuestros estudiantes sobre la evolución de los medios digitales y el mercado.</p>
          </div>
          <button onClick={openDemoModal} className="hidden md:flex items-center gap-2 text-[#231f20] font-bold hover:text-[#00a69c] transition-colors group">
            Ver todos los artículos
            <span className="p-2 bg-white rounded-full shadow-sm group-hover:shadow-md transition-shadow">
              <TrendingUp size={20} />
            </span>
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-6 auto-rows-[300px] md:auto-rows-[minmax(250px,auto)]">
          {/* 1. Tarjeta Principal (AI) */}
          <motion.div onClick={openDemoModal} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="bento-card md:col-span-2 md:row-span-2 flex flex-col justify-between group overflow-hidden relative cursor-pointer min-h-[400px]">
            <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-gray-50 z-0"></div>
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-700 scale-150 rotate-12 group-hover:rotate-0">
              <TrendingUp size={300} className="text-[#00a69c]" />
            </div>
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-[#8dc63f]/10 text-[#8dc63f] font-bold text-xs rounded-lg uppercase tracking-wider mb-4 border border-[#8dc63f]/20">Proyección 2026</span>
              <h3 className="text-3xl md:text-5xl font-black mt-2 mb-6 leading-tight group-hover:text-[#00a69c] transition-colors">El impacto del AI en la creación de Contenido Local</h3>
              <p className="text-[#231f20]/70 text-lg mb-8 max-w-md leading-relaxed">Un estudio de campo: cómo la inteligencia artificial está redefiniendo los flujos de trabajo creativos de las agencias de publicidad emergentes en El Tigre.</p>

              <div className="flex gap-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#231f20] bg-white border border-gray-100 rounded-full px-4 py-2 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#00a69c]"></span> +40% Productividad
                </div>
                <div className="flex items-center gap-2 text-sm font-bold text-[#231f20] bg-white border border-gray-100 rounded-full px-4 py-2 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#8dc63f]"></span> ChatGPT & Midjourney
                </div>
              </div>
            </div>

            <div className="mt-8 relative z-10 flex items-center justify-between border-t border-gray-100 pt-6">
              <span className="flex items-center gap-2 font-bold text-[#00a69c] group-hover:translate-x-2 transition-transform">
                Leer Reporte Completo &rarr;
              </span>
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white shadow-sm flex items-center justify-center font-bold text-xs text-gray-500">MKT</div>
                <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white shadow-sm flex items-center justify-center font-bold text-xs text-gray-600">+3</div>
              </div>
            </div>
          </motion.div>

          {/* 2. Tarjeta: Marketing Móvil */}
          <motion.div onClick={openDemoModal} initial="hidden" whileInView="visible" viewport={{ once: true, delay: 0.1 }} variants={fadeIn} className="bento-card bg-white md:col-span-2 group cursor-pointer relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-start gap-4 z-10 relative">
              <div className="p-4 rounded-2xl bg-[#00a69c]/10 text-[#00a69c] group-hover:scale-110 group-hover:bg-[#00a69c] group-hover:text-white transition-all duration-300">
                <Smartphone size={32} />
              </div>
              <div>
                <span className="text-[#00a69c] text-xs font-bold uppercase tracking-wider">Estrategia</span>
                <h3 className="text-2xl font-bold mt-1 mb-2 group-hover:text-[#00a69c] transition-colors leading-tight">Optimización Móvil y Micro-momentos</h3>
                <p className="text-[#231f20]/60 text-sm leading-relaxed">Estrategias efectivas para captar la atención de la generación Z en compras impulsivas de menos de 10 segundos.</p>
              </div>
            </div>
            <div className="mt-6 z-10 relative text-sm font-bold text-[#00a69c] flex items-center justify-between">
              Leer artículo &rarr;
              <span className="text-gray-400 font-normal text-xs">Lectura de 3 min</span>
            </div>
          </motion.div>

          {/* 3. Tarjeta: SEO Local */}
          <motion.div onClick={openDemoModal} initial="hidden" whileInView="visible" viewport={{ once: true, delay: 0.15 }} variants={fadeIn} className="bento-card md:col-span-2 group cursor-pointer relative overflow-hidden flex flex-col justify-between bg-[#231f20] text-white border-none">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Search size={150} />
            </div>
            <div className="flex items-start gap-4 z-10 relative">
              <div className="p-4 rounded-2xl bg-white/10 text-white group-hover:bg-white group-hover:text-[#231f20] transition-colors duration-300">
                <MapPin size={32} />
              </div>
              <div>
                <span className="text-[#8dc63f] text-xs font-bold uppercase tracking-wider">SEO Local</span>
                <h3 className="text-2xl font-bold mt-1 mb-2 transition-colors leading-tight">Dominando Google Maps</h3>
                <p className="text-white/60 text-sm leading-relaxed">El 70% de las búsquedas en El Tigre son locales. Aprende cómo posicionar cualquier negocio físico en el top 3.</p>
              </div>
            </div>
          </motion.div>

          {/* 4. Tarjeta: TikTok vs IG */}
          <motion.div onClick={openDemoModal} initial="hidden" whileInView="visible" viewport={{ once: true, delay: 0.2 }} variants={fadeIn} className="bento-card bg-[#00a69c] text-white border-none group cursor-pointer overflow-hidden relative flex flex-col justify-between">
            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:scale-125 transition-transform duration-500">
              <Share2 size={120} />
            </div>
            <div className="relative z-10">
              <span className="px-2 py-1 bg-white/20 backdrop-blur rounded-md text-[10px] font-bold tracking-widest uppercase mb-4 inline-block shadow-sm">Social Media</span>
              <h3 className="text-2xl font-bold mb-3 leading-tight">TikTok vs Instagram Reels</h3>
              <p className="text-white/80 text-sm font-medium">Algoritmos al descubierto: ¿dónde deberías invertir tu presupuesto?</p>
            </div>
          </motion.div>

          {/* 5. Tarjeta: Branding */}
          <motion.div onClick={openDemoModal} initial="hidden" whileInView="visible" viewport={{ once: true, delay: 0.25 }} variants={fadeIn} className="bento-card bg-gray-50 group cursor-pointer overflow-hidden relative flex flex-col justify-between">
            <div className="relative z-10">
              <div className="w-10 h-10 rounded-full bg-[#8dc63f]/20 text-[#8dc63f] flex items-center justify-center mb-4">
                <PenTool size={20} />
              </div>
              <h3 className="text-xl font-bold mb-2 leading-tight">Psicología del Color</h3>
              <p className="text-[#231f20]/60 text-sm">El impacto oculto en el branding de marcas de consumo masivo.</p>
            </div>
          </motion.div>

          {/* 6. Tarjeta: Analítica Web */}
          <motion.div onClick={openDemoModal} initial="hidden" whileInView="visible" viewport={{ once: true, delay: 0.3 }} variants={fadeIn} className="bento-card md:col-span-2 group hover:shadow-xl relative overflow-hidden flex flex-col justify-between bg-gradient-to-br from-[#8dc63f] to-[#7fba30] text-white cursor-pointer border-none">
            <div className="absolute -bottom-10 -right-10 text-white/20 group-hover:-translate-y-4 group-hover:-translate-x-4 transition-transform duration-500">
              <BarChart size={200} />
            </div>
            <div className="z-10 relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur font-bold flex items-center justify-center">
                  <Briefcase size={20} className="text-white" />
                </div>
                <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-full text-[10px] font-bold tracking-widest uppercase">Métricas</span>
              </div>
              <h3 className="text-3xl font-black mb-3">Retorno de Inversión (ROI) Explicado</h3>
              <p className="text-white/90 text-md max-w-sm">Métricas que realmente importan para tu PYME y cómo alejarse de las métricas de vanidad que engañan a las marcas.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mercado El Tigre */}
      <section id="mercado" className="py-32 bg-[#231f20] text-white relative overflow-hidden mt-10 rounded-[3rem] mx-4 md:mx-12 lg:mx-auto max-w-[1400px]">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#00a69c]/20 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#8dc63f]/10 rounded-full blur-[100px] -z-10 -translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-20">
            <span className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/5 font-bold text-xs uppercase tracking-widest text-[#8dc63f] mb-6 inline-block">Observatorio Local</span>
            <h2 className="text-4xl md:text-6xl font-black mb-6">Mercado <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8dc63f] to-[#00a69c]">El Tigre</span></h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
              Datos reales, análisis de la competencia y oportunidades de mercado para negocios de nuestra región recolectados por nuestros investigadores.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { title: "Comportamiento del Consumidor", icon: Users, desc: "Análisis mensual de hábitos de compra en los principales centros comerciales de la ciudad.", stats: "+45%", label: "Compras impulsivas en fin de mes" },
              { title: "Zonas Comerciales Calientes", icon: Store, desc: "Mapeo interactivo de las áreas con mayor densidad de tráfico peatonal y apertura de nuevos locales.", stats: "Av. Fco. de Miranda", label: "Mayor concentración C3" },
              { title: "Emprendimiento Digital", icon: TrendingUp, desc: "Crecimiento sostenido de dark kitchens y tiendas de nicho operadas exclusivamente a través de Instagram.", stats: "+120%", label: "Nuevos negocios 100% digitales" },
            ].map((item, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true, delay: idx * 0.15 }} variants={fadeIn} onClick={openDemoModal} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-xl group cursor-pointer relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00a69c]/0 to-[#00a69c]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#8dc63f] to-[#00a69c] flex items-center justify-center mb-8 shadow-lg shadow-[#00a69c]/20 group-hover:scale-110 transition-transform">
                  <item.icon className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-white/60 text-sm mb-8 pb-8 border-b border-white/10 leading-relaxed min-h-[80px]">{item.desc}</p>
                <div>
                  <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#8dc63f] to-[#00a69c] mb-2">{item.stats}</div>
                  <div className="text-xs font-bold text-white/40 uppercase tracking-wider">{item.label}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button onClick={openDemoModal} className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur text-white rounded-full font-bold transition-all border border-white/10 inline-flex items-center gap-2 group">
              Acceder al observatorio completo
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </button>
          </div>
        </div>
      </section>

      {/* Vida Universitaria (Blog Style) */}
      <section id="vida-universitaria" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16 border-b border-gray-200 pb-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black mb-4">Vida Universitaria</h2>
            <p className="text-[#231f20]/60 font-medium text-lg lg:text-xl">Experiencias, casos de estudio y el día a día de nuestros futuros profesionales.</p>
          </div>
          <button onClick={openDemoModal} className="px-6 py-3 rounded-full border border-gray-300 font-bold hover:bg-[#231f20] hover:text-white transition-all text-sm mb-2">Ver todo el campus</button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            { img: "bg-slate-200 dark:bg-slate-800", tag: "Evento", title: "Seminario de Branding: Construyendo identidades sólidas", desc: "La semana pasada acompañamos a los alumnos del 3er semestre en el taller práctico de identidad visual. Descubre los resultados y las metodologías que emplearon para lanzar marcas locales al mundo digital.", date: "20 Abr 2026" },
            { img: "bg-[#00a69c]/20", tag: "Consejos", title: "5 herramientas esenciales que todo estudiante de Publicidad necesita", desc: "Desde analizadores de SEO básicos gratuitos hasta plataformas para organizar y planificar feeds de redes sociales. Un top 5 recomendado por nuestros mejores egresados.", date: "15 Abr 2026" },
            { img: "bg-[#8dc63f]/20", tag: "Portafolio", title: "Destacado del Mes: Campaña ficticia de Rebranding", desc: "Revisamos el increíble trabajo de María G. y su equipo en la propuesta de rebranding visual y comunicacional para una conocida panadería local de la ciudad de El Tigre.", date: "10 Abr 2026" }
          ].map((item, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true, delay: i * 0.1 }} variants={fadeIn} onClick={openDemoModal} className="group cursor-pointer flex flex-col h-full rounded-3xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 border border-transparent hover:border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 p-4 bg-white/50">
              <div className={`h-56 ${item.img} w-full relative mb-6 rounded-2xl overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-[#231f20]/40 to-transparent z-10 mix-blend-multiply opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-4 py-1.5 bg-white backdrop-blur-md rounded-full text-xs font-black text-[#231f20] uppercase tracking-wider shadow-sm">{item.tag}</span>
                </div>
              </div>
              <div className="px-2 flex flex-col flex-grow">
                <h3 className="text-2xl font-black mb-3 group-hover:text-[#00a69c] transition-colors leading-tight line-clamp-2">{item.title}</h3>
                <p className="text-[#231f20]/60 text-sm md:text-base mb-6 line-clamp-3 leading-relaxed flex-grow">{item.desc}</p>
                <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-[#00a69c]/10 text-[#00a69c] flex items-center justify-center font-black text-xs">
                    IUT
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#231f20]">Redacción IUTSO</div>
                    <div className="text-xs font-bold text-[#231f20]/40 uppercase tracking-wider mt-1">{item.date}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden bg-gradient-to-br from-[#00a69c] to-[#007a73]">
        <div className="absolute right-0 top-0 w-1/3 h-full bg-[#8dc63f] mix-blend-multiply opacity-50 blur-3xl rounded-full"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">¿Listo para aplicar tus conocimientos?</h2>
          <p className="text-white/80 text-xl font-medium max-w-2xl mx-auto mb-10">Sube tu proyecto, recibe feedback y conecta con la comunidad del IUTSO.</p>
          <button onClick={openRegisterModal} className="px-10 py-5 bg-white text-[#00a69c] rounded-full font-black text-lg hover:bg-gray-50 hover:scale-105 transition-transform shadow-2xl">
            Sube tu Portafolio
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-4 gap-12 mb-20 shrink-0">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-[#00a69c] rounded-xl flex items-center justify-center font-black text-white text-xl">
                IUT
              </div>
              <div className="font-bold leading-tight">
                <span className="text-[#231f20] block text-lg tracking-tight">IUTSO</span>
                <span className="text-[#8dc63f] text-xs font-semibold tracking-wider uppercase">Marketing Lab</span>
              </div>
            </div>
            <p className="text-[#231f20]/60 max-w-sm mb-8 font-medium leading-relaxed">Un espacio de innovación donde la teoría académica se encuentra con la realidad del mercado regional y digital.</p>
            <div className="flex gap-3">
              <a href="#" className="w-12 h-12 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center hover:bg-[#00a69c] hover:text-white hover:border-[#00a69c] transition-all group shadow-sm">
                <Share2 size={18} className="text-gray-500 group-hover:text-white" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6 text-[#231f20]">Explorar</h4>
            <ul className="space-y-4 text-[#231f20]/60 font-medium">
              <li><a href="#tendencias" className="hover:text-[#00a69c] transition-colors">Tendencias Digitales</a></li>
              <li><a href="#vida-universitaria" className="hover:text-[#00a69c] transition-colors">Blog Estudiantil</a></li>
              <li><a href="#mercado" className="hover:text-[#00a69c] transition-colors">Datos de Mercado</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6 text-[#231f20]">Institucional</h4>
            <ul className="space-y-4 text-[#231f20]/60 font-medium">
              <li><a href="#" className="hover:text-[#00a69c] transition-colors">Sobre el IUTSO</a></li>
              <li><a href="#" className="hover:text-[#00a69c] transition-colors">Carrera de Mercadotecnia</a></li>
              <li className="pt-6">
                <div className="inline-block px-4 py-2 rounded-xl bg-orange-50 border border-orange-200 text-orange-800 text-xs font-bold uppercase tracking-wider">
                  Campaña Electoral
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-center text-[#231f20]/40 text-sm font-semibold border-t border-gray-100 w-full pt-8 max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Instituto Universitario de Tecnología Superior de Oriente. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#00a69c]">Aviso de Privacidad</a>
            <a href="#" className="hover:text-[#00a69c]">Términos Legales</a>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <Modal
        isOpen={activeModal === 'register'}
        onClose={() => setActiveModal(null)}
        title="Únete al Marketing Lab"
      >
        <p className="text-[#231f20]/70 mb-6 font-medium">Completa este formulario para solicitar acceso a las herramientas del observatorio y subir tus proyectos al portafolio del IUTSO.</p>

        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setActiveModal(null); alert('Registro simulado con éxito.'); }}>
          <div className="space-y-1">
            <label className="text-sm font-bold text-[#231f20]">Nombre Completo</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User size={18} className="text-gray-400" />
              </div>
              <input type="text" required className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#00a69c] focus:ring-2 focus:ring-[#00a69c]/20 outline-none transition-all placeholder-gray-400 font-medium" placeholder="Ej. Ana Pérez" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-bold text-[#231f20]">Correo Institucional</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail size={18} className="text-gray-400" />
              </div>
              <input type="email" required className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#00a69c] focus:ring-2 focus:ring-[#00a69c]/20 outline-none transition-all placeholder-gray-400 font-medium" placeholder="estudiante@iutso.edu.ve" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-bold text-[#231f20]">Semestre Actual</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <GraduationCap size={18} className="text-gray-400" />
              </div>
              <select required defaultValue="" className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#00a69c] focus:ring-2 focus:ring-[#00a69c]/20 outline-none transition-all font-medium bg-white appearance-none">
                <option value="" disabled>Selecciona tu Trimestre</option>
                <option value="1">1er Trimestre</option>
                <option value="2">2do Trimestre</option>
                <option value="3">3er Trimestre</option>
                <option value="4">4to Trimestre</option>
                <option value="5">5to Trimestre</option>
                <option value="6">6to Trimestre</option>
              </select>
            </div>
          </div>

          <div className="pt-4">
            <button type="submit" className="w-full py-4 bg-gradient-to-r from-[#00a69c] to-[#008f85] text-white rounded-xl font-bold hover:shadow-lg hover:shadow-[#00a69c]/30 hover:-translate-y-0.5 transition-all text-lg duration-300">
              Enviar Solicitud
            </button>
          </div>
          <p className="text-xs text-center text-gray-400 mt-4 font-medium">Al enviar, aceptas las normativas del laboratorio del IUTSO.</p>
        </form>
      </Modal>

      <Modal
        isOpen={activeModal === 'demo'}
        onClose={() => setActiveModal(null)}
        title="Próximamente"
      >
        <div className="text-center py-6">
          <div className="w-20 h-20 bg-[#00a69c]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Briefcase size={40} className="text-[#00a69c]" />
          </div>
          <h4 className="text-2xl font-bold mb-3 tracking-tight">Contenido en Desarrollo</h4>
          <p className="text-[#231f20]/60 font-medium mb-8">Esta sección del observatorio estará disponible muy pronto para todos los estudiantes activos. ¡Mantente atento a las actualizaciones!</p>
          <button
            onClick={() => setActiveModal(null)}
            className="px-8 py-3 bg-[#231f20] text-white rounded-full font-bold hover:bg-gray-800 transition-colors"
          >
            Entendido
          </button>
        </div>
      </Modal>

    </div>
  );
}

export default App;
