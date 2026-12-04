import React, { useEffect } from 'react';
import { X, Compass } from 'lucide-react';
import FirstPersonMuseumHero from './FirstPersonMuseumHero';

export default function VirtualMuseumModal({ isOpen, onClose, onSelectArtworkForModal }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col overflow-hidden animate-fadeIn select-none">
      
      {/* Barra de Controles Superiores de la Sala Virtual */}
      <div className="h-14 bg-neutral-950/95 border-b border-white/15 px-6 flex items-center justify-between text-white z-20 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
            <Compass className="w-4 h-4 text-white animate-spin-slow" />
          </div>
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-white font-medium block">
              Paseo Virtual 3D · Sala Principal
            </span>
            <span className="text-[10px] font-mono text-museum-400 hidden sm:inline">
              Usa teclas [W / A / S / D] o [Flechas] para caminar · Arrastra el ratón para rotar
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="border border-white/30 hover:border-white px-4 py-1.5 bg-white/10 hover:bg-white hover:text-black text-white text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-lg"
          >
            <X className="w-4 h-4" />
            <span>Salir de Sala 3D [ESC]</span>
          </button>
        </div>
      </div>

      {/* Recorrido Interactivo 3D */}
      <div className="flex-1 min-h-0 relative w-full overflow-hidden">
        <FirstPersonMuseumHero
          onSelectArtworkForModal={onSelectArtworkForModal}
          onClose={onClose}
        />
      </div>

    </div>
  );
}
