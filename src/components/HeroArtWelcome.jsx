import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ChevronRight, Eye } from 'lucide-react';
import { ARTWORKS_DATA } from '../data/artworks';

export default function HeroArtWelcome({ onSelectArtwork, onOpenCatalog, theme = 'dark' }) {
  const isDark = theme === 'dark';

  const pieces = [
    {
      ...ARTWORKS_DATA[0],
      spotlight: 'rgba(217, 119, 6, 0.18)',
      eraLabel: 'Colección Latin Arts · Pieza 01',
      badge: 'Selección Principal · Galería'
    },
    {
      ...ARTWORKS_DATA[1],
      spotlight: 'rgba(99, 102, 241, 0.16)',
      eraLabel: 'Colección Latin Arts · Pieza 02',
      badge: 'Obra Destacada de Colección'
    },
    {
      ...ARTWORKS_DATA[2],
      spotlight: 'rgba(234, 179, 8, 0.18)',
      eraLabel: 'Colección Latin Arts · Pieza 03',
      badge: 'Curaduría Contemporánea'
    },
    {
      ...ARTWORKS_DATA[3],
      spotlight: 'rgba(16, 185, 129, 0.16)',
      eraLabel: 'Colección Latin Arts · Pieza 04',
      badge: 'Archivo Histórico Certificado'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const currentPiece = pieces[currentIndex];

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % pieces.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [isPaused, pieces.length]);

  return (
    <section 
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`relative w-full min-h-screen flex items-center justify-center pt-24 sm:pt-28 pb-12 sm:pb-16 px-5 sm:px-10 lg:px-14 2xl:px-20 overflow-hidden select-none transition-colors duration-500 ${
        isDark ? 'bg-black text-white' : 'bg-[#faf9f6] text-neutral-900'
      }`}
    >
      
      {/* 1. ATMÓSFERA & SPOTLIGHT TRAS LA OBRA */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPiece.id}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.15 }}
            transition={{ duration: 1.5 }}
            className="absolute top-1/2 right-1/2 lg:right-1/4 translate-x-1/2 lg:translate-x-0 -translate-y-1/2 w-[550px] sm:w-[750px] h-[550px] sm:h-[750px] rounded-full blur-[160px]"
            style={{ backgroundColor: currentPiece.spotlight }}
          />
        </AnimatePresence>

        <div 
          className={`absolute inset-0 ${isDark ? 'opacity-[0.025]' : 'opacity-[0.035]'}`}
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, ${isDark ? 'white' : 'black'} 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* 2. GRID PRINCIPAL: RESPONSIVO EN PC Y MÓVIL */}
      <div className="relative z-10 w-full max-w-[1700px] mx-auto my-auto">
        
        {/* En móvil: flex en columna con orden visual óptimo (Título -> Pintura -> Acciones)
            En PC: grid-cols-12 clásico (Título izquierda -> Pintura derecha) */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          
          {/* ===================================================
              SECCIÓN TÍTULO (En PC a la izquierda / En móvil arriba)
              =================================================== */}
          <div className="w-full lg:col-span-5 space-y-5 sm:space-y-7 text-left order-1">
            
            {/* Tag de Categoría */}
            <div className="flex items-center gap-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-widest opacity-60">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Coleccionismo Privado · Alta Época</span>
            </div>

            {/* Titular */}
            <div className="space-y-2">
              <h1 className="font-serif text-3xl sm:text-6xl 2xl:text-7xl font-light tracking-tight leading-[1.06]">
                El Esplendor del <br />
                <span className="italic font-normal opacity-90 underline decoration-current/20 underline-offset-8">
                  Arte Virreinal.
                </span>
              </h1>
            </div>

            {/* Ficha Dinámica de la Obra (Visible en PC aquí, en móvil abajo de la obra) */}
            <div className="hidden lg:block min-h-[95px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPiece.id}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-1.5 border-l-2 border-current/30 pl-4 py-1"
                >
                  <span className="text-[10px] font-mono tracking-widest uppercase opacity-50 block">
                    {currentPiece.badge}
                  </span>
                  <h2 className="font-serif text-2xl xl:text-3xl font-light leading-snug">
                    {currentPiece.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-serif italic opacity-70">
                    {currentPiece.eraLabel}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Botones de Acción Desktop */}
            <div className="hidden lg:flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#pinacoteca"
                className={`font-semibold px-8 py-4 text-xs tracking-curatorial uppercase transition-all duration-300 flex items-center gap-3 shadow-2xl cursor-pointer ${
                  isDark 
                    ? 'bg-white hover:bg-museum-200 text-black shadow-white/10' 
                    : 'bg-neutral-900 hover:bg-neutral-800 text-white shadow-neutral-900/20'
                }`}
              >
                <span>Explorar Pinacoteca</span>
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </a>

              <a
                href="#/catalogo"
                onClick={(e) => {
                  if (onOpenCatalog) {
                    e.preventDefault();
                    onOpenCatalog();
                  }
                }}
                className={`border px-7 py-4 text-xs tracking-curatorial uppercase font-medium transition-all duration-300 flex items-center gap-2 cursor-pointer backdrop-blur-md ${
                  isDark
                    ? 'border-white/30 hover:border-white text-white hover:bg-white/10 bg-white/5'
                    : 'border-black/20 hover:border-black text-neutral-900 hover:bg-black/5 bg-black/5'
                }`}
              >
                <span>Catálogo Completo</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            {/* Selector de Obras Desktop */}
            <div className="hidden lg:flex items-center gap-3 pt-3">
              {pieces.map((piece, idx) => (
                <button
                  key={piece.id}
                  onClick={() => setCurrentIndex(idx)}
                  className="group relative py-2 transition-all cursor-pointer"
                  title={piece.title}
                  aria-label={`Ver ${piece.title}`}
                >
                  <div className={`h-1 rounded-full transition-all duration-500 ${
                    currentIndex === idx 
                      ? isDark ? 'w-12 bg-white' : 'w-12 bg-black'
                      : isDark ? 'w-4 bg-white/20 group-hover:bg-white/50' : 'w-4 bg-black/20 group-hover:bg-black/50'
                  }`} />
                </button>
              ))}
              <span className="text-[10px] font-mono opacity-50 pl-2">
                0{currentIndex + 1} / 0{pieces.length}
              </span>
            </div>

          </div>

          {/* ===================================================
              SECCIÓN OBRA MAESTRA (En PC a la derecha / En móvil al centro)
              =================================================== */}
          <div className="w-full lg:col-span-7 flex items-center justify-center relative order-2">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPiece.id}
                initial={{ opacity: 0, scale: 0.93, filter: 'blur(10px)', y: 15 }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
                exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)', y: -15 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onSelectArtwork(currentPiece)}
                title="Click para examinar en aumento HD"
                className="relative cursor-pointer group flex items-center justify-center w-full max-w-2xl h-[42vh] sm:h-[55vh] lg:h-[65vh] xl:h-[72vh]"
              >
                
                {/* LA PURA IMAGEN CON SOMBRA ELEGANTE SUPER PRO */}
                <img
                  src={currentPiece.coverImage}
                  alt={currentPiece.title}
                  className={`max-w-full max-h-full object-contain filter contrast-[1.08] transition-all duration-700 group-hover:scale-105 ${
                    isDark
                      ? 'drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)]'
                      : 'drop-shadow-[0_25px_50px_rgba(0,0,0,0.22)]'
                  }`}
                />

                {/* Botón flotante Lupa */}
                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className={`px-3 py-1.5 backdrop-blur-xl border text-[10px] font-mono uppercase tracking-widest flex items-center gap-1.5 shadow-2xl ${
                    isDark 
                      ? 'bg-black/90 text-white border-white/30' 
                      : 'bg-white/95 text-black border-black/30'
                  }`}>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Lupa HD</span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

          {/* ===================================================
              SECCIÓN ACCIONES MÓVIL (Solo visible en pantallas pequeñas)
              =================================================== */}
          <div className="w-full lg:hidden space-y-4 text-center order-3 pt-2">
            
            {/* Título de la obra activa en móvil */}
            <div className="space-y-1">
              <h3 className="font-serif text-xl sm:text-2xl font-light">
                {currentPiece.title}
              </h3>
              <p className="text-xs font-serif italic opacity-70">
                {currentPiece.eraLabel}
              </p>
            </div>

            {/* Botones de Acción Móvil */}
            <div className="space-y-2.5 pt-2">
              <a
                href="#pinacoteca"
                className={`w-full py-3.5 px-6 font-semibold text-xs tracking-curatorial uppercase transition-all flex items-center justify-center gap-2 shadow-xl ${
                  isDark ? 'bg-white text-black' : 'bg-neutral-900 text-white'
                }`}
              >
                <span>Explorar Pinacoteca</span>
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </a>

              <a
                href="#/catalogo"
                onClick={(e) => {
                  if (onOpenCatalog) {
                    e.preventDefault();
                    onOpenCatalog();
                  }
                }}
                className={`w-full py-3 px-6 border text-xs tracking-curatorial uppercase font-medium flex items-center justify-center gap-2 ${
                  isDark ? 'border-white/20 text-white' : 'border-black/20 text-neutral-900'
                }`}
              >
                <span>Catálogo Completo</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            {/* Selector de Puntos en Móvil */}
            <div className="flex items-center justify-center gap-2 pt-2">
              {pieces.map((piece, idx) => (
                <button
                  key={piece.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`transition-all duration-300 cursor-pointer ${
                    currentIndex === idx 
                      ? isDark ? 'w-8 h-1.5 bg-white rounded-full' : 'w-8 h-1.5 bg-black rounded-full' 
                      : isDark ? 'w-2 h-1.5 bg-white/30 rounded-full' : 'w-2 h-1.5 bg-black/30 rounded-full'
                  }`}
                  aria-label={`Ver obra 0${idx + 1}`}
                />
              ))}
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
