import React, { useState } from 'react';
import { ARTWORKS_DATA } from '../data/artworks';
import { Eye, MessageCircle, X, ChevronRight, ChevronLeft, Maximize2, Compass, ArrowUpRight } from 'lucide-react';

export default function VirtualMuseumRoom({ onSelectArtworkForDetails }) {
  // Salas de la Galería
  const rooms = [
    {
      id: 'sala-a',
      name: 'Sala I · Pintura Virreinal & Mística',
      artworks: [ARTWORKS_DATA[0], ARTWORKS_DATA[1], ARTWORKS_DATA[3]], // Arcángel, Virgen, San Miguel
      wallType: 'sacred'
    },
    {
      id: 'sala-b',
      name: 'Sala II · Escultura, Marfiles & Orfebrería',
      artworks: [ARTWORKS_DATA[2], ARTWORKS_DATA[7], ARTWORKS_DATA[5]], // Cristo, San Juan, Custodia
      wallType: 'sculpture'
    },
    {
      id: 'sala-c',
      name: 'Sala III · Mobiliario & Vida Virreinal',
      artworks: [ARTWORKS_DATA[4], ARTWORKS_DATA[6]], // Bargueño, Bodegón
      wallType: 'manor'
    }
  ];

  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const [zoomedArtwork, setZoomedArtwork] = useState(null); // Obra seleccionada para zoom in
  const currentRoom = rooms[activeRoomIndex];

  const handleWhatsApp = (artwork) => {
    const text = encodeURIComponent(
      `Hola Latin Arts & Antiques. Me interesa adquirir la obra "${artwork.title}" (${artwork.year || ''}) que vi en su Museo Virtual (Ref: ${artwork.id}). ¿Podrían brindarme información de compra y envío?`
    );
    window.open(`https://wa.me/525552809940?text=${text}`, '_blank');
  };

  return (
    <section id="paseo-virtual" className="relative w-full min-h-screen bg-[#0d0d0f] text-white py-16 px-4 sm:px-8 overflow-hidden select-none border-t border-b border-white/10">
      
      {/* Luz cenital ambiental de galería */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-64 bg-white/5 blur-[120px] pointer-events-none rounded-full" />

      {/* Cabecera del Paseo Virtual */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between mb-8 pb-4 border-b border-white/15 gap-4">
        <div>
          <div className="flex items-center gap-2 text-[10px] tracking-widest-plus uppercase text-museum-400 font-mono mb-1">
            <Compass className="w-3.5 h-3.5" />
            <span>Paseo Virtual Interactivo · Experiencia de Museo</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-white">
            Recorrido por las Salas de Exposición
          </h2>
        </div>

        {/* Selector de Salas de Museo */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {rooms.map((room, idx) => (
            <button
              key={room.id}
              onClick={() => {
                setActiveRoomIndex(idx);
                setZoomedArtwork(null); // Al cambiar de sala reiniciamos zoom
              }}
              className={`px-4 py-2 text-xs font-mono tracking-wider uppercase transition-all cursor-pointer whitespace-nowrap ${
                activeRoomIndex === idx
                  ? 'bg-white text-black font-semibold'
                  : 'bg-white/5 text-museum-400 hover:text-white border border-white/10 hover:border-white/30'
              }`}
            >
              {room.name.split('·')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* SALA DE MUSEO 3D EN PERSPECTIVA */}
      <div className="max-w-7xl mx-auto relative">
        
        {/* Nombre de la sala actual */}
        <div className="mb-4 flex items-center justify-between text-xs font-mono text-museum-400">
          <span className="text-white font-medium">{currentRoom.name}</span>
          <span className="text-[11px] text-museum-500">
            {zoomedArtwork ? 'Vista enfocada en la obra' : 'Haz clic en cualquier cuadro para acercarte'}
          </span>
        </div>

        {/* EL ESPACIO DE LA SALA: Muros blancos con tragaluz y piso de museo */}
        <div className="relative w-full h-[540px] sm:h-[620px] bg-[#1a1a1e] border border-white/20 overflow-hidden shadow-2xl flex flex-col justify-between">
          
          {/* VIGAS DE TECHO & TRAGALUZ CENITAL */}
          <div className="w-full h-16 bg-gradient-to-b from-[#2a2a30] to-[#1a1a1e] border-b border-white/10 flex justify-around px-8 opacity-70">
            <div className="w-12 h-full bg-black/40 border-x border-white/5"></div>
            <div className="w-12 h-full bg-black/40 border-x border-white/5"></div>
            <div className="w-12 h-full bg-black/40 border-x border-white/5"></div>
            <div className="w-12 h-full bg-black/40 border-x border-white/5"></div>
          </div>

          {/* PARED PRINCIPAL DEL MUSEO CON LAS OBRAS COLGADAS */}
          <div className="relative flex-1 flex items-center justify-center px-4 sm:px-12 transition-all duration-700 ease-out">
            
            {/* Si NO hay obra enfocada (Vista general de la sala con todos los cuadros) */}
            {!zoomedArtwork ? (
              <div className="w-full flex items-center justify-around gap-6 sm:gap-10 transition-all duration-700">
                {currentRoom.artworks.map((art) => (
                  <div
                    key={art.id}
                    onClick={() => setZoomedArtwork(art)}
                    className="group cursor-pointer flex flex-col items-center transition-all duration-500 hover:-translate-y-2"
                  >
                    {/* Foco de luz cenital sobre el cuadro */}
                    <div className="w-24 h-12 bg-white/10 blur-xl mb-1 opacity-0 group-hover:opacity-100 transition-opacity rounded-full" />

                    {/* Marco colgado en el muro */}
                    <div className="relative p-2 bg-[#28241f] border-4 border-[#3a342c] shadow-[0_20px_40px_rgba(0,0,0,0.8)] transition-all duration-300 group-hover:border-white group-hover:shadow-[0_25px_60px_rgba(255,255,255,0.15)]">
                      <img
                        src={art.coverImage}
                        alt={art.title}
                        className="w-36 sm:w-56 lg:w-64 h-48 sm:h-72 lg:h-84 object-contain bg-black"
                      />
                      
                      {/* Cédula informativa de museo debajo de cada cuadro */}
                      <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 bg-white text-black px-2 py-0.5 text-[9px] font-mono whitespace-nowrap shadow-md border border-neutral-300 group-hover:scale-105 transition-transform">
                        {art.century} · Clic para acercarse
                      </div>
                    </div>

                    {/* Título discreto */}
                    <p className="mt-8 font-serif text-sm text-center max-w-[200px] truncate text-museum-300 group-hover:text-white transition-colors">
                      {art.title}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              /* VISTA DE ACERCAMIENTO CINEMÁTICO (ZOOM IN A LA OBRA ELEGIDA) */
              <div className="w-full h-full flex flex-col md:flex-row items-center justify-center gap-8 lg:gap-16 py-6 px-4 animate-fade-up">
                
                {/* La obra magnificada en el muro con foco de luz */}
                <div className="relative flex-shrink-0 flex flex-col items-center">
                  <div className="absolute -top-12 w-64 h-32 bg-white/20 blur-2xl rounded-full pointer-events-none" />

                  <div className="relative p-3 bg-[#1e1b17] border-4 border-white shadow-[0_30px_70px_rgba(0,0,0,0.9)] max-h-[380px] sm:max-h-[460px]">
                    <img
                      src={zoomedArtwork.coverImage}
                      alt={zoomedArtwork.title}
                      className="max-h-[350px] sm:max-h-[420px] w-auto object-contain bg-black"
                    />
                  </div>
                </div>

                {/* TARJETA CURATORIAL FLOTANTE CON ACCIONES Y WHATSAPP */}
                <div className="max-w-md bg-black/90 border border-white/20 p-6 sm:p-8 space-y-4 backdrop-blur-md shadow-2xl">
                  <div className="flex items-center justify-between text-[10px] font-mono text-museum-400">
                    <span>{zoomedArtwork.school}</span>
                    <button
                      onClick={() => setZoomedArtwork(null)}
                      className="text-white hover:underline uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Volver a la Sala</span>
                    </button>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-white font-light leading-snug">
                    {zoomedArtwork.title}
                  </h3>

                  <p className="text-xs text-museum-400 font-mono">
                    {zoomedArtwork.artist} · {zoomedArtwork.year}
                  </p>

                  <p className="text-xs text-museum-300 font-sans line-clamp-3 leading-relaxed">
                    {zoomedArtwork.description}
                  </p>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                    <span className="text-museum-400">{zoomedArtwork.dimensions}</span>
                    <span className="text-white font-serif text-sm font-semibold">{zoomedArtwork.price}</span>
                  </div>

                  {/* BOTONES PRINCIPALES: WHATSAPP DIRECTO & VER DESCRIPCIÓN AMPLIADA */}
                  <div className="pt-3 space-y-2.5">
                    {/* Botón WhatsApp */}
                    <button
                      onClick={() => handleWhatsApp(zoomedArtwork)}
                      className="w-full bg-white hover:bg-neutral-200 text-black py-3 text-xs tracking-curatorial uppercase font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Pedir Obra vía WhatsApp</span>
                    </button>

                    {/* Botón Ver Descripción Completa / Lupa HD */}
                    <button
                      onClick={() => onSelectArtworkForDetails(zoomedArtwork)}
                      className="w-full border border-white/40 hover:border-white text-white py-2.5 text-xs tracking-curatorial uppercase font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Ver Ficha Completa & Lupa HD</span>
                    </button>
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* PISO REFLECTANTE DE MUSEO (Pavimento pulido con reflejos) */}
          <div className="w-full h-16 bg-gradient-to-t from-black via-[#141416] to-transparent border-t border-white/10 flex items-center justify-between px-6 text-[10px] font-mono text-museum-500">
            <span>Pabellón Principal · Latin Arts</span>
            <div className="flex items-center gap-4">
              {zoomedArtwork && (
                <button
                  onClick={() => setZoomedArtwork(null)}
                  className="text-white underline uppercase cursor-pointer"
                >
                  ← Alejar cámara / Ver sala completa
                </button>
              )}
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

