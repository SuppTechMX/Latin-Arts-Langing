import React from 'react';
import { ARTWORKS_DATA } from '../data/artworks';
import { Eye } from 'lucide-react';

export default function InfiniteGalleryMarquee({ onSelectArtwork }) {
  // Duplicamos las obras para asegurar un bucle visual infinito continuo
  const doubledArtworks = [...ARTWORKS_DATA, ...ARTWORKS_DATA];

  return (
    <section id="cinta-infinita" className="py-20 bg-black text-white overflow-hidden border-b border-white/10">
      
      {/* Cabecera sobria en Blanco y Negro */}
      <div className="max-w-7xl mx-auto px-6 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] tracking-widest-plus uppercase text-museum-400 font-mono block mb-2">
            Inventario en Movimiento
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-light">
            Desfile Continuo de Colección
          </h2>
        </div>
        <p className="text-xs text-museum-400 font-mono tracking-wider">
          Pasa el cursor sobre una pieza para pausar la rotación e inspeccionar.
        </p>
      </div>

      {/* CINTA INFINITA HORIZONTAL */}
      <div className="relative w-full overflow-hidden group">
        
        {/* Desvanecimientos laterales */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-r from-black to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-l from-black to-transparent z-20 pointer-events-none" />

        {/* Pista animada continua */}
        <div className="flex gap-8 w-max animate-marquee group-hover:[animation-play-state:paused] py-4">
          {doubledArtworks.map((artwork, idx) => (
            <div
              key={`${artwork.id}-${idx}`}
              onClick={() => onSelectArtwork(artwork)}
              className="relative w-72 sm:w-80 aspect-[3/4] flex-shrink-0 cursor-pointer overflow-hidden bg-museum-950 border border-white/10 hover:border-white transition-all duration-500 hover:scale-[1.02] group/card shadow-2xl"
            >
              {/* Imagen */}
              <img
                src={artwork.coverImage}
                alt={artwork.title}
                loading="lazy"
                className="w-full h-full object-cover filter brightness-[0.9] group-hover/card:brightness-105 group-hover/card:scale-105 transition-all duration-700 ease-out"
              />

              {/* Degradado inferior */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent opacity-80 group-hover/card:opacity-60 transition-opacity" />

              {/* Número de Inventario */}
              <div className="absolute top-4 left-4 font-mono text-[10px] tracking-widest text-white/80 border border-white/20 px-2 py-0.5 backdrop-blur-md bg-black/60">
                REF. 0{((idx % ARTWORKS_DATA.length) + 1)}
              </div>

              {/* Información Inferior */}
              <div className="absolute bottom-4 left-4 right-4 text-left transition-transform duration-300 group-hover/card:-translate-y-1">
                <span className="text-[10px] tracking-widest uppercase text-museum-300 font-mono block mb-1">
                  {artwork.school.split('/')[0]}
                </span>
                <h4 className="font-serif text-lg font-light text-white line-clamp-1 group-hover/card:text-museum-200 transition-colors">
                  {artwork.title}
                </h4>
                <div className="mt-2 flex items-center justify-between text-xs font-mono text-museum-400 pt-2 border-t border-white/15">
                  <span>{artwork.century}</span>
                  <span className="text-white font-serif font-medium">{artwork.price}</span>
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity bg-black/50 backdrop-blur-[1px]">
                <span className="bg-white text-black text-xs tracking-curatorial uppercase font-semibold px-4 py-2 flex items-center gap-1.5 shadow-2xl">
                  <Eye className="w-3.5 h-3.5" />
                  Inspeccionar
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
