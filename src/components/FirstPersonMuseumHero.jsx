import React, { useState, useEffect, useRef } from 'react';
import { ARTWORKS_DATA } from '../data/artworks';
import { 
  Eye, MessageCircle, X, ZoomIn, ZoomOut, 
  RotateCcw, Maximize2, ArrowDown, ChevronLeft, ChevronRight, SlidersHorizontal 
} from 'lucide-react';

export default function FirstPersonMuseumHero({ onSelectArtworkForModal, onClose }) {
  // cameraZ: posición de la persona a lo largo del pasillo (de 300px a 1300px)
  const [cameraZ, setCameraZ] = useState(300);
  // cameraRotY: giro de la cabeza (-90° pared izquierda, 0° frente, +90° pared derecha)
  const [cameraRotY, setCameraRotY] = useState(0);
  const [focusedArtwork, setFocusedArtwork] = useState(null);

  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const rotAtDragStart = useRef(0);

  // Posiciones fijas de los cuadros a lo largo del pasillo en el eje Z:
  // Obra 1: Z = -350px
  // Obra 2: Z = -850px
  // Obra 3: Z = -1350px
  const leftWallWorks = [
    { ...ARTWORKS_DATA[0], zFixed: -350, stepIndex: 0, label: 'Obra 1' },
    { ...ARTWORKS_DATA[3], zFixed: -850, stepIndex: 1, label: 'Obra 2' },
    { ...ARTWORKS_DATA[6], zFixed: -1350, stepIndex: 2, label: 'Obra 3' }
  ];

  const rightWallWorks = [
    { ...ARTWORKS_DATA[1], zFixed: -350, stepIndex: 0, label: 'Obra 1' },
    { ...ARTWORKS_DATA[2], zFixed: -850, stepIndex: 1, label: 'Obra 2' },
    { ...ARTWORKS_DATA[4], zFixed: -1350, stepIndex: 2, label: 'Obra 3' }
  ];

  const frontWallWorks = [
    { ...ARTWORKS_DATA[7], xFixed: -180 }, // San Juan Bautista
    { ...ARTWORKS_DATA[5], xFixed: 180 }   // Custodia Sol
  ];

  // Control con Teclado WASD:
  // W: Avanzar por el pasillo
  // S: Retroceder por el pasillo
  // A: Girar la vista a la pared izquierda
  // D: Girar la vista a la pared derecha
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && onClose) { onClose(); return; }
      if (focusedArtwork) return;

      switch (e.key.toLowerCase()) {
        case 'w':
        case 'arrowup':
          setCameraZ((prev) => Math.min(1450, prev + 120));
          break;
        case 's':
        case 'arrowdown':
          setCameraZ((prev) => Math.max(150, prev - 120));
          break;
        case 'a':
        case 'arrowleft':
          setCameraRotY(-90);
          break;
        case 'd':
        case 'arrowright':
          setCameraRotY(90);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusedArtwork]);

  // Arrastre libre con el ratón
  const handleMouseDown = (e) => {
    if (focusedArtwork) return;
    setIsDragging(true);
    dragStartX.current = e.clientX;
    rotAtDragStart.current = cameraRotY;
  };

  const handleMouseMove = (e) => {
    if (!isDragging || focusedArtwork) return;
    const deltaX = e.clientX - dragStartX.current;
    const newRot = rotAtDragStart.current + (deltaX * 0.25);
    setCameraRotY(Math.max(-90, Math.min(90, newRot)));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Posición Original
  const handleResetToOrigin = () => {
    setFocusedArtwork(null);
    setCameraZ(300);
    setCameraRotY(0);
  };

  // WhatsApp
  const handleWhatsApp = (artwork) => {
    const text = encodeURIComponent(
      `Hola Latin Arts & Antiques. Me interesa adquirir la obra "${artwork.title}" (${artwork.year || ''}) que vi en su Galería Virtual 3D (Ref: ${artwork.id}). ¿Podrían brindarme información de compra y envío?`
    );
    window.open(`https://wa.me/525552809940?text=${text}`, '_blank');
  };

  // Condición estricta: ÚNICAMENTE cuando está a 90° exactos mirando un muro
  const isLookingLeft90 = cameraRotY === -90;
  const isLookingRight90 = cameraRotY === 90;
  const isExactlyAtWall90 = isLookingLeft90 || isLookingRight90;

  // Las posiciones de cámara para pararse frente a cada obra:
  // Obra 1 -> cameraZ = 350
  // Obra 2 -> cameraZ = 850
  // Obra 3 -> cameraZ = 1350
  const wallPositionsZ = [350, 850, 1350];

  // Calcular cuál es la obra más cercana a la posición actual de la vista
  const getCurrentWallIndex = () => {
    if (cameraZ <= 600) return 0;
    if (cameraZ <= 1100) return 1;
    return 2;
  };

  const currentWallIndex = getCurrentWallIndex();
  const currentWallWorks = isLookingLeft90 ? leftWallWorks : rightWallWorks;
  const currentWorkTitle = currentWallWorks[currentWallIndex]?.title || '';

  // Al mover el slider, DESPLAZAMOS LA VISTA (caminar frente a la pared hacia la obra 1, 2 o 3)
  const handleSliderChange = (e) => {
    const targetZ = Number(e.target.value);
    setCameraZ(targetZ);
  };

  const handleStepToArtwork = (index) => {
    setCameraZ(wallPositionsZ[index]);
  };

  return (
    <section 
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className={`relative w-full h-screen min-h-[700px] overflow-hidden bg-[#0a0a0d] text-white select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* HUD SUPERIOR */}
      <div className="absolute top-0 left-0 right-0 z-30 p-6 flex items-center justify-between bg-gradient-to-b from-black/90 via-black/40 to-transparent pointer-events-none">
        <div>
          <span className="text-[10px] tracking-widest-plus uppercase text-museum-400 font-mono block">
            Paseo Virtual 3D · Sala Principal de Exhibición
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl text-white font-light tracking-wide">
            Latin Arts & Antiques
          </h1>
        </div>

        {/* Botón Resetear a Posición Original */}
        <div className="flex items-center gap-4 text-xs font-mono text-museum-300">
          {onClose && (
            <button
              onClick={onClose}
              title="Salir del Paseo Virtual 3D"
              className="pointer-events-auto border border-white/60 hover:border-white px-3.5 py-1.5 bg-neutral-900/90 hover:bg-white hover:text-black transition-all flex items-center gap-1.5 text-xs text-white cursor-pointer shadow-lg mr-2"
            >
              <X className="w-3.5 h-3.5" />
              <span>Salir VR</span>
            </button>
          )}
          <button
            onClick={handleResetToOrigin}
            title="Volver a la entrada del museo (Posición Original)"
            className="pointer-events-auto border border-white/30 hover:border-white px-3.5 py-1.5 bg-black/70 hover:bg-white hover:text-black transition-colors flex items-center gap-1.5 text-xs text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Posición Original</span>
          </button>
        </div>
      </div>

      {/* CONTENEDOR 3D DE PERSPECTIVA */}
      <div 
        className="w-full h-full flex items-center justify-center overflow-hidden"
        style={{
          perspective: '1000px',
          perspectiveOrigin: '50% 50%'
        }}
      >
        {/* NIVEL 1 DE CÁMARA: GIRO DE LA VISTA (ROTACIÓN DE LA CABEZA) */}
        <div 
          className="relative w-full h-full flex items-center justify-center transition-transform duration-300 ease-out will-change-transform"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateY(${cameraRotY}deg)`
          }}
        >
          {/* NIVEL 2 DE CÁMARA: TRASLACIÓN DE LA VISTA (LA PERSONA CAMINANDO A LO LARGO DEL PASILLO) */}
          <div 
            className="relative w-full h-full flex items-center justify-center transition-transform duration-300 ease-out will-change-transform"
            style={{
              transformStyle: 'preserve-3d',
              // Se desplaza la persona a lo largo del pasillo hacia adelante o atrás:
              transform: `translateZ(${cameraZ}px)`
            }}
          >

            {/* TECHO FIJO CON VIGAS DE LUZ */}
            <div 
              className="absolute w-[1160px] h-[2200px] bg-[#16161b] border-x border-white/10"
              style={{
                transform: 'translateY(-340px) translateZ(-850px) rotateX(90deg)',
                backgroundSize: '70px 70px',
                backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)'
              }}
            />

            {/* PISO FIJO PULIDO DE MUSEO CON REFLEJO */}
            <div 
              className="absolute w-[1160px] h-[2200px] bg-gradient-to-t from-[#0e0e12] via-[#141418] to-[#08080a] border-x border-white/15"
              style={{
                transform: 'translateY(340px) translateZ(-850px) rotateX(-90deg)',
                backgroundSize: '110px 110px',
                backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)'
              }}
            />

            {/* PARED IZQUIERDA FIJA: Las obras están colocadas en sus posiciones estáticas a lo largo del pasillo */}
            <div 
              className="absolute w-[2200px] h-[680px] bg-[#1c1c22] border-y border-white/10"
              style={{
                transform: 'translateX(-580px) translateZ(-850px) rotateY(90deg)',
                backfaceVisibility: 'hidden',
                backgroundImage: 'radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.07) 0%, transparent 65%)'
              }}
            >
              {leftWallWorks.map((art) => (
                <div 
                  key={art.id}
                  onClick={(e) => { e.stopPropagation(); setFocusedArtwork(art); }}
                  className="absolute group cursor-pointer flex flex-col items-center transition-all duration-300 hover:scale-105"
                  style={{
                    // Posición fija de cada cuadro en el muro a lo largo del pasillo
                    left: `${(Math.abs(art.zFixed) - 100) * (2200 / 1500)}px`,
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '320px'
                  }}
                >
                  <div className="relative p-2.5 bg-[#25221c] border-4 border-[#3e372e] shadow-[0_20px_45px_rgba(0,0,0,0.9)] group-hover:border-white transition-colors">
                    <img 
                      src={art.coverImage} 
                      alt={art.title} 
                      className="w-56 h-72 object-contain bg-black" 
                    />
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white text-black px-2 py-0.5 text-[9px] font-mono whitespace-nowrap shadow-md">
                      {art.label} · Clic para pedir
                    </div>
                  </div>

                  <p className="mt-8 font-serif text-sm text-center max-w-[240px] truncate text-museum-300 group-hover:text-white">
                    {art.title}
                  </p>
                </div>
              ))}
            </div>

            {/* PARED DERECHA FIJA: Las obras están colocadas en sus posiciones estáticas a lo largo del pasillo */}
            <div 
              className="absolute w-[2200px] h-[680px] bg-[#1c1c22] border-y border-white/10"
              style={{
                transform: 'translateX(580px) translateZ(-850px) rotateY(-90deg)',
                backfaceVisibility: 'hidden',
                backgroundImage: 'radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.07) 0%, transparent 65%)'
              }}
            >
              {rightWallWorks.map((art) => (
                <div 
                  key={art.id}
                  onClick={(e) => { e.stopPropagation(); setFocusedArtwork(art); }}
                  className="absolute group cursor-pointer flex flex-col items-center transition-all duration-300 hover:scale-105"
                  style={{
                    // En la pared derecha, el orden hacia el fondo va de izquierda a derecha en el plano del muro
                    left: `${(Math.abs(art.zFixed) - 100) * (2200 / 1500)}px`,
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '320px'
                  }}
                >
                  <div className="relative p-2.5 bg-[#25221c] border-4 border-[#3e372e] shadow-[0_20px_45px_rgba(0,0,0,0.9)] group-hover:border-white transition-colors">
                    <img 
                      src={art.coverImage} 
                      alt={art.title} 
                      className="w-56 h-72 object-contain bg-black" 
                    />
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white text-black px-2 py-0.5 text-[9px] font-mono whitespace-nowrap shadow-md">
                      {art.label} · Clic para pedir
                    </div>
                  </div>

                  <p className="mt-8 font-serif text-sm text-center max-w-[240px] truncate text-museum-300 group-hover:text-white">
                    {art.title}
                  </p>
                </div>
              ))}
            </div>

            {/* PARED FRONTAL FIJA AL FONDO */}
            <div 
              className="absolute w-[1160px] h-[680px] bg-[#16161c] border border-white/10 flex items-center justify-around px-12"
              style={{
                transform: 'translateZ(-1950px)',
                backfaceVisibility: 'hidden',
                backgroundImage: 'radial-gradient(circle at 50% 40%, rgba(255,255,255,0.12) 0%, transparent 70%)'
              }}
            >
              {frontWallWorks.map((art) => (
                <div 
                  key={art.id}
                  onClick={(e) => { e.stopPropagation(); setFocusedArtwork(art); }}
                  className="group cursor-pointer flex flex-col items-center transition-all duration-300 hover:scale-105"
                >
                  <div className="relative p-2.5 bg-[#28241f] border-4 border-[#423b32] shadow-[0_30px_60px_rgba(0,0,0,0.9)] group-hover:border-white transition-colors">
                    <img 
                      src={art.coverImage} 
                      alt={art.title} 
                      className="w-52 sm:w-64 h-72 sm:h-88 object-contain bg-black" 
                    />
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white text-black px-2 py-0.5 text-[9px] font-mono whitespace-nowrap shadow-md">
                      Obra Insignia · Clic
                    </div>
                  </div>

                  <p className="mt-8 font-serif text-sm text-center max-w-[220px] truncate text-museum-200 group-hover:text-white">
                    {art.title}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* MODAL DE LA OBRA ENFOCADA */}
      {focusedArtwork && (
        <div className="absolute inset-0 z-40 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-up">
          <div className="relative w-full max-w-4xl bg-museum-950 border border-white/20 p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-center shadow-2xl">
            
            <button
              onClick={() => setFocusedArtwork(null)}
              className="absolute top-4 right-4 p-2 text-museum-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full md:w-1/2 aspect-[4/5] bg-black p-2 border border-white/20 flex items-center justify-center">
              <img src={focusedArtwork.coverImage} alt={focusedArtwork.title} className="w-full h-full object-contain" />
            </div>

            <div className="w-full md:w-1/2 space-y-4 text-left">
              <div>
                <span className="text-[10px] tracking-widest-plus uppercase text-museum-400 font-mono block mb-1">
                  {focusedArtwork.school} · {focusedArtwork.century}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-light text-white leading-snug">
                  {focusedArtwork.title}
                </h3>
                <p className="text-xs text-museum-300 font-mono mt-1">
                  {focusedArtwork.artist}
                </p>
              </div>

              <p className="text-xs text-museum-400 leading-relaxed font-sans line-clamp-3">
                {focusedArtwork.description}
              </p>

              <div className="pt-2 flex items-center justify-between text-xs font-mono border-t border-white/10 text-museum-300">
                <span>{focusedArtwork.dimensions}</span>
                <span className="font-serif text-white font-medium text-sm">{focusedArtwork.price}</span>
              </div>

              <div className="pt-2 space-y-2.5">
                <button
                  onClick={() => handleWhatsApp(focusedArtwork)}
                  className="w-full bg-white hover:bg-neutral-200 text-black py-3 text-xs tracking-curatorial uppercase font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg"
                >
                  <MessageCircle className="w-4 h-4 text-black" />
                  <span>Pedir Obra vía WhatsApp</span>
                </button>

                <button
                  onClick={() => {
                    setFocusedArtwork(null);
                    onSelectArtworkForModal(focusedArtwork);
                  }}
                  className="w-full border border-white/40 hover:border-white text-white py-2.5 text-xs tracking-curatorial uppercase font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Ver Ficha Completa & Lupa HD</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* CONTROLES HUD INFERIORES */}
      <div className="absolute bottom-6 left-6 right-6 z-30 flex flex-col md:flex-row items-center justify-between gap-4 pointer-events-none">
        
        {/* Panel de Botones WASD */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2 bg-black/85 border border-white/20 p-2 backdrop-blur-md shadow-2xl">
          
          {/* Zoom In (W) */}
          <button 
            onClick={() => setCameraZ((prev) => Math.min(1450, prev + 150))}
            title="Avanzar por el pasillo [W]"
            className="px-3 py-2 border border-white/20 hover:border-white text-white transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-mono"
          >
            <ZoomIn className="w-3.5 h-3.5" />
            <span>Avanzar [W]</span>
          </button>

          {/* Zoom Out (S) */}
          <button 
            onClick={() => setCameraZ((prev) => Math.max(150, prev - 150))}
            title="Retroceder por el pasillo [S]"
            className="px-3 py-2 border border-white/20 hover:border-white text-white transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-mono"
          >
            <ZoomOut className="w-3.5 h-3.5" />
            <span>Retroceder [S]</span>
          </button>

          {/* Girar 90° a la Pared Izquierda [A] */}
          <button 
            onClick={() => setCameraRotY(-90)}
            title="Girar 90° a la pared izquierda [A]"
            className={`px-3 py-2 border transition-colors cursor-pointer flex items-center gap-1 text-xs font-mono ${
              isLookingLeft90 ? 'bg-white text-black border-white' : 'border-white/20 hover:border-white text-white'
            }`}
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Pared Izq [A]</span>
          </button>

          {/* Mirar al Frente (0°) */}
          <button 
            onClick={() => setCameraRotY(0)}
            title="Mirar al frente del pasillo"
            className={`px-3 py-2 border transition-colors cursor-pointer flex items-center gap-1 text-xs font-mono ${
              cameraRotY === 0 ? 'bg-white text-black border-white' : 'border-white/20 hover:border-white text-white'
            }`}
          >
            <span>Frente</span>
          </button>

          {/* Girar 90° a la Pared Derecha [D] */}
          <button 
            onClick={() => setCameraRotY(90)}
            title="Girar 90° a la pared derecha [D]"
            className={`px-3 py-2 border transition-colors cursor-pointer flex items-center gap-1 text-xs font-mono ${
              isLookingRight90 ? 'bg-white text-black border-white' : 'border-white/20 hover:border-white text-white'
            }`}
          >
            <span>Pared Der [D]</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* SLIDE PARA DESPLAZAR LA VISTA: ÚNICAMENTE CUANDO ESTÁS A 90° EXACTOS */}
        {isExactlyAtWall90 && (
          <div className="pointer-events-auto bg-black/95 border border-white/50 px-5 py-3 flex items-center gap-4 backdrop-blur-md animate-fade-up shadow-2xl">
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-mono text-museum-400 uppercase tracking-widest flex items-center gap-1">
                <SlidersHorizontal className="w-3 h-3 text-white" />
                <span>{isLookingLeft90 ? 'Muro Izquierdo' : 'Muro Derecho'}</span>
              </span>
              <span className="text-xs font-serif text-white truncate max-w-[140px] font-medium">
                {currentWorkTitle}
              </span>
            </div>

            {/* Botón Caminar hacia la izquierda frente al muro */}
            <button
              onClick={() => handleStepToArtwork(Math.max(0, currentWallIndex - 1))}
              disabled={currentWallIndex === 0}
              title="Caminar hacia la obra anterior"
              className="p-1.5 border border-white/30 hover:border-white disabled:opacity-30 disabled:border-white/10 text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Slider de posición continua de la VISTA a lo largo del muro */}
            <div className="flex flex-col items-center">
              <input
                type="range"
                min="350"
                max="1350"
                step="25"
                value={cameraZ}
                onChange={handleSliderChange}
                className="w-36 sm:w-48 h-1.5 bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-white"
              />
              <div className="flex justify-between w-full text-[9px] font-mono text-museum-400 mt-1">
                <span 
                  onClick={() => handleStepToArtwork(0)} 
                  className={`cursor-pointer hover:text-white ${currentWallIndex === 0 ? 'text-white font-bold underline' : ''}`}
                >
                  Obra 1
                </span>
                <span 
                  onClick={() => handleStepToArtwork(1)} 
                  className={`cursor-pointer hover:text-white ${currentWallIndex === 1 ? 'text-white font-bold underline' : ''}`}
                >
                  Obra 2
                </span>
                <span 
                  onClick={() => handleStepToArtwork(2)} 
                  className={`cursor-pointer hover:text-white ${currentWallIndex === 2 ? 'text-white font-bold underline' : ''}`}
                >
                  Obra 3
                </span>
              </div>
            </div>

            {/* Botón Caminar hacia la derecha frente al muro */}
            <button
              onClick={() => handleStepToArtwork(Math.min(2, currentWallIndex + 1))}
              disabled={currentWallIndex === 2}
              title="Caminar hacia la siguiente obra"
              className="p-1.5 border border-white/30 hover:border-white disabled:opacity-30 disabled:border-white/10 text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Saltar al Catálogo */}
        <a 
          href="#recorrido-horizontal"
          className="pointer-events-auto border border-white/30 hover:border-white text-white px-5 py-2.5 text-xs font-mono uppercase tracking-wider bg-black/80 hover:bg-white hover:text-black transition-all flex items-center gap-2"
        >
          <span>Descender a las Secciones</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>

      </div>

    </section>
  );
}
