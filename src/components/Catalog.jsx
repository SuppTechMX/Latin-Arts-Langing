import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, LayoutGrid, List, Eye, ShoppingBag, Check, ArrowLeft } from 'lucide-react';
import { ARTWORKS_DATA } from '../data/artworks';
import { formatArtworkPrice } from '../utils/currency';

export default function Catalog({ 
  onSelectArtwork, 
  currency = 'USD', 
  cart = [], 
  onAddToCart, 
  onRemoveFromCart,
  onBackToLanding,
  theme = 'dark'
}) {
  const isDark = theme === 'dark';

  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [selectedCentury, setSelectedCentury] = useState('Todos');
  const [selectedStatus, setSelectedStatus] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('curatorial');

  const categories = ['Todas', 'Pintura', 'Escultura', 'Mobiliario y Artes Decorativas', 'Platería y Joyería'];
  const centuries = ['Todos', 'Siglo XX', 'Siglo XXI'];
  const statuses = ['Todos', 'Disponible', 'En Reserva', 'Colección Privada'];

  const filteredArtworks = useMemo(() => {
    return ARTWORKS_DATA.filter((item) => {
      const matchCategory = selectedCategory === 'Todas' || item.category === selectedCategory;
      const matchCentury = selectedCentury === 'Todos' || item.century.includes(selectedCentury);
      const matchStatus = selectedStatus === 'Todos' || item.status === selectedStatus;
      
      const query = searchQuery.toLowerCase().trim();
      const matchSearch = query === '' || 
        item.title.toLowerCase().includes(query) ||
        item.artist.toLowerCase().includes(query) ||
        item.school.toLowerCase().includes(query);

      return matchCategory && matchCentury && matchStatus && matchSearch;
    });
  }, [selectedCategory, selectedCentury, selectedStatus, searchQuery]);

  const isItemInCart = (id) => cart.some((c) => c.id === id);

  return (
    <section 
      id="catalogo" 
      className={`pt-28 sm:pt-36 pb-24 max-w-7xl mx-auto px-4 sm:px-8 transition-colors duration-500 min-h-screen ${
        isDark ? 'text-white' : 'text-neutral-900'
      }`}
    >
      {/* Botón Volver a la Galería (Landing) */}
      {onBackToLanding && (
        <div className="mb-8">
          <button
            onClick={onBackToLanding}
            className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest transition-colors cursor-pointer ${
              isDark ? 'text-museum-400 hover:text-white' : 'text-neutral-500 hover:text-black'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver a la Galería Principal</span>
          </button>
        </div>
      )}
      
      {/* Encabezado */}
      <div className={`flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b gap-6 ${
        isDark ? 'border-white/10' : 'border-black/10'
      }`}>
        <div>
          <span className={`text-[10px] tracking-widest-plus uppercase font-mono block mb-2 ${
            isDark ? 'text-museum-400' : 'text-neutral-500'
          }`}>
            Inventario Completo & Archivo
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light">
            Catálogo Razonado de Obras
          </h2>
        </div>
        
        {/* Controles de vista y contador */}
        <div className="flex items-center gap-4 text-xs tracking-curatorial uppercase opacity-70">
          <span>{filteredArtworks.length} {filteredArtworks.length === 1 ? 'Pieza' : 'Piezas'} en archivo</span>
          
          <div className={`flex items-center border p-1 ${
            isDark ? 'border-white/15 bg-white/5' : 'border-black/15 bg-black/5'
          }`}>
            <button
              onClick={() => setViewMode('curatorial')}
              title="Vista Galería"
              className={`p-1.5 transition-all cursor-pointer ${
                viewMode === 'curatorial' 
                  ? isDark ? 'bg-white text-black' : 'bg-black text-white' 
                  : 'opacity-50 hover:opacity-100'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              title="Vista Lista Subasta"
              className={`p-1.5 transition-all cursor-pointer ${
                viewMode === 'table' 
                  ? isDark ? 'bg-white text-black' : 'bg-black text-white' 
                  : 'opacity-50 hover:opacity-100'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Barra de Búsqueda y Filtros */}
      <div className="mb-12 space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          {/* Buscador de texto */}
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por título, autor o escuela virreinal..."
              className={`w-full pl-10 pr-4 py-3 border text-sm transition-colors focus:outline-none ${
                isDark 
                  ? 'bg-museum-950 border-white/15 text-white placeholder-museum-500 focus:border-white' 
                  : 'bg-white border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-black'
              }`}
            />
          </div>

          {/* Filtro Siglo */}
          <div className="md:col-span-3">
            <select
              value={selectedCentury}
              onChange={(e) => setSelectedCentury(e.target.value)}
              className={`w-full py-3 px-4 border text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer focus:outline-none ${
                isDark 
                  ? 'bg-museum-950 border-white/15 text-white focus:border-white' 
                  : 'bg-white border-neutral-300 text-neutral-900 focus:border-black'
              }`}
            >
              {centuries.map((c) => (
                <option key={c} value={c} className={isDark ? 'bg-black text-white' : 'bg-white text-black'}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro Estado */}
          <div className="md:col-span-3">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className={`w-full py-3 px-4 border text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer focus:outline-none ${
                isDark 
                  ? 'bg-museum-950 border-white/15 text-white focus:border-white' 
                  : 'bg-white border-neutral-300 text-neutral-900 focus:border-black'
              }`}
            >
              {statuses.map((s) => (
                <option key={s} value={s} className={isDark ? 'bg-black text-white' : 'bg-white text-black'}>
                  {s}
                </option>
              ))}
            </select>
          </div>

        </div>

      </div>

      {/* Vista de Catálogo en Tarjetas (2 columnas en móvil, 2-3 en tablet/desktop) */}
      {viewMode === 'curatorial' && (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
          {filteredArtworks.map((artwork, idx) => {
            const inCart = isItemInCart(artwork.id);

            return (
              <motion.article 
                key={artwork.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`group border transition-all duration-300 flex flex-col justify-between ${
                  isDark 
                    ? 'bg-museum-950 border-white/10 hover:border-white/40 text-white' 
                    : 'bg-white border-neutral-300 hover:border-black text-neutral-900 shadow-md'
                }`}
              >
                {/* Imagen */}
                <div 
                  onClick={() => onSelectArtwork(artwork)}
                  className={`relative overflow-hidden aspect-[4/5] flex items-center justify-center p-2 sm:p-3 cursor-pointer ${
                    isDark ? 'bg-black' : 'bg-neutral-100'
                  }`}
                >
                  <img
                    src={artwork.coverImage}
                    alt={artwork.title}
                    className="w-full h-full object-contain filter contrast-[1.05] group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute top-2 left-2 sm:top-4 sm:left-4">
                    <span className={`text-[8px] sm:text-[10px] tracking-wider sm:tracking-widest uppercase px-1.5 sm:px-3 py-0.5 sm:py-1 font-mono border backdrop-blur-md ${
                      artwork.status === 'Disponible' 
                        ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/30' 
                        : 'bg-amber-950/80 text-amber-300 border-amber-500/30'
                    }`}>
                      {artwork.status}
                    </span>
                  </div>
                </div>

                {/* Ficha */}
                <div className="p-3 sm:p-6 space-y-2.5 sm:space-y-4 flex-1 flex flex-col justify-between">
                  <div 
                    onClick={() => onSelectArtwork(artwork)}
                    className="space-y-1 cursor-pointer"
                  >
                    <span className="text-[9px] sm:text-[10px] font-mono tracking-wider sm:tracking-widest uppercase opacity-60 block truncate">
                      {artwork.school} · {artwork.century}
                    </span>
                    <h3 className="font-serif text-sm sm:text-xl font-light leading-snug line-clamp-2">
                      {artwork.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs font-sans italic opacity-75 truncate">
                      {artwork.artist}
                    </p>
                  </div>

                  <div className={`pt-2.5 sm:pt-3 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-2 ${
                    isDark ? 'border-white/10' : 'border-black/10'
                  }`}>
                    <div>
                      <span className="text-[9px] sm:text-[10px] font-mono uppercase opacity-50 block">Precio</span>
                      <span className="font-serif text-xs sm:text-base font-light">
                        {formatArtworkPrice(artwork.price, currency)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <button
                        onClick={() => {
                          if (inCart) {
                            onRemoveFromCart(artwork.id);
                          } else {
                            onAddToCart(artwork);
                          }
                        }}
                        className={`p-1.5 sm:p-2 border transition-colors ${
                          inCart
                            ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50'
                            : isDark ? 'border-white/20 hover:border-white text-white' : 'border-black/20 hover:border-black text-black'
                        }`}
                        title={inCart ? 'En tu colección' : 'Agregar a colección'}
                      >
                        {inCart ? <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                      </button>

                      <button
                        onClick={() => onSelectArtwork(artwork)}
                        className={`flex-1 sm:flex-initial px-2.5 sm:px-3 py-1.5 sm:py-2 text-[9px] sm:text-[10px] font-mono uppercase tracking-wider border transition-colors text-center ${
                          isDark ? 'border-white/20 hover:border-white text-white' : 'border-black/20 hover:border-black text-black'
                        }`}
                      >
                        Ver Ficha
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Vista de Catálogo en Tabla */}
      {viewMode === 'table' && (
        <div className={`border overflow-x-auto ${isDark ? 'border-white/15 bg-museum-950' : 'border-neutral-300 bg-white shadow-md'}`}>
          <table className="w-full text-left text-xs">
            <thead className={`uppercase tracking-widest text-[10px] border-b font-mono ${
              isDark ? 'bg-black text-museum-400 border-white/15' : 'bg-neutral-100 text-neutral-600 border-neutral-300'
            }`}>
              <tr>
                <th className="py-4 px-6">Obra</th>
                <th className="py-4 px-6">Autor / Escuela</th>
                <th className="py-4 px-6">Dimensiones</th>
                <th className="py-4 px-6">Estado</th>
                <th className="py-4 px-6 text-right">Precio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-current/10">
              {filteredArtworks.map((item) => (
                <tr 
                  key={item.id}
                  onClick={() => onSelectArtwork(item)}
                  className={`cursor-pointer transition-colors ${isDark ? 'hover:bg-white/5' : 'hover:bg-black/5'}`}
                >
                  <td className="py-4 px-6 flex items-center gap-3">
                    <img src={item.coverImage} alt={item.title} className="w-8 h-10 object-cover shrink-0" />
                    <span className="font-serif text-sm font-light">{item.title}</span>
                  </td>
                  <td className="py-4 px-6 opacity-75">{item.artist} ({item.school})</td>
                  <td className="py-4 px-6 font-mono opacity-70">{item.dimensions}</td>
                  <td className="py-4 px-6 font-mono text-[11px]">{item.status}</td>
                  <td className="py-4 px-6 text-right font-serif text-sm font-medium">{formatArtworkPrice(item.price, currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </section>
  );
}
