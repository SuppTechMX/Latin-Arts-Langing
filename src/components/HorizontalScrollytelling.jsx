import React, { useRef, useEffect, useState } from 'react';
import { ARTWORKS_DATA } from '../data/artworks';
import { Eye, ChevronRight, ChevronLeft } from 'lucide-react';

export default function HorizontalScrollytelling({ onSelectArtwork }) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeArtworkIndex, setActiveArtworkIndex] = useState(0);
  const [maxTranslatePx, setMaxTranslatePx] = useState(0);

  // Calcular el ancho real exacto que debe recorrer la pista para que la última obra
  // quede perfectamente centrada/alineada al final SIN dejar espacio negro vacío
  useEffect(() => {
    const calculateMaxTranslate = () => {
      if (!trackRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const viewportWidth = window.innerWidth;
      // Padding lateral para que la última tarjeta descanse con aire a la derecha
      const paddingRight = Math.min(100, viewportWidth * 0.1);
      const maxDistance = Math.max(0, trackWidth - viewportWidth + paddingRight);
      setMaxTranslatePx(maxDistance);
    };

    calculateMaxTranslate();
    window.addEventListener('resize', calculateMaxTranslate);
    return () => window.removeEventListener('resize', calculateMaxTranslate);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollableDistance = rect.height - windowHeight;
      
      const currentScroll = -rect.top;
      
      if (totalScrollableDistance <= 0) return;

      const progress = Math.max(0, Math.min(1, currentScroll / totalScrollableDistance));
      setScrollProgress(progress);

      const index = Math.min(
        ARTWORKS_DATA.length - 1,
        Math.floor(progress * (ARTWORKS_DATA.length - 0.1))
      );
      setActiveArtworkIndex(index);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollNextStep = () => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const step = (rect.height - window.innerHeight) / (ARTWORKS_DATA.length - 1);
    window.scrollBy({ top: step, behavior: 'smooth' });
  };

  const scrollPrevStep = () => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const step = (rect.height - window.innerHeight) / (ARTWORKS_DATA.length - 1);
    window.scrollBy({ top: -step, behavior: 'smooth' });
  };

  // El desplazamiento exacto en píxeles: nunca supera el ancho exacto de las obras
  const currentTranslateX = scrollProgress * maxTranslatePx;

  return (
    <section 
      ref={containerRef} 
      id="recorrido-horizontal"
      className="relative bg-black text-white"
      // Altura ajustada: suficiente para un recorrido suave de 8 obras sin espacio muerto al final
      style={{ height: `${(ARTWORKS_DATA.length * 45) + 100}vh` }}
    >
      {/* CONTENEDOR STICKY: Se ancla a pantalla completa */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-10 px-6 sm:px-12 bg-black select-none">
        
        {/* Cabecera del Scrollytelling */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between border-b border-white/15 pb-4 z-20">
          <div>
            <span className="text-[10px] tracking-widest-plus uppercase text-museum-400 font-mono block mb-1">
              Recorrido Guiado · Scrollytelling
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-light text-white">
              Pinacoteca Virreinal & Alta Época
            </h2>
          </div>

          <div className="mt-3 sm:mt-0 flex items-center gap-4 sm:gap-6 text-xs font-mono text-museum-400">
            <div className="flex items-center gap-1">
              <button 
                onClick={scrollPrevStep}
                title="Obra anterior"
                aria-label="Obra anterior"
                className="p-1.5 border border-white/20 hover:border-white text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={scrollNextStep}
                title="Siguiente obra"
                aria-label="Siguiente obra"
                className="p-1.5 border border-white/20 hover:border-white text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <span>
              Obra <strong className="text-white">0{activeArtworkIndex + 1}</strong> / 0{ARTWORKS_DATA.length}
            </span>
            <div className="w-28 h-[2px] bg-white/20 relative overflow-hidden hidden sm:block">
              <div 
                className="absolute top-0 bottom-0 left-0 bg-white transition-all duration-75"
                style={{ width: `${scrollProgress * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* PISTA HORIZONTAL DINÁMICA: Se desplaza con píxeles exactos */}
        <div className="relative flex-1 flex items-center overflow-visible my-auto">
          <div 
            ref={trackRef}
            className="flex items-center gap-8 sm:gap-14 transition-transform duration-75 ease-out will-change-transform pl-4 pr-12"
            style={{
              transform: `translate3d(-${currentTranslateX}px, 0, 0)`
            }}
          >
            {ARTWORKS_DATA.map((artwork, idx) => {
              const isFocused = idx === activeArtworkIndex;
              return (
                <div
                  key={artwork.id}
                  onClick={() => onSelectArtwork(artwork)}
                  className={`relative flex-shrink-0 cursor-pointer transition-all duration-300 flex flex-col justify-center ${
                    isFocused ? 'scale-100 opacity-100' : 'scale-95 opacity-60 hover:opacity-90'
                  }`}
                  style={{ width: 'clamp(300px, 32vw, 480px)' }}
                >
                  {/* Marco de Museo */}
                  <div className="relative aspect-[4/5] bg-museum-950 border border-white/20 overflow-hidden shadow-2xl group">
                    <img
                      src={artwork.coverImage}
                      alt={artwork.title}
                      className="w-full h-full object-contain filter group-hover:scale-105 transition-transform duration-700 ease-out p-3"
                    />

                    {/* Número Artístico */}
                    <span className="absolute -bottom-6 -right-4 font-serif text-8xl text-white/5 pointer-events-none select-none font-bold">
                      0{idx + 1}
                    </span>

                    {/* Badge de Época */}
                    <div className="absolute top-4 left-4">
                      <span className="text-[10px] tracking-widest-plus uppercase px-3 py-1 font-mono backdrop-blur-md bg-black/80 text-white border border-white/20">
                        {artwork.century}
                      </span>
                    </div>

                    {/* Hover Action */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                      <span className="bg-white text-black text-xs tracking-curatorial uppercase font-semibold px-5 py-2.5 flex items-center gap-2 shadow-2xl">
                        <Eye className="w-4 h-4" />
                        Examinar Obra
                      </span>
                    </div>
                  </div>

                  {/* Ficha Tipográfica */}
                  <div className="mt-4 space-y-1 text-left">
                    <div className="flex items-center justify-between text-[11px] font-mono text-museum-400">
                      <span>{artwork.school.split('/')[0]}</span>
                      <span>{artwork.year}</span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-light text-white leading-snug truncate">
                      {artwork.title}
                    </h3>
                    <p className="text-xs text-museum-400 font-sans truncate">
                      {artwork.artist}
                    </p>
                    <div className="pt-2 flex items-center justify-between text-xs font-mono border-t border-white/10 text-museum-300">
                      <span>{artwork.dimensions}</span>
                      <span className="font-serif text-white font-medium">{artwork.price}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Barra Inferior del Scrollytelling */}
        <div className="flex items-center justify-between pt-4 border-t border-white/15 text-[11px] font-mono text-museum-400 z-20">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white"></span>
            <span>Usa el scroll vertical para recorrer de lado a lado</span>
          </div>

          <a 
            href="#catalogo"
            className="flex items-center gap-1.5 text-white hover:text-museum-300 transition-colors uppercase tracking-wider"
          >
            <span>Continuar al Catálogo</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
