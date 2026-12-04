import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Sun, Moon, ArrowRight, ArrowUpRight } from 'lucide-react';

export default function Navbar({ 
  currency, 
  setCurrency, 
  onOpenInquireGeneral,
  cartCount = 0,
  onOpenCart,
  theme = 'dark',
  onToggleTheme,
  currentPage = 'landing',
  onNavigate
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bloquear scroll de la página cuando el menú móvil está abierto
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const isDark = theme === 'dark';

  const navLinks = [
    { label: 'Pinacoteca', href: '#pinacoteca', page: 'landing', number: '01' },
    { label: 'Exposiciones', href: '#exposiciones', page: 'landing', number: '02' },
    { label: 'Peritaje & Procedencia', href: '#peritaje', page: 'landing', number: '03' },
    { label: 'Catálogo Completo', href: '#/catalogo', page: 'catalogo', number: '04' },
  ];

  const handleLinkClick = (e, link) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(link.page, link.page === 'landing' ? link.href : null);
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled 
            ? isDark 
              ? 'bg-black/85 backdrop-blur-xl py-3.5 border-b border-white/10 shadow-2xl text-white' 
              : 'bg-white/95 backdrop-blur-xl py-3.5 border-b border-black/10 shadow-sm text-neutral-900'
            : `bg-transparent py-4 sm:py-6 border-none ${isDark ? 'text-white' : 'text-neutral-900'}`
        }`}
      >
        <div className="w-full px-5 sm:px-10 lg:px-14 2xl:px-20 flex items-center justify-between">
          
          {/* Logotipo / Rótulo de Galería */}
          <a 
            href="#" 
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('landing');
              }
            }}
            className="flex flex-col group shrink-0"
          >
            <span className={`font-serif text-xl sm:text-2xl 2xl:text-3xl tracking-[0.22em] font-light uppercase transition-colors ${
              isDark 
                ? 'text-white group-hover:text-museum-300' 
                : 'text-neutral-900 group-hover:text-neutral-600'
            }`}>
              Latin Arts
            </span>
            <span className={`text-[8px] sm:text-[9px] tracking-widest-plus uppercase font-mono ${
              isDark ? 'text-museum-400' : 'text-neutral-500'
            }`}>
              & Antiques · Galería de Arte
            </span>
          </a>

          {/* Enlaces de Navegación Desktop */}
          <nav className={`hidden xl:flex items-center space-x-10 2xl:space-x-14 text-xs tracking-curatorial uppercase font-medium transition-colors ${
            isDark ? 'text-museum-300' : 'text-neutral-600'
          }`}>
            {navLinks.map((link) => {
              const isActive = link.page === 'catalogo' && currentPage === 'catalogo';
              return (
                <a 
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`transition-colors py-1 flex items-center gap-2 relative ${
                    isDark ? 'hover:text-white' : 'hover:text-black font-semibold'
                  } ${isActive ? (isDark ? 'text-white border-b border-white' : 'text-black border-b border-black') : ''}`}
                >
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Controles a la Derecha */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            
            {/* BOTÓN CAMBIO DE TEMA (CLARO / OSCURO) */}
            <button
              onClick={onToggleTheme}
              title={isDark ? 'Cambiar a Modo Claro' : 'Cambiar a Modo Oscuro'}
              className={`p-2 sm:p-2.5 border transition-all duration-300 cursor-pointer backdrop-blur-md ${
                isDark
                  ? 'border-white/20 hover:border-white text-white hover:bg-white/10 bg-white/5'
                  : 'border-black/25 hover:border-black text-neutral-900 hover:bg-black/5 bg-black/5'
              }`}
              aria-label="Alternar tema claro y oscuro"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-300 transition-transform hover:rotate-45" />
              ) : (
                <Moon className="w-4 h-4 text-neutral-900 transition-transform hover:-rotate-12" />
              )}
            </button>

            {/* Selector de Moneda (Solo visible en Desktop/Tablet >= md) */}
            <div className={`hidden md:block border px-2.5 py-1 text-xs font-mono transition-all backdrop-blur-md ${
              isDark
                ? 'border-white/20 hover:border-white/50 bg-white/5 text-white'
                : 'border-black/25 hover:border-black/60 bg-black/5 text-neutral-900'
            }`}>
              <select 
                value={currency} 
                onChange={(e) => setCurrency(e.target.value)}
                className={`bg-transparent focus:outline-none cursor-pointer font-medium ${
                  isDark ? 'text-white' : 'text-neutral-900'
                }`}
                aria-label="Seleccionar divisa"
              >
                <option value="USD" className={isDark ? 'bg-black text-white' : 'bg-white text-black'}>USD ($)</option>
                <option value="MXN" className={isDark ? 'bg-black text-white' : 'bg-white text-black'}>MXN ($)</option>
                <option value="EUR" className={isDark ? 'bg-black text-white' : 'bg-white text-black'}>EUR (€)</option>
              </select>
            </div>

            {/* Botón Mi Colección / Carrito */}
            <button
              onClick={onOpenCart}
              title="Ver obras agregadas a mi colección para cotización"
              className={`relative p-2 sm:px-3 sm:py-2 border transition-all flex items-center gap-2 text-xs font-mono tracking-wider uppercase cursor-pointer backdrop-blur-md ${
                isDark
                  ? 'border-white/20 hover:border-white text-white hover:bg-white/10 bg-white/5'
                  : 'border-black/25 hover:border-black text-neutral-900 hover:bg-black/5 bg-black/5'
              }`}
            >
              <ShoppingBag className={`w-4 h-4 ${isDark ? 'text-white' : 'text-neutral-900'}`} />
              <span className="hidden sm:inline">Colección</span>
              {cartCount > 0 ? (
                <span className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full font-bold text-[9px] sm:text-[10px] flex items-center justify-center animate-pulse ${
                  isDark ? 'bg-white text-black' : 'bg-black text-white'
                }`}>
                  {cartCount}
                </span>
              ) : (
                <span className={`hidden sm:inline text-[10px] font-mono ${isDark ? 'text-museum-400' : 'text-neutral-500'}`}>0</span>
              )}
            </button>

            {/* Botón Cita Concierge Desktop */}
            <button 
              onClick={onOpenInquireGeneral}
              className={`hidden lg:inline-block border px-5 py-2 text-xs tracking-curatorial uppercase font-medium transition-all duration-300 cursor-pointer shadow-lg backdrop-blur-md ${
                isDark
                  ? 'border-white text-white hover:bg-white hover:text-black bg-white/5'
                  : 'border-neutral-900 text-white bg-neutral-900 hover:bg-neutral-800'
              }`}
            >
              Concierge
            </button>

            {/* BOTÓN MENÚ HAMBURGUESA MÓVIL (VISIBLE EN MÓVIL Y TABLET < XL) */}
            <div className="xl:hidden flex items-center shrink-0">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className={`p-2 sm:p-2.5 border transition-all flex items-center justify-center cursor-pointer backdrop-blur-md ${
                  isDark 
                    ? 'border-white/20 hover:border-white text-white hover:bg-white/10 bg-white/5' 
                    : 'border-black/25 hover:border-black text-neutral-900 hover:bg-black/5 bg-black/5'
                }`}
                aria-label="Abrir menú de navegación móvil"
                title="Menú"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>

          </div>

        </div>
      </header>

      {/* ========================================================
          FULL-SCREEN LUXURY MOBILE MENU OVERLAY (DRAWER ANIMADO)
          ======================================================== */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            style={{ backgroundColor: isDark ? '#000000' : '#faf9f6' }}
            className={`fixed inset-0 z-50 flex flex-col justify-between p-6 sm:p-10 select-none overflow-y-auto ${
              isDark ? 'bg-black text-white' : 'bg-[#faf9f6] text-neutral-900'
            }`}
          >
            {/* Top Bar inside Drawer: Logo + Botón Cerrar */}
            <div className="flex items-center justify-between pb-6 border-b border-current/10">
              <div className="flex flex-col">
                <span className="font-serif text-2xl tracking-[0.22em] font-light uppercase">
                  Latin Arts
                </span>
                <span className="text-[8px] tracking-widest-plus uppercase font-mono opacity-60">
                  & Antiques · Galería de Arte
                </span>
              </div>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 border border-current/20 hover:border-current transition-colors cursor-pointer"
                aria-label="Cerrar menú"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Lista de Enlaces Curatoriales Grandes */}
            <div className="py-8 space-y-6 flex-1 flex flex-col justify-center">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * idx, duration: 0.4 }}
                  className="group flex items-baseline justify-between py-2 border-b border-current/10 hover:border-current transition-all"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs opacity-40">
                      {link.number}
                    </span>
                    <span className="font-serif text-2xl sm:text-3xl font-light tracking-wide group-hover:translate-x-2 transition-transform">
                      {link.label}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </motion.a>
              ))}
            </div>

            {/* Opciones Inferiores: Moneda + Botón Concierge */}
            <div className="pt-6 border-t border-current/10 space-y-4">
              
              {/* Selector de Moneda en Móvil */}
              <div className="flex items-center justify-between py-2 text-xs font-mono">
                <span className="opacity-60 uppercase tracking-widest">Divisa de Catálogo:</span>
                <div className="flex items-center gap-2">
                  {['USD', 'MXN', 'EUR'].map((cur) => (
                    <button
                      key={cur}
                      onClick={() => setCurrency(cur)}
                      className={`px-3 py-1.5 border transition-all text-xs font-mono cursor-pointer ${
                        currency === cur 
                          ? isDark ? 'bg-white text-black font-bold border-white' : 'bg-black text-white font-bold border-black'
                          : 'border-current/20 opacity-60 hover:opacity-100'
                      }`}
                    >
                      {cur}
                    </button>
                  ))}
                </div>
              </div>

              {/* Botón Principal Concierge en Móvil */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquireGeneral();
                }}
                className={`w-full py-4 text-xs font-mono uppercase tracking-widest font-semibold flex items-center justify-center gap-2 shadow-2xl transition-all cursor-pointer ${
                  isDark ? 'bg-white text-black hover:bg-museum-200' : 'bg-neutral-900 text-white hover:bg-neutral-800'
                }`}
              >
                <span>Agendar Cita con Concierge</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
