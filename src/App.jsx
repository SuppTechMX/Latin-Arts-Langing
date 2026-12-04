import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroArtWelcome from './components/HeroArtWelcome';
import PinacotecaShowcase from './components/PinacotecaShowcase';
import Catalog from './components/Catalog';
import Exhibitions from './components/Exhibitions';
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

  // Vista actual: 'landing' (Galería Principal) o 'catalogo' (Página independiente de Catálogo)
  const [currentPage, setCurrentPage] = useState(() => {
    return window.location.hash === '#/catalogo' ? 'catalogo' : 'landing';
  });

  // Sincronizar con botones Atrás/Adelante del navegador
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#/catalogo') {
        setCurrentPage('catalogo');
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      } else {
        setCurrentPage('landing');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page, sectionSelector = null) => {
    setCurrentPage(page);
    if (page === 'catalogo') {
      if (window.location.hash !== '#/catalogo') {
        window.history.pushState(null, '', '#/catalogo');
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    } else {
      if (sectionSelector) {
        window.history.pushState(null, '', sectionSelector);
        setTimeout(() => {
          const el = document.querySelector(sectionSelector);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 60);
      } else {
        window.history.pushState(null, '', '#');
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      }
    }
  };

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
        currentPage={currentPage}
        onNavigate={navigateTo}
      />

      {currentPage === 'landing' ? (
        <>
          {/* 2. BIENVENIDA HERO MONUMENTAL: TÍTULO A LA IZQ & OBRA A LA DER EN GRANDE (SIN RECUADRO) */}
          <HeroArtWelcome
            onSelectArtwork={(art) => setSelectedArtwork(art)}
            onOpenCatalog={() => navigateTo('catalogo')}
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
            onOpenCatalog={() => navigateTo('catalogo')}
            theme={theme}
          />

          {/* 4. EXPOSICIONES Y SALONES TEMPORALES */}
          <Exhibitions theme={theme} />

          {/* 5. PERITAJE Y PROCEDENCIA CITES */}
          <ServicesTrust
            onOpenInquire={(item) => setInquireTarget(item)}
            theme={theme}
          />

          {/* 6. INVITACIÓN DISCRETA AL CATÁLOGO COMPLETO EN PÁGINA APARTE */}
          <section className={`py-20 border-t transition-colors duration-500 ${
            theme === 'light' ? 'bg-[#faf9f6] border-black/10 text-neutral-900' : 'bg-black border-white/10 text-white'
          }`}>
            <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
              <span className={`text-[10px] tracking-widest-plus uppercase font-mono block ${
                theme === 'light' ? 'text-neutral-500' : 'text-museum-400'
              }`}>
                Archivo Histórico & Obras Disponibles
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-light">
                Explora el Catálogo Razonado Completo
              </h2>
              <p className={`text-sm font-sans max-w-xl mx-auto leading-relaxed ${
                theme === 'light' ? 'text-neutral-600' : 'text-museum-400'
              }`}>
                Consulta todas las piezas de pintura virreinal, escultura, mobiliario y platería con filtros por siglo, técnica y disponibilidad en una vista dedicada.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => navigateTo('catalogo')}
                  className={`px-9 py-4 text-xs tracking-curatorial uppercase font-semibold transition-all duration-300 cursor-pointer ${
                    theme === 'light'
                      ? 'bg-neutral-900 text-white hover:bg-neutral-800'
                      : 'bg-white text-black hover:bg-museum-200'
                  }`}
                >
                  Abrir Página del Catálogo →
                </button>
              </div>
            </div>
          </section>
        </>
      ) : (
        /* PÁGINA DEDICADA DEL CATÁLOGO RAZONADO COMPLETO */
        <Catalog
          currency={currency}
          cart={cart}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onSelectArtwork={(art) => setSelectedArtwork(art)}
          onBackToLanding={() => navigateTo('landing')}
          theme={theme}
        />
      )}

      {/* FOOTER INSTITUCIONAL */}
      <Footer theme={theme} onNavigate={navigateTo} />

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
