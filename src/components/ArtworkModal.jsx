import React, { useState, useRef, useEffect } from 'react';
import { 
  X, ZoomIn, Eye, ShieldCheck, FileText, 
  MessageSquare, Share2, CheckCircle2, ChevronRight, ShoppingBag, Check 
} from 'lucide-react';
import { formatArtworkPrice } from '../utils/currency';

export default function ArtworkModal({ artwork, onClose, onOpenInquire, currency = 'USD', inCart = false, onAddToCart, onRemoveFromCart }) {
  if (!artwork) return null;

  const [activeTab, setActiveTab] = useState('inspection'); // 'inspection' | 'room' | 'essay'
  const [wallColor, setWallColor] = useState('bg-[#141414]'); // color sobrio de museo
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);
  const imageContainerRef = useRef(null);

  // En móvil no mostramos "Ver en Muro", así que si cambia a móvil estando ahí volvemos a inspección
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768 && activeTab === 'room') {
        setActiveTab('inspection');
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeTab]);

  const handleMouseMove = (e) => {
    if (!imageContainerRef.current) return;
    const { left, top, width, height } = imageContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePos({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  const wallOptions = [
    { label: 'Negro Museo', class: 'bg-[#121212]' },
    { label: 'Gris Grafito', class: 'bg-[#242424]' },
    { label: 'Blanco Lino', class: 'bg-[#f4f4f4]' },
    { label: 'Piedra Cálida', class: 'bg-[#333333]' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      {/* Contenedor Modal */}
      <div className="relative w-full max-w-6xl bg-museum-950 border border-white/20 shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh] text-white">
        
        {/* Barra superior de control */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-white/10 bg-black/50 gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <span className="text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest-plus text-white font-mono truncate">
              Ficha: {artwork.id}
            </span>
            <span className="hidden sm:inline text-museum-600">|</span>
            <span className="hidden sm:inline text-xs font-mono text-museum-400 truncate">
              {artwork.school}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={() => onOpenInquire(artwork)}
              className="bg-white hover:bg-museum-200 text-black text-[10px] sm:text-xs tracking-wider sm:tracking-curatorial uppercase font-semibold px-3 sm:px-4 py-1.5 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="sm:hidden">Consultar</span>
              <span className="hidden sm:inline">Inquire / Consultar</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-museum-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Cerrar ficha"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Selector de Pestañas Sobrio */}
        <div className="flex items-center border-b border-white/10 px-3 sm:px-6 bg-black/30 text-[11px] sm:text-xs tracking-wider sm:tracking-curatorial uppercase overflow-x-auto">
          <button
            onClick={() => setActiveTab('inspection')}
            className={`py-3 sm:py-3.5 px-3 sm:px-4 border-b-2 font-medium flex items-center gap-1.5 sm:gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'inspection'
                ? 'border-white text-white font-semibold'
                : 'border-transparent text-museum-400 hover:text-white'
            }`}
          >
            <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="sm:hidden">Inspección HD</span>
            <span className="hidden sm:inline">Lupa de Inspección HD</span>
          </button>

          {/* Oculto en móvil porque la vista de muro requiere pantalla amplia */}
          <button
            onClick={() => setActiveTab('room')}
            className={`hidden md:flex py-3.5 px-4 border-b-2 font-medium items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'room'
                ? 'border-white text-white font-semibold'
                : 'border-transparent text-museum-400 hover:text-white'
            }`}
          >
            <Eye className="w-4 h-4 shrink-0" />
            <span>Ver en Muro / Proporción</span>
          </button>

          <button
            onClick={() => setActiveTab('essay')}
            className={`py-3 sm:py-3.5 px-3 sm:px-4 border-b-2 font-medium flex items-center gap-1.5 sm:gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'essay'
                ? 'border-white text-white font-semibold'
                : 'border-transparent text-museum-400 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="sm:hidden">Texto Crítico</span>
            <span className="hidden sm:inline">Texto Crítico & Procedencia</span>
          </button>
        </div>

        {/* Cuerpo del Modal */}
        <div className="overflow-y-auto flex-1">
          {/* TAB 1: LUPA DE INSPECCIÓN */}
          {activeTab === 'inspection' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 p-4 sm:p-6 lg:p-8">
              {/* Columna Visual */}
              <div className="lg:col-span-7 flex flex-col items-center">
                <div 
                  ref={imageContainerRef}
                  onMouseEnter={() => setIsZooming(true)}
                  onMouseLeave={() => setIsZooming(false)}
                  onMouseMove={handleMouseMove}
                  className="relative w-full aspect-[4/5] max-h-[380px] sm:max-h-[560px] bg-black flex items-center justify-center overflow-hidden cursor-crosshair border border-white/15 shadow-inner"
                >
                  <img
                    src={artwork.coverImage}
                    alt={artwork.title}
                    style={{
                      transformOrigin: `${mousePos.x}% ${mousePos.y}%`,
                      transform: isZooming ? 'scale(2.5)' : 'scale(1)',
                      transition: isZooming ? 'none' : 'transform 0.3s ease-out'
                    }}
                    className="w-full h-full object-contain pointer-events-none select-none"
                  />

                  {!isZooming && (
                    <div className="absolute bottom-4 bg-black/80 backdrop-blur-sm text-museum-300 text-[11px] px-3.5 py-1.5 border border-white/15 pointer-events-none font-mono">
                      <span>Pasa el cursor sobre la obra para ampliar detalle (2.5x)</span>
                    </div>
                  )}
                </div>

                <p className="text-[11px] text-museum-500 font-mono mt-3">
                  Registro fotográfico museográfico en alta definición.
                </p>
              </div>

              {/* Columna Ficha Razonada */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-[10px] tracking-widest-plus uppercase text-museum-400 font-mono block mb-2">
                    {artwork.century} · {artwork.category}
                  </span>

                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white font-light leading-tight">
                    {artwork.title}
                  </h2>

                  <p className="text-sm font-medium text-museum-300 font-sans mt-2">
                    {artwork.artist}
                  </p>

                  {/* Estado y Cotización */}
                  <div className="mt-4 p-4 bg-black border border-white/15 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] tracking-wider uppercase text-museum-500 block font-mono">
                        Estado
                      </span>
                      <span className="text-xs font-semibold text-white">
                        ● {artwork.status}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] tracking-wider uppercase text-museum-500 block font-mono">
                        Cotización
                      </span>
                      <span className="font-serif text-xl font-medium text-white">
                        {formatArtworkPrice(artwork.price, currency)}
                      </span>
                    </div>
                  </div>

                  {/* Datos Técnicos */}
                  <div className="mt-6 space-y-3 text-xs border-t border-white/10 pt-4 font-sans">
                    <div className="grid grid-cols-3 py-1.5 border-b border-white/5">
                      <span className="text-museum-500 uppercase tracking-wider font-mono">Técnica:</span>
                      <span className="col-span-2 text-white">{artwork.medium}</span>
                    </div>

                    <div className="grid grid-cols-3 py-1.5 border-b border-white/5">
                      <span className="text-museum-500 uppercase tracking-wider font-mono">Medidas:</span>
                      <span className="col-span-2 font-mono text-white">{artwork.dimensions}</span>
                    </div>

                    <div className="grid grid-cols-3 py-1.5 border-b border-white/5">
                      <span className="text-museum-500 uppercase tracking-wider font-mono">Datación:</span>
                      <span className="col-span-2 text-white">{artwork.year}</span>
                    </div>

                    <div className="grid grid-cols-3 py-1.5 border-b border-white/5">
                      <span className="text-museum-500 uppercase tracking-wider font-mono">Escuela:</span>
                      <span className="col-span-2 text-white">{artwork.school}</span>
                    </div>

                    <div className="grid grid-cols-3 py-1.5">
                      <span className="text-museum-500 uppercase tracking-wider font-mono">Certificado:</span>
                      <span className="col-span-2 text-white flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-white flex-shrink-0" />
                        {artwork.certificate}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Acciones */}
                <div className="space-y-3 pt-4 border-t border-white/10">
                  <button
                    onClick={() => onOpenInquire(artwork)}
                    className="w-full bg-white hover:bg-museum-200 text-black text-xs tracking-curatorial uppercase font-semibold py-3.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Solicitar Dossier & Condiciones de Venta</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <button
                      onClick={() => window.print()}
                      className="border border-white/20 py-2.5 text-center text-museum-300 hover:text-white hover:border-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Ficha PDF</span>
                    </button>
                    <button
                      onClick={() => {
                        if (navigator.clipboard) {
                          navigator.clipboard.writeText(window.location.href);
                          alert('Enlace copiado al portapapeles');
                        }
                      }}
                      className="border border-white/20 py-2.5 text-center text-museum-300 hover:text-white hover:border-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Compartir</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: VER EN ESPACIO */}
          {activeTab === 'room' && (
            <div className="p-6 lg:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <h4 className="font-serif text-lg text-white font-light">
                    Simulador de Escala en Espacio Real
                  </h4>
                  <p className="text-xs text-museum-400 font-mono">
                    Visualiza la pieza a escala sobre un muro arquitectónico contemporáneo.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono uppercase text-museum-400">Tono de Pared:</span>
                  <div className="flex items-center gap-2">
                    {wallOptions.map((opt) => (
                      <button
                        key={opt.label}
                        onClick={() => setWallColor(opt.class)}
                        title={opt.label}
                        className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${opt.class} ${
                          wallColor === opt.class ? 'border-white scale-110' : 'border-transparent'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* El Muro */}
              <div className={`relative w-full h-[450px] sm:h-[500px] ${wallColor} transition-colors duration-500 overflow-hidden flex flex-col justify-between items-center p-6 border border-white/15`}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-white/5 blur-3xl pointer-events-none rounded-full" />

                {/* La Obra en el Muro */}
                <div className="mt-8 relative z-10 flex flex-col items-center">
                  <div 
                    style={{
                      width: `${Math.min(340, Math.max(160, 200 * (artwork.scaleRatio || 1)))}px`,
                    }}
                    className="relative bg-black p-2 sm:p-3 shadow-2xl border-4 border-[#242424]"
                  >
                    <img 
                      src={artwork.coverImage} 
                      alt={artwork.title} 
                      className="w-full h-auto object-contain"
                    />
                  </div>
                  <div className="mt-2 text-center text-[10px] font-mono text-white/80 bg-black/60 px-2 py-0.5 border border-white/15">
                    {artwork.dimensions} (Escala aproximada en muro de 2.80m)
                  </div>
                </div>

                {/* Mobiliario */}
                <div className="w-full max-w-2xl relative z-10 flex flex-col items-center">
                  <div className="w-full h-12 bg-black border-t border-white/20 flex justify-between items-center px-12">
                    <div className="w-4 h-4 bg-white/20"></div>
                    <div className="w-20 h-1 bg-white/10"></div>
                    <div className="w-4 h-4 bg-white/20"></div>
                  </div>
                  <div className="w-full h-6 bg-[#0a0a0a] border-t border-black"></div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: TEXTO CRÍTICO */}
          {activeTab === 'essay' && (
            <div className="p-6 lg:p-10 max-w-4xl mx-auto space-y-8">
              <div>
                <span className="text-[10px] uppercase tracking-widest-plus text-museum-400 font-mono block mb-2">
                  Ensayo Curatorial
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-light">
                  Contexto Histórico & Análisis Plástico
                </h3>
              </div>

              <div className="font-serif text-base sm:text-lg leading-relaxed text-museum-200 space-y-4">
                <p>{artwork.description}</p>
                <p>
                  Durante los siglos XVII y XVIII, la producción artística de los virreinatos hispánicos alcanzó una madurez formal única. La maestría del trazo, la policromía y la conservación de los soportes originales convierten a esta pieza en un testimonio irremplazable del coleccionismo histórico.
                </p>
              </div>

              <div className="bg-black p-6 border border-white/15 space-y-3">
                <h4 className="font-serif text-base font-medium text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  Procedencia (Provenance)
                </h4>
                <p className="text-xs font-mono text-museum-300">
                  {artwork.provenance}
                </p>
                <p className="text-[11px] text-museum-500">
                  Cadena de custodia acreditada conforme a las normativas internacionales de patrimonio histórico.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
