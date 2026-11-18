import React from 'react';
import { ArrowRight, Eye, ShieldCheck, Award, Maximize2 } from 'lucide-react';
import { ARTWORKS_DATA } from '../data/artworks';

export default function Hero({ onSelectArtwork, onOpenVirtualRoom }) {
  const masterPiece = ARTWORKS_DATA[0]; // Arcángel Arcabucero

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-24 border-b border-gallery-200/80 dark:border-noir-800">
      {/* Luz ambiental sutil de fondo */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gold/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Columna Texto / Editorial */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 text-xs tracking-curatorial uppercase bg-gallery-200/60 dark:bg-noir-900 border border-gold/30 text-gold-dark dark:text-gold rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              Colección Virreinal 2026/2027
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-noir-950 dark:text-gallery-50 font-normal leading-[1.1] tracking-tight">
              La belleza del pasado, <br />
              <span className="italic font-light text-gold-dark dark:text-gold">curada para el presente.</span>
            </h1>

            <p className="text-base sm:text-lg text-gallery-700 dark:text-gallery-300 font-light leading-relaxed max-w-xl">
              Especialistas en arte virreinal novohispano y andino, pintura barroca, esculturas devocionales y artes decorativas de alta época. Más de tres décadas asesorando a colecciones privadas e institucionales.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#catalogo"
                className="bg-noir-950 dark:bg-gold text-white dark:text-noir-950 px-7 py-3.5 text-xs tracking-curatorial uppercase font-semibold hover:bg-gold dark:hover:bg-gold-light hover:text-noir-950 transition-all duration-300 inline-flex items-center gap-2 shadow-lg shadow-black/5"
              >
                <span>Explorar Catálogo</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={() => onSelectArtwork(masterPiece)}
                className="border border-gallery-400 dark:border-noir-700 px-6 py-3.5 text-xs tracking-curatorial uppercase font-medium text-noir-900 dark:text-gallery-200 hover:border-gold hover:text-gold transition-all duration-300 inline-flex items-center gap-2"
              >
                <Eye className="w-4 h-4 text-gold" />
                <span>Obra Maestra del Mes</span>
              </button>
            </div>

            {/* Badges de Prestigio */}
            <div className="pt-8 border-t border-gallery-200 dark:border-noir-800 grid grid-cols-3 gap-4 text-left">
              <div>
                <p className="font-serif text-2xl lg:text-3xl text-noir-900 dark:text-gallery-100">30+</p>
                <p className="text-[11px] tracking-wider uppercase text-gallery-500 font-medium">Años de Trayectoria</p>
              </div>
              <div>
                <p className="font-serif text-2xl lg:text-3xl text-noir-900 dark:text-gallery-100">100%</p>
                <p className="text-[11px] tracking-wider uppercase text-gallery-500 font-medium">Peritaje Certificado</p>
              </div>
              <div>
                <p className="font-serif text-2xl lg:text-3xl text-noir-900 dark:text-gallery-100">2 Sedes</p>
                <p className="text-[11px] tracking-wider uppercase text-gallery-500 font-medium">CDMX & Madrid</p>
              </div>
            </div>
          </div>

          {/* Columna Visual / Showcase de Obra Maestra */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none group">
              {/* Marco flotante de museo */}
              <div className="relative p-3 sm:p-5 bg-white dark:bg-noir-900 shadow-2xl border border-gallery-200 dark:border-noir-800 transition-transform duration-700 group-hover:scale-[1.01]">
                
                {/* Imagen Principal con revelado */}
                <div className="relative overflow-hidden aspect-[4/5] bg-gallery-200 dark:bg-noir-950">
                  <img
                    src={masterPiece.coverImage}
                    alt={masterPiece.title}
                    className="w-full h-full object-cover object-center filter saturate-[0.95] contrast-[1.05] group-hover:scale-105 transition-transform duration-1000 ease-out"
                  />

                  {/* Overlay gradiente inferior para legibilidad de badge */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  {/* Acceso interactivo flotante */}
                  <button
                    onClick={() => onSelectArtwork(masterPiece)}
                    className="absolute top-4 right-4 bg-white/90 dark:bg-noir-950/90 backdrop-blur-md text-noir-950 dark:text-gold p-3 rounded-full shadow-lg hover:scale-110 transition-transform duration-200"
                    title="Inspeccionar en detalle HD"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                  {/* Ficha técnica flotante en la imagen */}
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <span className="text-[10px] tracking-widest-plus uppercase text-gold font-mono block mb-1">
                      {masterPiece.school} · {masterPiece.century}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-light leading-snug">
                      {masterPiece.title}
                    </h3>
                    <p className="text-xs text-gallery-300 font-mono mt-1">
                      {masterPiece.artist}
                    </p>
                  </div>
                </div>

                {/* Pie de foto curatorial */}
                <div className="mt-4 pt-3 border-t border-gallery-100 dark:border-noir-800 flex justify-between items-center text-xs">
                  <span className="text-gallery-600 dark:text-gallery-400 font-mono">
                    {masterPiece.dimensions} · {masterPiece.medium.split(',')[0]}
                  </span>
                  <button
                    onClick={() => onSelectArtwork(masterPiece)}
                    className="text-gold font-medium tracking-curatorial uppercase text-[11px] hover:underline"
                  >
                    Ver Ficha Razonada →
                  </button>
                </div>
              </div>

              {/* Sombra ambiental inferior */}
              <div className="w-5/6 h-8 bg-black/20 dark:bg-gold/10 mx-auto blur-xl -mt-4 rounded-full" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

