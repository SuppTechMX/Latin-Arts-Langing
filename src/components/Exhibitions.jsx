import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, User, ArrowRight } from 'lucide-react';
import { EXHIBITIONS_DATA } from '../data/artworks';

export default function Exhibitions({ theme = 'dark' }) {
  const isDark = theme === 'dark';

  return (
    <section 
      id="exposiciones" 
      className={`py-24 transition-colors duration-500 border-y ${
        isDark ? 'bg-black text-white border-white/10' : 'bg-[#f4f2ee] text-neutral-900 border-black/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Encabezado de Sección Animado al Scroll */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4"
        >
          <div>
            <span className={`text-[10px] uppercase tracking-widest-plus font-mono block mb-2 ${
              isDark ? 'text-museum-400' : 'text-neutral-500'
            }`}>
              Programa Curatorial 2026 / 2027
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light">
              Exposiciones & Salones
            </h2>
          </div>
          <p className={`text-sm max-w-md font-sans leading-relaxed ${
            isDark ? 'text-museum-400' : 'text-neutral-600'
          }`}>
            Muestras temporales que articulan diálogos temáticos entre la alta pintura virreinal, el coleccionismo nobiliario y las rutas comerciales de alta época.
          </p>
        </motion.div>

        {/* Listado de Exposiciones Animadas al Scroll */}
        <div className="space-y-16">
          {EXHIBITIONS_DATA.map((exhibition, idx) => (
            <motion.article 
              key={exhibition.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 transition-all duration-300 border ${
                isDark 
                  ? 'bg-museum-950 border-white/10 hover:border-white/50 text-white' 
                  : 'bg-white border-neutral-300 hover:border-black text-neutral-900 shadow-md'
              }`}
            >
              {/* Imagen Banner */}
              <div className="lg:col-span-7 relative overflow-hidden aspect-[16/9] group cursor-pointer">
                <img
                  src={exhibition.bannerImage}
                  alt={exhibition.title}
                  className="w-full h-full object-cover filter brightness-[0.9] group-hover:scale-105 group-hover:brightness-100 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
                <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm text-white px-3 py-1 text-[10px] tracking-widest-plus uppercase font-mono border border-white/20">
                  {exhibition.totalPieces} Piezas Catalogadas
                </div>
              </div>

              {/* Contenido Curatorial */}
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-mono tracking-widest uppercase opacity-60 block">
                    {exhibition.location}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-light leading-snug">
                    {exhibition.title}
                  </h3>
                  <p className="text-xs font-sans italic opacity-75">
                    {exhibition.subtitle}
                  </p>
                </div>

                <p className="text-xs font-sans opacity-70 leading-relaxed">
                  {exhibition.synopsis}
                </p>

                <div className="pt-2 border-t border-current/10 space-y-2 text-xs font-mono opacity-80">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 opacity-60" />
                    <span>{exhibition.dates}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 opacity-60" />
                    <span>Curaduría: {exhibition.curator}</span>
                  </div>
                </div>

                <div className="pt-4">
                  <a
                    href="#pinacoteca"
                    className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider py-2 transition-colors border-b ${
                      isDark ? 'border-white text-white hover:text-museum-300' : 'border-black text-black hover:opacity-70'
                    }`}
                  >
                    <span>Ver Selección de Obras</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
