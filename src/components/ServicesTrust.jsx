import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Scale, Truck, Sparkles } from 'lucide-react';

export default function ServicesTrust({ onOpenInquire, theme = 'dark' }) {
  const isDark = theme === 'dark';

  const pillars = [
    {
      icon: ShieldCheck,
      title: "Certificación & Autenticidad",
      desc: "Cada obra se entrega con un dictamen razonado emitido por historiadores del arte y peritos colegiados. Dictamen histórico garantizado."
    },
    {
      icon: Scale,
      title: "Tasación y Valuación Oficial",
      desc: "Servicio de inventario y avalúo para herencias, fideicomisos y aseguramiento de colecciones familiares con validez jurídica y de mercado internacional."
    },
    {
      icon: Truck,
      title: "Logística 'Nail-to-Nail'",
      desc: "Embalaje a medida en cajas de madera tratada para museo. Gestión de permisos de exportación y transporte asegurado puerta a puerta."
    },
    {
      icon: Sparkles,
      title: "Restauración Conservativa",
      desc: "Taller propio de conservación que sigue los principios deontológicos de mínima intervención y reversibilidad aprobados por el ICOM."
    }
  ];

  return (
    <section 
      id="peritaje" 
      className={`py-24 transition-colors duration-500 border-b ${
        isDark ? 'bg-black text-white border-white/10' : 'bg-[#f4f2ee] text-neutral-900 border-black/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Cabecera Animada al Scroll */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-16"
        >
          <span className={`text-[10px] uppercase tracking-widest-plus font-mono block mb-2 ${
            isDark ? 'text-museum-400' : 'text-neutral-500'
          }`}>
            Rigor Histórico & Confianza
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light leading-tight">
            Preservación, Peritaje y Envíos de Museo
          </h2>
          <p className={`text-base font-sans mt-4 leading-relaxed ${
            isDark ? 'text-museum-400' : 'text-neutral-600'
          }`}>
            Garantizamos la trazabilidad jurídica, el cumplimiento de normativas de patrimonio histórico y los más altos estándares museográficos internacionales.
          </p>
        </motion.div>

        {/* Pilares Animados al Scroll */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`p-8 border transition-all duration-300 space-y-4 ${
                  isDark 
                    ? 'bg-museum-950 border-white/10 hover:border-white/40 text-white' 
                    : 'bg-white border-neutral-300 hover:border-black text-neutral-900 shadow-md'
                }`}
              >
                <div className={`w-10 h-10 border flex items-center justify-center ${
                  isDark ? 'border-white/20 text-white' : 'border-black/20 text-black'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl font-light">
                  {item.title}
                </h3>
                <p className={`text-xs font-sans leading-relaxed ${
                  isDark ? 'text-museum-400' : 'text-neutral-600'
                }`}>
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
