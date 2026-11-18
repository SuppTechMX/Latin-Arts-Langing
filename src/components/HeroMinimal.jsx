import React from 'react';
import { ArrowDown } from 'lucide-react';

export default function HeroMinimal() {
  return (
    <section className="relative w-full h-screen min-h-[650px] bg-white text-black flex flex-col justify-between items-center py-16 px-6 select-none transition-colors duration-500">
      
      {/* Top Tagline sutil */}
      <div className="w-full max-w-7xl flex items-center justify-between text-[11px] tracking-widest-plus uppercase font-mono text-neutral-500 pt-4">
        <span>Fundada en 1994</span>
        <span className="hidden sm:inline">Ciudad de México · Madrid</span>
        <span>Colección Privada</span>
      </div>

      {/* Bloque Central de Bienvenida Minimalista */}
      <div className="text-center space-y-6 max-w-3xl my-auto animate-fade-up">
        {/* Monograma o isotipo sutil */}
        <div className="w-12 h-12 mx-auto border border-black/20 flex items-center justify-center font-serif text-lg tracking-widest text-black/80">
          LA
        </div>

        <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-light text-black tracking-[0.14em] uppercase leading-none">
          Latin Arts
        </h1>

        <p className="text-xs sm:text-sm tracking-[0.35em] uppercase text-neutral-600 font-mono">
          & Antiques · Haute Galerie
        </p>

        <div className="w-16 h-[1px] bg-black/20 mx-auto my-6" />

        <p className="font-serif italic text-lg sm:text-xl text-neutral-700 max-w-lg mx-auto font-light leading-relaxed">
          Arte virreinal, pintura barroca de alta época y piezas maestras de colección.
        </p>

        {/* Botón de Entrada */}
        <div className="pt-4">
          <a
            href="#paseo-virtual"
            className="inline-flex items-center gap-2 border border-black px-8 py-3.5 text-xs tracking-curatorial uppercase font-medium hover:bg-black hover:text-white transition-all duration-300"
          >
            <span>Ingresar al Museo Virtual</span>
          </a>
        </div>
      </div>

      {/* Flechita inferior invitando a seguir viendo */}
      <div className="pb-4">
        <a
          href="#paseo-virtual"
          className="group flex flex-col items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-neutral-500 hover:text-black transition-colors"
        >
          <span>Descender al recorrido</span>
          <div className="w-8 h-8 rounded-full border border-black/20 group-hover:border-black flex items-center justify-center group-hover:translate-y-1 transition-transform">
            <ArrowDown className="w-3.5 h-3.5 text-black animate-bounce" />
          </div>
        </a>
      </div>

    </section>
  );
}

