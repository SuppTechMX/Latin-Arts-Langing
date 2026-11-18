import React, { useState } from 'react';
import { X, Send, MessageCircle, ShieldCheck, Check } from 'lucide-react';
import { GALLERY_INFO } from '../data/artworks';

export default function InquireModal({ artwork, onClose }) {
  if (!artwork) return null;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(
    artwork.id 
      ? `Estimados curadores de Latin Arts & Antiques: Deseo solicitar el dossier técnico, procedencia y condiciones de adquisición para la obra "${artwork.title}" (Ref: ${artwork.id}).`
      : 'Deseo coordinar una cita privada o consultar información sobre tasación de obras.'
  );
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSentSuccess(true);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hola Latin Arts & Antiques. Me interesa la obra: "${artwork.title}" (${artwork.year || ''}) - Ref: ${artwork.id || 'Consulta'}. Mi nombre es ${name || 'Coleccionista'}.`
    );
    window.open(`https://wa.me/525552809940?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative w-full max-w-lg bg-museum-950 border border-white/20 shadow-2xl p-6 sm:p-8 text-white">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-museum-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6 space-y-1">
          <span className="text-[10px] tracking-widest-plus uppercase text-museum-400 font-mono block">
            Concierge Curatorial & Adquisiciones
          </span>
          <h3 className="font-serif text-2xl font-light text-white">
            Solicitud de Información
          </h3>
          {artwork.title && (
            <p className="text-xs text-museum-300 font-mono pt-1">
              Obra: <strong className="text-white font-medium">{artwork.title}</strong>
            </p>
          )}
        </div>

        {sentSuccess ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-12 h-12 mx-auto border border-white/30 text-white flex items-center justify-center">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-xl text-white font-light">Solicitud Recibida</h4>
            <p className="text-xs text-museum-400 max-w-xs mx-auto">
              Un curador de la galería se pondrá en contacto contigo en breve para dar seguimiento personal.
            </p>
            <button
              onClick={onClose}
              className="mt-4 border border-white px-6 py-2 text-xs tracking-curatorial uppercase text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-museum-400 font-mono mb-1">
                Nombre Completo *
              </label>
              <input
                type="text"
                required
                placeholder="Nombre y Apellidos"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2.5 bg-black border border-white/20 text-white focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-museum-400 font-mono mb-1">
                  Correo Electrónico *
                </label>
                <input
                  type="email"
                  required
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2.5 bg-black border border-white/20 text-white focus:outline-none focus:border-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-museum-400 font-mono mb-1">
                  Teléfono / WhatsApp
                </label>
                <input
                  type="tel"
                  placeholder="+52 55 ..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2.5 bg-black border border-white/20 text-white focus:outline-none focus:border-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-museum-400 font-mono mb-1">
                Mensaje
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2 bg-black border border-white/20 text-white focus:outline-none focus:border-white transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-white hover:bg-museum-200 text-black py-3 text-xs tracking-curatorial uppercase font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Enviar Solicitud Confidencial</span>
            </button>

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={handleWhatsApp}
                className="inline-flex items-center gap-2 text-white hover:underline font-mono text-xs cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Contactar a Curaduría por WhatsApp Directo</span>
              </button>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-[10px] text-museum-500 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-white flex-shrink-0" />
              <span>Trato confidencial y discreción absoluta de coleccionismo.</span>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
