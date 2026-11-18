import React from 'react';
import { X, Trash2, ArrowRight, MessageSquare, ShieldCheck, ShoppingBag } from 'lucide-react';
import { formatArtworkPrice, parsePriceUSD, CURRENCY_RATES } from '../utils/currency';
import { GALLERY_INFO } from '../data/artworks';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onRemoveFromCart,
  onClearCart,
  currency,
  onOpenInquire
}) {
  if (!isOpen) return null;

  // Calcular total acumulado en USD y convertir
  const totalUSD = cart.reduce((acc, item) => acc + parsePriceUSD(item.price), 0);
  const currencyInfo = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;
  const totalConverted = Math.round(totalUSD * currencyInfo.rate).toLocaleString('es-MX');
  const formattedTotal = currency === 'EUR' ? `€${totalConverted} EUR` : `$${totalConverted} ${currencyInfo.suffix}`;

  const handleWhatsAppCheckout = () => {
    if (cart.length === 0) return;
    const itemsList = cart
      .map((item, index) => `${index + 1}. "${item.title}" (${item.school}, ${item.price}) [Ref: ${item.id}]`)
      .join('\n');

    const message = encodeURIComponent(
      `Estimado Concierge de Latin Arts & Antiques,\n\n` +
      `Deseo solicitar información oficial de adquisición, certificación y logística de envío para las siguientes ${cart.length} obras seleccionadas de su colección:\n\n` +
      `${itemsList}\n\n` +
      `Total estimado: ${formattedTotal}.\n\n` +
      `Agradezco me compartan los pasos para reserva o cita privada.`
    );

    const phone = GALLERY_INFO.whatsapp.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md sm:max-w-lg bg-museum-950 border-l border-white/10 text-white flex flex-col shadow-2xl">
          
          {/* Header del Carrito */}
          <div className="px-6 py-6 border-b border-white/10 flex items-center justify-between bg-black/60">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <div>
                <h2 className="font-serif text-xl sm:text-2xl text-white font-light tracking-wide">
                  Mi Colección Privada
                </h2>
                <span className="text-[10px] tracking-widest uppercase font-mono text-museum-400">
                  {cart.length} {cart.length === 1 ? 'Pieza Seleccionada' : 'Piezas Seleccionadas'}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-museum-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              title="Cerrar panel"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Lista de Obras Seleccionadas */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 text-museum-400">
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mb-4 bg-white/5">
                  <ShoppingBag className="w-7 h-7 text-museum-500" />
                </div>
                <h3 className="font-serif text-xl text-white font-light mb-2">
                  Colección sin piezas aún
                </h3>
                <p className="text-xs font-sans text-museum-400 max-w-xs leading-relaxed mb-6">
                  Navega por la Pinacoteca o el Catálogo y presiona &ldquo;Agregar a mi Colección&rdquo; para cotizar o apartar obras maestras virreinales.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 text-xs font-mono uppercase tracking-widest border border-white/30 hover:border-white text-white hover:bg-white/10 transition-colors"
                >
                  Explorar Pinacoteca
                </button>
              </div>
            ) : (
              cart.map((artwork) => (
                <div 
                  key={artwork.id}
                  className="p-4 bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all flex gap-4 items-center group"
                >
                  <img 
                    src={artwork.coverImage} 
                    alt={artwork.title}
                    className="w-20 h-24 object-cover border border-white/10 shrink-0 bg-neutral-900"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-museum-400 block truncate">
                      {artwork.school} · {artwork.century}
                    </span>
                    <h4 className="font-serif text-base text-white font-normal truncate mt-0.5 group-hover:text-museum-200 transition-colors">
                      {artwork.title}
                    </h4>
                    <p className="text-xs text-museum-400 truncate font-sans">
                      {artwork.artist}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs font-mono font-medium text-white tracking-wide">
                        {formatArtworkPrice(artwork.price, currency)}
                      </span>
                      <button
                        onClick={() => onRemoveFromCart(artwork.id)}
                        className="text-museum-500 hover:text-red-400 p-1 transition-colors"
                        title="Eliminar de colección"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer con Resumen y Checkout */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-white/10 bg-black/80 space-y-4">
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="text-[10px] tracking-widest uppercase font-mono text-museum-400 block">
                    Valor Estimado Acumulado
                  </span>
                  <span className="text-[11px] text-museum-500 font-sans">
                    Sujeto a confirmación de disponibilidad
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-serif text-2xl text-white font-light">
                    {formattedTotal}
                  </span>
                </div>
              </div>

              {/* Botones de Acción */}
              <div className="space-y-2.5 pt-2">
                <button
                  onClick={handleWhatsAppCheckout}
                  className="w-full bg-white hover:bg-museum-200 text-black font-semibold py-3.5 px-4 text-xs tracking-curatorial uppercase transition-all flex items-center justify-center gap-2 shadow-xl cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Gestionar Adquisición por WhatsApp</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onOpenInquire({ 
                      title: `Colección de ${cart.length} obras seleccionadas`,
                      id: cart.map(c => c.id).join(', '),
                      price: formattedTotal
                    });
                  }}
                  className="w-full border border-white/20 hover:border-white text-white py-3 px-4 text-xs tracking-curatorial uppercase transition-all flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 cursor-pointer"
                >
                  <span>Solicitar Propuesta Formal Curatorial</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Vaciar y Garantía */}
              <div className="flex items-center justify-between pt-2 text-[10px] font-mono text-museum-500">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-museum-400" />
                  Certificación CITES & Peritaje ICOM
                </span>
                <button
                  onClick={onClearCart}
                  className="hover:text-red-400 transition-colors uppercase tracking-wider underline cursor-pointer"
                >
                  Vaciar lista
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
