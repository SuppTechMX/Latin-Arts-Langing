import React from 'react';
import { ArrowDown, Eye } from 'lucide-react';
import { ARTWORKS_DATA } from '../data/artworks';

export default function HeroCinematic({ onSelectArtwork }) {
  // Imagen estática imponente de portada (Obra maestra principal)
  const masterWork = ARTWORKS_DATA[0]; // Arcángel Arcabucero con Brocado Virreinal

  return (
    <section className="relative w-full h-screen min-h-[720px] overflow-hidden bg-black text-white select-none">
      
      {/* IMAGEN ESTÁTICA FULLSCREEN DE ALTO IMPACTO */}
      <div className="absolute inset-0 z-10">
        <img
          src={masterWork.coverImage}
          alt={masterWork.title}
          className="w-full h-full object-cover object-center filter brightness-[0.70] contrast-[1.08]"
        />
      </div>

      {/* GRADIENTES MONOCROMÁTICOS CINEMATOGRÁFICOS */}
      <div className="absolute inset-0 z-20 bg-gradient-to-t from-black via-black/40 to-black/75 pointer-events-none" />
      <div className="absolute inset-0 z-20 bg-[radial-gradient(circle_at_center,_transparent_35%,_rgba(0,0,0,0.85)_100%)] pointer-events-none" />

      {/* CONTENIDO PRINCIPAL MONUMENTAL */}
      <div className="relative z-30 h-full max-w-7xl mx-auto px-6 sm:px-8 flex flex-col justify-between pt-28 pb-12">
        
        {/* Cabecera sutil del Hero */}
        <div className="flex items-center justify-between text-xs tracking-widest-plus uppercase font-mono text-museum-300">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
            <span className="text-white font-medium">Obra Insignia · Colección Virreinal</span>
          </div>

          <div className="hidden sm:flex items-center gap-6 text-[11px] text-museum-400">
            <span>Alta Época & Arte Virreinal</span>
            <span>·</span>
            <span>Certificado Histórico ICOM</span>
          </div>
        </div>

        {/* Bloque Central de Tipografía */}
        <div className="max-w-4xl space-y-6">
          <div>
            <span className="inline-block text-xs sm:text-sm tracking-widest-plus uppercase text-museum-300 font-mono">
              {masterWork.school} · {masterWork.century}
            </span>
          </div>

          <div>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-white leading-[1.08] tracking-tight">
              {masterWork.title}
            </h1>
          </div>

          <p className="text-sm sm:text-base text-museum-300 font-sans max-w-2xl leading-relaxed">
            {masterWork.artist}. {masterWork.medium.split(',')[0]} ({masterWork.dimensions}).
          </p>

          {/* Botones de Acción Sobrios en Blanco y Negro */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              onClick={() => onSelectArtwork(masterWork)}
              className="bg-white hover:bg-museum-200 text-black font-semibold px-8 py-4 text-xs tracking-curatorial uppercase transition-all duration-300 flex items-center gap-2.5 shadow-2xl group cursor-pointer"
            >
              <Eye className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>Inspeccionar en Detalle</span>
            </button>

            <a
              href="#recorrido-horizontal"
              className="border border-white/40 hover:border-white text-white px-7 py-4 text-xs tracking-curatorial uppercase font-medium transition-all duration-300 backdrop-blur-sm bg-black/40 hover:bg-white/10"
            >
              Iniciar Recorrido de Obras
            </a>
          </div>
        </div>

        {/* Barra Inferior: Ficha y Desplazamiento */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-white/15">
          
          <div className="flex items-center gap-4 text-xs font-mono text-museum-400">
            <span>{masterWork.dimensions}</span>
            <span>·</span>
            <span>{masterWork.provenance.split(';')[0]}</span>
          </div>

          {/* Indicador de Desplazamiento */}
          <a
            href="#recorrido-horizontal"
            className="group flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-museum-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Bajar al Recorrido</span>
            <div className="w-8 h-8 rounded-full border border-white/20 group-hover:border-white flex items-center justify-center group-hover:translate-y-1 transition-transform">
              <ArrowDown className="w-3.5 h-3.5 text-white animate-bounce" />
            </div>
          </a>

        </div>

      </div>
    </section>
  );
}
