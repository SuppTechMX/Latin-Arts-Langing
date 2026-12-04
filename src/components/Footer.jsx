import React from 'react';
import { GALLERY_INFO } from '../data/artworks';

export default function Footer({ theme = 'dark', onNavigate }) {
  const isDark = theme === 'dark';

  return (
    <footer 
      id="contacto" 
      className={`border-t transition-colors duration-500 ${
        isDark ? 'bg-black text-white border-white/10' : 'bg-[#faf9f6] text-neutral-900 border-black/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20">
        
        {/* Fila Principal */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b ${
          isDark ? 'border-white/10' : 'border-black/10'
        }`}>
          
          {/* Marca */}
          <div className="lg:col-span-5 space-y-4">
            <span className="font-serif text-3xl tracking-[0.2em] font-light uppercase block">
              Latin Arts
            </span>
            <span className={`text-[10px] tracking-widest-plus uppercase font-mono block ${
              isDark ? 'text-museum-400' : 'text-neutral-500'
            }`}>
              & Antiques · Galería de Arte
            </span>
            <p className={`text-xs font-sans leading-relaxed max-w-sm ${
              isDark ? 'text-museum-400' : 'text-neutral-600'
            }`}>
              {GALLERY_INFO.tagline}. Especialistas en pintura virreinal, imaginería novohispana y comercio de ultramar.
            </p>
          </div>

          {/* Sedes */}
          <div className="lg:col-span-4 space-y-4">
            <span className={`text-[10px] uppercase tracking-widest font-mono block ${
              isDark ? 'text-museum-400' : 'text-neutral-500'
            }`}>
              Sedes Internacionales
            </span>
            <div className="space-y-4 text-xs font-sans">
              {GALLERY_INFO.addresses.map((addr, idx) => (
                <div key={idx} className="space-y-0.5">
                  <span className="font-medium block">{addr.city}</span>
                  <p className={isDark ? 'text-museum-400' : 'text-neutral-600'}>{addr.address}</p>
                  <p className={`font-mono text-[11px] ${isDark ? 'text-museum-500' : 'text-neutral-500'}`}>{addr.phone}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Enlaces Rápidos */}
          <div className="lg:col-span-3 space-y-4">
            <span className={`text-[10px] uppercase tracking-widest font-mono block ${
              isDark ? 'text-museum-400' : 'text-neutral-500'
            }`}>
              Navegación
            </span>
            <ul className={`space-y-2 text-xs font-mono uppercase tracking-wider ${
              isDark ? 'text-museum-300' : 'text-neutral-700'
            }`}>
              <li>
                <a 
                  href="#pinacoteca" 
                  onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('landing', '#pinacoteca'); } }}
                  className="hover:underline"
                >
                  Pinacoteca
                </a>
              </li>
              <li>
                <a 
                  href="#exposiciones" 
                  onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('landing', '#exposiciones'); } }}
                  className="hover:underline"
                >
                  Exposiciones
                </a>
              </li>
              <li>
                <a 
                  href="#peritaje" 
                  onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('landing', '#peritaje'); } }}
                  className="hover:underline"
                >
                  Peritaje CITES
                </a>
              </li>
              <li>
                <a 
                  href="#/catalogo" 
                  onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('catalogo'); } }}
                  className="hover:underline"
                >
                  Catálogo Completo
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Barra de Copyright */}
        <div className={`pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono ${
          isDark ? 'text-museum-500' : 'text-neutral-500'
        }`}>
          <span>© {new Date().getFullYear()} Latin Arts & Antiques. Todos los derechos reservados.</span>
          <span className="text-[11px]">Certificación ICOM & Trazabilidad CITES</span>
        </div>

      </div>
    </footer>
  );
}
