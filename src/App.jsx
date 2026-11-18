import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroArtWelcome from './components/HeroArtWelcome';
import PinacotecaShowcase from './components/PinacotecaShowcase';
import Catalog from './components/Catalog';
import Exhibitions from './components/Exhibitions';
import ViewingRoom from './components/ViewingRoom';
import ServicesTrust from './components/ServicesTrust';
import Footer from './components/Footer';
import ArtworkModal from './components/ArtworkModal';
import InquireModal from './components/InquireModal';
import CartDrawer from './components/CartDrawer';
import FloatingVRButton from './components/FloatingVRButton';
import VirtualMuseumModal from './components/VirtualMuseumModal';
import BackToTop from './components/BackToTop';

export default function App() {
  const [currency, setCurrency] = useState('USD');
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [inquireTarget, setInquireTarget] = useState(null);

  // Estado del Tema Claro / Oscuro
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('gallery_theme') || 'dark';
  });

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
    localStorage.setItem('gallery_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Estado de Mi Colección Privada / Carrito
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Estado del Recorrido Virtual 3D / VR (Bajo Demanda)
  const [isVROpen, setIsVROpen] = useState(false);

  // Al refrescar o cargar la página, siempre llevar a la parte superior (Scroll to top)
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const handleAddToCart = (artwork) => {
    if (!cart.some((item) => item.id === artwork.id)) {
      setCart((prev) => [...prev, artwork]);
    }
  };

  const handleRemoveFromCart = (artworkId) => {
    setCart((prev) => prev.filter((item) => item.id !== artworkId));
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      theme === 'light' 
        ? 'bg-[#faf9f6] text-neutral-900 selection:bg-neutral-900 selection:text-white' 
        : 'bg-black text-white selection:bg-white selection:text-black'
    }`}>
      
      {/* 1. NAVEGACIÓN SUPERIOR (EXPANDIDA, TRANSPARENTE & CON CAMBIO DE TEMA FLUIDO) */}
      <Navbar
        currency={currency}
        setCurrency={setCurrency}
        cartCount={cart.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenInquireGeneral={() => setInquireTarget({ title: 'Atención Personalizada Concierge' })}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* 2. BIENVENIDA HERO MONUMENTAL: TÍTULO A LA IZQ & OBRA A LA DER EN GRANDE (SIN RECUADRO) */}
      <HeroArtWelcome
        onSelectArtwork={(art) => setSelectedArtwork(art)}
        theme={theme}
      />

      {/* 3. PINACOTECA PRINCIPAL: PERFECTAMENTE CENTRADA Y SIN EL PSEUDO-MENÚ */}
      <PinacotecaShowcase
        currency={currency}
        cart={cart}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        onSelectArtwork={(art) => setSelectedArtwork(art)}
        onOpenInquire={(art) => setInquireTarget(art)}
        theme={theme}
      />

      {/* 4. EXPOSICIONES Y SALONES TEMPORALES */}
      <Exhibitions theme={theme} />

      {/* 5. PRIVATE VIEWING ROOM CONFIDENCIAL */}
      <ViewingRoom
        onOpenInquireVIP={() => setInquireTarget({ title: 'Acceso Privado Viewing Room VIP' })}
        theme={theme}
      />

      {/* 6. PERITAJE Y PROCEDENCIA CITES */}
      <ServicesTrust
        onOpenInquire={(item) => setInquireTarget(item)}
        theme={theme}
      />

      {/* 7. CATÁLOGO RAZONADO COMPLETO Y ARCHIVO HISTÓRICO */}
      <Catalog
        currency={currency}
        cart={cart}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        onSelectArtwork={(art) => setSelectedArtwork(art)}
        theme={theme}
      />

      {/* 8. FOOTER INSTITUCIONAL */}
      <Footer theme={theme} />

      {/* 9. BOTÓN FLOTANTE VR (ABAJO A LA DERECHA) */}
      <FloatingVRButton
        onOpenVR={() => setIsVROpen(true)}
      />

      {/* 10. MODAL SALA VIRTUAL 3D */}
      <VirtualMuseumModal
        isOpen={isVROpen}
        onClose={() => setIsVROpen(false)}
        onSelectArtworkForModal={(art) => {
          setIsVROpen(false);
          setSelectedArtwork(art);
        }}
      />

      {/* 11. DRAWER: MI COLECCIÓN PRIVADA / CARRITO */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={() => setCart([])}
        currency={currency}
        onOpenInquire={(target) => setInquireTarget(target)}
      />

      {/* 12. MODAL LUPA HD Y SIMULADOR EN PARED */}
      {selectedArtwork && (
        <ArtworkModal
          artwork={selectedArtwork}
          currency={currency}
          inCart={cart.some((item) => item.id === selectedArtwork.id)}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onClose={() => setSelectedArtwork(null)}
          onOpenInquire={(art) => setInquireTarget(art)}
        />
      )}

      {/* 13. MODAL FORMULARIO DE CONSULTA / CONCIERGE */}
      {inquireTarget && (
        <InquireModal
          artwork={inquireTarget}
          onClose={() => setInquireTarget(null)}
        />
      )}

      {/* 14. BOTÓN VOLVER ARRIBA */}
      <BackToTop />

    </div>
  );
}
