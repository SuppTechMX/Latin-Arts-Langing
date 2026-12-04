import React, { useState } from 'react';
import { Compass, Monitor, X } from 'lucide-react';

export default function FloatingVRButton({ onOpenVR }) {
  const [mobileNoticeOpen, setMobileNoticeOpen] = useState(false);

  const handleClick = () => {
    // Si la pantalla es móvil / tablet táctil (< 768px)
    if (window.innerWidth < 768) {
      setMobileNoticeOpen(true);
    } else {
      onOpenVR();
    }
  };

  return (
    <>
      {/* Botón Flotante Abajo a la Derecha (Solo visible en Desktop/Tablet >= md; oculto en móvil) */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 items-center">
        
        {/* Efecto de Pulso de Radar */}
        <span className="absolute -inset-1 rounded-full bg-white/20 animate-ping opacity-60 pointer-events-none" />

        <button
          onClick={handleClick}
          title="Abrir Recorrido Virtual 3D en Primera Persona"
          className="relative group bg-neutral-950/90 hover:bg-white text-white hover:text-black border border-white/30 hover:border-white px-4 sm:px-5 py-3 shadow-2xl backdrop-blur-xl transition-all duration-300 flex items-center gap-3 cursor-pointer rounded-full"
        >
          {/* Ícono de Brújula / Visor VR */}
          <div className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-black/10 flex items-center justify-center transition-colors">
            <Compass className="w-4 h-4 text-white group-hover:text-black transition-transform group-hover:rotate-90 duration-500" />
          </div>

          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-xs sm:text-sm font-bold tracking-widest uppercase">
                VR 3D
              </span>
              <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <span className="text-[9px] font-mono tracking-widest uppercase text-museum-400 group-hover:text-neutral-700">
              Sala Virtual
            </span>
          </div>
        </button>
      </div>

      {/* Modal / Notificación en Móvil para Dispositivos sin soporte 3D desktop */}
      {mobileNoticeOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6">
          <div className="bg-museum-950 border border-white/20 p-6 max-w-sm w-full text-white text-center space-y-4 shadow-2xl relative">
            <button
              onClick={() => setMobileNoticeOpen(false)}
              className="absolute top-4 right-4 text-museum-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto text-white">
              <Monitor className="w-6 h-6" />
            </div>

            <h3 className="font-serif text-xl font-normal text-white">
              Paseo Virtual 3D Optimizado para PC
            </h3>

            <p className="text-xs text-museum-300 font-sans leading-relaxed">
              El recorrido en primera persona con controles de desplazamiento 3D está diseñado para computadoras de escritorio.
            </p>

            <p className="text-xs text-museum-400 font-sans leading-relaxed">
              Para brindarte la mejor velocidad y experiencia en tu móvil, hemos preparado la <strong className="text-white">Pinacoteca en Alta Resolución</strong> con visualización vertical fluida.
            </p>

            <div className="pt-2 space-y-2">
              <a
                href="#pinacoteca"
                onClick={() => setMobileNoticeOpen(false)}
                className="w-full bg-white text-black font-semibold py-3 px-4 text-xs font-mono uppercase tracking-wider block transition-colors hover:bg-museum-200"
              >
                Explorar Obras en Móvil ↓
              </a>

              <button
                onClick={() => {
                  setMobileNoticeOpen(false);
                  onOpenVR();
                }}
                className="w-full border border-white/20 text-museum-400 hover:text-white py-2.5 text-[10px] font-mono uppercase tracking-wider block"
              >
                Intentar abrir 3D de todos modos
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
