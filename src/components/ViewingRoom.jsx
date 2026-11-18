import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowRight } from 'lucide-react';

export default function ViewingRoom({ onOpenInquireVIP, theme = 'dark' }) {
  const [accessGranted, setAccessGranted] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const isDark = theme === 'dark';

  const handleUnlock = (e) => {
    e.preventDefault();
    if (passcode.toUpperCase() === 'ARTE2026' || passcode.toUpperCase() === 'VIP' || passcode.trim() === '') {
      setAccessGranted(true);
      setErrorMsg('');
    } else {
      setErrorMsg('Código no reconocido. Ingresa "VIP" o solicita tu invitación a concierge.');
    }
  };

  return (
    <section 
      id="viewing-room" 
      className={`py-24 transition-colors duration-500 border-b ${
        isDark ? 'bg-black text-white border-white/10' : 'bg-[#faf9f6] text-neutral-900 border-black/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Cabecera Animada al Scroll */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <span className={`text-[10px] tracking-widest-plus uppercase font-mono block ${
            isDark ? 'text-museum-400' : 'text-neutral-500'
          }`}>
            Colección Confidencial & Sucesiones
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl font-light leading-tight">
            Private Viewing Room
          </h2>

          <p className={`text-sm sm:text-base font-light leading-relaxed ${
            isDark ? 'text-museum-400' : 'text-neutral-600'
          }`}>
            Un espacio reservado para coleccionistas institucionales y privados. Obras de patrimonios familiares no publicadas en catálogo general.
          </p>
        </motion.div>

        {/* Formulario de Acceso Sobrio Animado */}
        {!accessGranted ? (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`max-w-md mx-auto p-8 sm:p-10 text-center space-y-6 shadow-2xl border ${
              isDark ? 'bg-museum-950 border-white/15 text-white' : 'bg-white border-neutral-300 text-neutral-900'
            }`}
          >
            <div className={`w-12 h-12 mx-auto border flex items-center justify-center ${
              isDark ? 'border-white/20 text-white' : 'border-black/20 text-black'
            }`}>
              <Lock className="w-5 h-5" />
            </div>

            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-light">
                Acceso con Clave Privada
              </h3>
              <p className="text-xs opacity-60 font-sans mt-2">
                Ingresa el código facilitado por tu asesor curatorial (Prueba: <strong className="underline">VIP</strong>).
              </p>
            </div>

            <form onSubmit={handleUnlock} className="space-y-4">
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Código de Invitación..."
                className={`w-full py-3 px-4 text-center font-mono text-xs uppercase tracking-widest border transition-all focus:outline-none ${
                  isDark 
                    ? 'bg-black border-white/20 text-white focus:border-white' 
                    : 'bg-neutral-50 border-neutral-300 text-neutral-900 focus:border-black'
                }`}
              />

              {errorMsg && (
                <p className="text-xs font-mono text-red-500">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className={`w-full py-3.5 px-6 text-xs font-mono uppercase tracking-widest font-semibold transition-all cursor-pointer ${
                  isDark ? 'bg-white text-black hover:bg-museum-200' : 'bg-neutral-900 text-white hover:bg-neutral-800'
                }`}
              >
                Ingresar a Sala Confidencial
              </button>
            </form>

            <div className="pt-2 border-t border-current/10">
              <button
                onClick={onOpenInquireVIP}
                className="text-[11px] font-mono opacity-60 hover:opacity-100 uppercase tracking-wider underline cursor-pointer"
              >
                ¿No tienes clave? Solicitar Invitación VIP →
              </button>
            </div>
          </motion.div>
        ) : (
          <div className={`border p-8 sm:p-12 text-center space-y-6 ${
            isDark ? 'bg-museum-950 border-white/20' : 'bg-white border-neutral-300 shadow-xl'
          }`}>
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-500 block">
              ● Acceso Autorizado · Viewing Room Activo
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-light">
              Bienvenido al Salón de Sucesiones Históricas
            </h3>
            <p className="text-sm opacity-70 max-w-xl mx-auto font-sans leading-relaxed">
              Actualmente contamos con 3 piezas novohispanas inéditas en custodia notarial disponibles para adquisición confidencial.
            </p>
            <button
              onClick={onOpenInquireVIP}
              className={`py-4 px-8 text-xs font-mono uppercase tracking-widest font-semibold transition-all ${
                isDark ? 'bg-white text-black hover:bg-museum-200' : 'bg-neutral-900 text-white hover:bg-neutral-800'
              }`}
            >
              Contactar al Director de Sala VIP
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
