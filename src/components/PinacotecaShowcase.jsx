import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Eye, ShoppingBag, MessageSquare, ShieldCheck, Check, 
  ZoomIn, ArrowDown, ChevronRight, ChevronLeft 
} from 'lucide-react';
import { ARTWORKS_DATA, GALLERY_INFO } from '../data/artworks';
import { formatArtworkPrice } from '../utils/currency';

export default function PinacotecaShowcase({
  currency,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onSelectArtwork,
  onOpenInquire,
  onOpenCatalog,
  theme = 'dark'
}) {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileVisibleCount, setMobileVisibleCount] = useState(3);

  const isDark = theme === 'dark';
  const filteredArtworks = ARTWORKS_DATA;

  const activeArtwork = filteredArtworks[activeIndex] || filteredArtworks[0];
  const isItemInCart = (id) => cart.some((item) => item.id === id);

  // Escuchar el scroll del contenedor para fijar la pantalla (Sticky Scrollytelling en PC)
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const scrollableDistance = rect.height - windowHeight;

      if (scrollableDistance <= 0) return;

      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / scrollableDistance));
      setScrollProgress(progress);

      const totalItems = filteredArtworks.length;
      if (totalItems > 0) {
        const index = Math.min(
          totalItems - 1,
          Math.floor(progress * totalItems)
        );
        setActiveIndex(index);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [filteredArtworks.length]);

  const scrollToArtworkIndex = (index) => {
    if (!containerRef.current) return;
    const windowHeight = window.innerHeight;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollableDistance = containerRef.current.scrollHeight - windowHeight;
    const targetScroll = (index / Math.max(1, filteredArtworks.length - 1)) * scrollableDistance;
    const containerTop = window.scrollY + rect.top;

    window.scrollTo({
      top: containerTop + targetScroll + 10,
      behavior: 'smooth'
    });
  };

  const handleNextArtwork = () => {
    if (activeIndex < filteredArtworks.length - 1) {
      scrollToArtworkIndex(activeIndex + 1);
    }
  };

  const handlePrevArtwork = () => {
    if (activeIndex > 0) {
      scrollToArtworkIndex(activeIndex - 1);
    }
  };

  const handleWhatsAppInquiry = (art) => {
    const text = encodeURIComponent(
      `Hola Latin Arts & Antiques. Me interesa adquirir la obra maestra "${art.title}" (${art.school}, ${art.price}) [Ref: ${art.id}]. ¿Podrían brindarme información de disponibilidad, peritaje y logística?`
    );
    const phone = GALLERY_INFO.whatsapp.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  const handleShowMoreMobile = () => {
    setMobileVisibleCount((prev) => Math.min(filteredArtworks.length, prev + 3));
  };

  return (
    <section 
      id="pinacoteca" 
      className={`relative transition-colors duration-500 ${
        isDark ? 'bg-black text-white' : 'bg-[#faf9f6] text-neutral-900'
      }`}
    >
      
      {/* ========================================================
          EXPERIENCIA PC / DESKTOP: STICKY SCROLLYTELLING FIJO
          PERFECTAMENTE CENTRADO & SIN EL PSEUDO-MENÚ
          ======================================================== */}
      <div 
        ref={containerRef} 
        className="hidden lg:block relative"
        style={{ height: `${Math.max(4, filteredArtworks.length) * 60}vh` }}
      >
        {/* VIEWPORT FIJO (STICKY FULLSCREEN) */}
        <div className={`sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden px-8 xl:px-16 2xl:px-24 py-6 select-none transition-colors duration-500 ${
          isDark 
            ? 'bg-gradient-to-b from-black via-[#08080a] to-black' 
            : 'bg-gradient-to-b from-[#faf9f6] via-[#f4f2ee] to-[#faf9f6]'
        }`}>
          
          {/* 1. TOP CURATORIAL HUD */}
          <div className={`w-full max-w-[1700px] mx-auto flex items-center justify-between border-b pb-4 z-20 ${
            isDark ? 'border-white/10' : 'border-black/10'
          }`}>
            
            {/* Título de la Pinacoteca */}
            <div className="flex items-center gap-3.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <div>
                <span className={`text-[10px] font-mono uppercase tracking-widest block ${
                  isDark ? 'text-museum-400' : 'text-neutral-500'
                }`}>
                  Pinacoteca Principal · Recorrido Continuo
                </span>
                <h2 className="font-serif text-xl xl:text-2xl font-light tracking-wide">
                  Obras Maestras Virreinales
                </h2>
              </div>
            </div>

            {/* Contador & Flechas de Cambio Rápido */}
            <div className="flex items-center gap-4 text-xs font-mono">
              <span className="tracking-widest">
                <strong className="text-sm">{String(activeIndex + 1).padStart(2, '0')}</strong>
                <span className="opacity-50"> / {String(filteredArtworks.length).padStart(2, '0')}</span>
              </span>

              <div className={`flex items-center border ${isDark ? 'border-white/20' : 'border-black/20'}`}>
                <button
                  onClick={handlePrevArtwork}
                  disabled={activeIndex === 0}
                  className={`p-1.5 transition-colors disabled:opacity-20 cursor-pointer ${
                    isDark ? 'hover:bg-white hover:text-black' : 'hover:bg-black hover:text-white'
                  }`}
                  title="Obra anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextArtwork}
                  disabled={activeIndex === filteredArtworks.length - 1}
                  className={`p-1.5 transition-colors disabled:opacity-20 cursor-pointer border-l ${
                    isDark 
                      ? 'border-white/20 hover:bg-white hover:text-black' 
                      : 'border-black/20 hover:bg-black hover:text-white'
                  }`}
                  title="Siguiente obra"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* 2. SPLIT-SCREEN MONUMENTAL EQUILIBRADO Y CENTRADO (50/50) */}
          <div className="w-full max-w-[1700px] mx-auto flex-1 grid grid-cols-12 gap-10 xl:gap-20 items-center my-auto py-4 z-10">
            
            {/* LADO IZQUIERDO (COL 6): PINTURA EN GRAN FORMATO CENTRADA */}
            <div className="col-span-6 h-full max-h-[75vh] flex items-center justify-center relative">
              
              {/* Halo de luz cálida de museo tras el cuadro */}
              <div className="absolute w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeArtwork.id}
                  initial={{ opacity: 0, scale: 0.93, filter: 'blur(8px)', y: 15 }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
                  exit={{ opacity: 0, scale: 1.05, filter: 'blur(6px)', y: -15 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full h-full max-h-[72vh] flex flex-col justify-center items-center"
                >
                  {/* Marco de Galería con Proporción Equilibrada */}
                  <div className={`relative group p-4 border shadow-2xl backdrop-blur-sm max-h-full flex flex-col items-center ${
                    isDark 
                      ? 'bg-neutral-950/80 border-white/20 shadow-black' 
                      : 'bg-white border-neutral-300 shadow-neutral-400/20'
                  }`}>
                    
                    <div className="relative overflow-hidden aspect-[4/5] max-h-[58vh] bg-neutral-900 flex items-center justify-center">
                      <img
                        src={activeArtwork.coverImage}
                        alt={activeArtwork.title}
                        className="w-full h-full object-contain filter contrast-[1.06] transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* Viñeta interna */}
                      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_50px_rgba(0,0,0,0.7)]" />

                      {/* Badge de Disponibilidad */}
                      <div className="absolute top-3 left-3">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-mono uppercase tracking-widest backdrop-blur-md border ${
                          activeArtwork.status === 'Disponible'
                            ? 'bg-emerald-950/90 text-emerald-300 border-emerald-500/40'
                            : 'bg-amber-950/90 text-amber-300 border-amber-500/40'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${activeArtwork.status === 'Disponible' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                          {activeArtwork.status}
                        </span>
                      </div>

                      {/* Botón Lupa HD */}
                      <button
                        onClick={() => onSelectArtwork(activeArtwork)}
                        className="absolute bottom-3 right-3 bg-black/80 hover:bg-white hover:text-black text-white border border-white/30 hover:border-white px-3 py-2 backdrop-blur-md transition-all shadow-xl flex items-center gap-2 text-xs font-mono tracking-widest uppercase cursor-pointer"
                        title="Examinar con lupa HD y simulador en pared"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span className="text-[10px]">Inspección HD</span>
                      </button>
                    </div>

                    {/* Ficha técnica al pie del cuadro */}
                    <div className={`mt-3 pt-2 w-full border-t flex items-center justify-between text-xs font-mono ${
                      isDark ? 'border-white/10 text-museum-400' : 'border-black/10 text-neutral-600'
                    }`}>
                      <span className="truncate pr-4">{activeArtwork.dimensions} · {activeArtwork.medium.split(',')[0]}</span>
                      <span className="shrink-0 font-medium">Ref: {activeArtwork.id}</span>
                    </div>

                  </div>
                </motion.div>
              </AnimatePresence>

            </div>

            {/* LADO DERECHO (COL 6): FICHA CURATORIAL & ADQUISICIÓN CENTRADA */}
            <div className="col-span-6 relative pr-4 xl:pr-10">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeArtwork.id}
                  initial={{ opacity: 0, x: 25, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: -25, filter: 'blur(4px)' }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6 max-w-xl"
                >
                  {/* Tag Curatorial */}
                  <div className={`flex items-center justify-between border-b pb-3 ${
                    isDark ? 'border-white/10 text-museum-400' : 'border-black/10 text-neutral-500'
                  }`}>
                    <span className="text-[11px] font-mono tracking-widest uppercase">
                      {activeArtwork.school}
                    </span>
                    <span className="text-xs font-mono">
                      {activeArtwork.century}
                    </span>
                  </div>

                  {/* Título & Artista */}
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-3xl xl:text-4xl font-light leading-snug">
                      {activeArtwork.title}
                    </h3>
                    <p className={`text-base font-sans italic ${isDark ? 'text-museum-300' : 'text-neutral-600'}`}>
                      {activeArtwork.artist}
                    </p>
                  </div>

                  {/* Descripción Curatorial */}
                  <p className={`text-sm font-sans leading-relaxed font-light line-clamp-4 ${
                    isDark ? 'text-museum-300' : 'text-neutral-700'
                  }`}>
                    {activeArtwork.description}
                  </p>

                  {/* Caja de Certificación ICOM & CITES */}
                  <div className={`p-3.5 border space-y-1.5 text-xs font-mono ${
                    isDark ? 'bg-white/[0.03] border-white/10' : 'bg-black/[0.03] border-black/10'
                  }`}>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Certificado de Autenticidad Histórica Oficial</span>
                    </div>
                    <div className={`text-[11px] font-sans pl-6 ${isDark ? 'text-museum-400' : 'text-neutral-600'}`}>
                      Procedencia: {activeArtwork.provenance}
                    </div>
                  </div>

                  {/* Precio Dinámico Convertido */}
                  <div className="pt-1">
                    <span className={`text-[10px] font-mono uppercase tracking-widest block mb-1 ${
                      isDark ? 'text-museum-400' : 'text-neutral-500'
                    }`}>
                      Cotización Oficial ({currency})
                    </span>
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-3xl xl:text-4xl font-light">
                        {formatArtworkPrice(activeArtwork.price, currency)}
                      </span>
                      <span className={`text-[11px] font-mono ${isDark ? 'text-museum-500' : 'text-neutral-500'}`}>
                        (Envío asegurado & Peritaje ICOM)
                      </span>
                    </div>
                  </div>

                  {/* Acciones de Adquisición */}
                  <div className="space-y-3 pt-2">
                    
                    {/* Botón Principal Carrito */}
                    <button
                      onClick={() => {
                        if (isItemInCart(activeArtwork.id)) {
                          onRemoveFromCart(activeArtwork.id);
                        } else {
                          onAddToCart(activeArtwork);
                        }
                      }}
                      className={`w-full py-4 px-6 text-xs tracking-curatorial uppercase font-semibold transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer shadow-xl ${
                        isItemInCart(activeArtwork.id)
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50 hover:bg-emerald-900'
                          : isDark
                            ? 'bg-white hover:bg-museum-200 text-black'
                            : 'bg-neutral-900 hover:bg-neutral-800 text-white'
                      }`}
                    >
                      {isItemInCart(activeArtwork.id) ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>En tu Colección Privada (Quitar)</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>Agregar a mi Colección</span>
                        </>
                      )}
                    </button>

                    {/* Botones Secundarios */}
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => handleWhatsAppInquiry(activeArtwork)}
                        className={`py-3 px-4 border text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                          isDark 
                            ? 'border-white/20 hover:border-white text-white hover:bg-white/10' 
                            : 'border-black/20 hover:border-black text-neutral-900 hover:bg-black/5'
                        }`}
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>WhatsApp Perito</span>
                      </button>

                      <button
                        onClick={() => onOpenInquire(activeArtwork)}
                        className={`py-3 px-4 border text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                          isDark 
                            ? 'border-white/20 hover:border-white text-white hover:bg-white/10' 
                            : 'border-black/20 hover:border-black text-neutral-900 hover:bg-black/5'
                        }`}
                      >
                        <span>Cita Privada</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>

                </motion.div>
              </AnimatePresence>

            </div>

          </div>

          {/* 3. BARRA INFERIOR DE PROGRESO */}
          <div className={`w-full max-w-[1700px] mx-auto border-t pt-4 flex items-center justify-between text-xs font-mono z-20 ${
            isDark ? 'border-white/10 text-museum-400' : 'border-black/10 text-neutral-600'
          }`}>
            
            {/* Mensaje de desplazamiento */}
            <div className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${isDark ? 'bg-white' : 'bg-black'}`} />
              <span className="text-[11px] uppercase tracking-wider">
                Desplaza la rueda del ratón para alternar entre obras maestras
              </span>
            </div>

            {/* Píldoras de Navegación Rápida por Cuadro */}
            <div className="flex items-center gap-2">
              {filteredArtworks.map((art, idx) => (
                <button
                  key={art.id}
                  onClick={() => scrollToArtworkIndex(idx)}
                  className={`group relative py-1 px-2.5 transition-all cursor-pointer ${
                    activeIndex === idx
                      ? 'font-bold underline'
                      : 'opacity-50 hover:opacity-100'
                  }`}
                  title={art.title}
                >
                  <span className="text-[10px] tracking-widest">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  
                  {/* Línea indicadora activa */}
                  <div className={`h-[2px] mt-0.5 transition-all ${
                    activeIndex === idx ? (isDark ? 'w-full bg-white' : 'w-full bg-black') : 'w-0'
                  }`} />
                </button>
              ))}
            </div>

            {/* Indicador de Porcentaje Total */}
            <div className="text-right text-[11px] font-mono opacity-60">
              <span>{Math.round(scrollProgress * 100)}% Recorrido</span>
            </div>

          </div>

        </div>
      </div>

      {/* ========================================================
          EXPERIENCIA MÓVIL / SMARTPHONE: SCROLL CON ANIMACIONES REVEAL
          Cada tarjeta aparece suavemente con slide-up & fade al bajar
          ======================================================== */}
      <div className="lg:hidden py-16 px-5 sm:px-8 max-w-xl mx-auto space-y-12">
        
        {/* Cabecera Móvil Animada al Scroll */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className={`space-y-3 pb-6 border-b ${isDark ? 'border-white/10' : 'border-black/10'}`}
        >
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest opacity-60">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Pinacoteca & Colección Principal</span>
          </div>
          <h2 className="font-serif text-3xl font-light">
            Obras Maestras Virreinales
          </h2>
          <p className="text-xs opacity-75 font-sans leading-relaxed">
            Explora cada pieza con su ficha técnica, certificación y opción de cotización directa.
          </p>
        </motion.div>

        {/* Lista de Tarjetas Móviles con Animación de Entrada Suave al Bajar */}
        <div className="space-y-14">
          {filteredArtworks.slice(0, mobileVisibleCount).map((artwork) => {
            const inCart = isItemInCart(artwork.id);

            return (
              <motion.article 
                key={artwork.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className={`border p-5 shadow-2xl space-y-5 ${
                  isDark ? 'bg-neutral-950 border-white/15' : 'bg-white border-neutral-300'
                }`}
              >
                {/* Imagen */}
                <div className="relative aspect-[4/5] bg-neutral-900 overflow-hidden flex items-center justify-center">
                  <img
                    src={artwork.coverImage}
                    alt={artwork.title}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />

                  {/* Badge Status */}
                  <div className="absolute top-3 left-3">
                    <span className={`inline-block px-2.5 py-0.5 text-[9px] font-mono uppercase tracking-widest backdrop-blur-md border ${
                      artwork.status === 'Disponible'
                        ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/30'
                        : 'bg-amber-950/80 text-amber-300 border-amber-500/30'
                    }`}>
                      {artwork.status}
                    </span>
                  </div>

                  {/* Lupa Móvil */}
                  <button
                    onClick={() => onSelectArtwork(artwork)}
                    className="absolute bottom-3 right-3 bg-black/80 text-white p-2 border border-white/30 text-xs flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-mono">Ver HD</span>
                  </button>
                </div>

                {/* Ficha Editorial Móvil */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-mono opacity-60">
                    <span>{artwork.school}</span>
                    <span>{artwork.century}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-light">
                    {artwork.title}
                  </h3>

                  <p className="text-xs italic opacity-75 font-sans">
                    {artwork.artist}
                  </p>

                  <p className="text-xs opacity-75 font-sans leading-relaxed line-clamp-3">
                    {artwork.description}
                  </p>

                  {/* Precio Móvil */}
                  <div className={`pt-2 border-t flex items-baseline justify-between ${isDark ? 'border-white/10' : 'border-black/10'}`}>
                    <span className="text-[10px] font-mono uppercase opacity-60">Precio</span>
                    <span className="font-serif text-2xl">
                      {formatArtworkPrice(artwork.price, currency)}
                    </span>
                  </div>

                  {/* Acciones Móviles */}
                  <div className="pt-2 space-y-2">
                    <button
                      onClick={() => {
                        if (inCart) {
                          onRemoveFromCart(artwork.id);
                        } else {
                          onAddToCart(artwork);
                        }
                      }}
                      className={`w-full py-3 px-4 text-xs font-mono uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-2 ${
                        inCart
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50'
                          : isDark ? 'bg-white text-black' : 'bg-black text-white'
                      }`}
                    >
                      {inCart ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                      <span>{inCart ? 'En tu Colección' : 'Agregar a Colección'}</span>
                    </button>

                    <button
                      onClick={() => handleWhatsAppInquiry(artwork)}
                      className={`w-full py-2.5 px-4 border text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 ${
                        isDark ? 'border-white/20 text-white' : 'border-black/20 text-neutral-900'
                      }`}
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Consultar por WhatsApp</span>
                    </button>
                  </div>

                </div>

              </motion.article>
            );
          })}
        </div>

        {/* Botón Móvil "Ver Más Obras" */}
        {mobileVisibleCount < filteredArtworks.length ? (
          <div className="text-center pt-4">
            <button
              onClick={handleShowMoreMobile}
              className={`w-full border py-4 px-6 text-xs font-mono uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl ${
                isDark 
                  ? 'bg-white/10 hover:bg-white hover:text-black text-white border-white/20' 
                  : 'bg-black/5 hover:bg-black hover:text-white text-neutral-900 border-black/20'
              }`}
            >
              <span>Mostrar Más Obras Maestras ({filteredArtworks.length - mobileVisibleCount} restantes)</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>
          </div>
        ) : (
          <div className={`text-center pt-6 pb-2 text-xs font-mono border-t ${isDark ? 'border-white/10 text-museum-400' : 'border-black/10 text-neutral-600'}`}>
            <span>Has explorado toda la selección de la Pinacoteca.</span>
            <div className="pt-3">
              <a 
                href="#/catalogo" 
                onClick={(e) => {
                  if (onOpenCatalog) {
                    e.preventDefault();
                    onOpenCatalog();
                  }
                }}
                className="underline hover:opacity-75 cursor-pointer"
              >
                Ver Catálogo Razonado Completo →
              </a>
            </div>
          </div>
        )}

      </div>

    </section>
  );
}
