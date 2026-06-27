import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ContactMessage } from '../types';

export default function ContactsSection() {
  const [formData, setFormData] = useState<ContactMessage>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    // Simulate sending form content to an API
    console.log('Sending message:', formData);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitted(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12" id="contacts-page">
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs text-brand-gold font-mono uppercase tracking-widest">
          <Mail className="w-4 h-4" /> Supporto & Info
        </div>
        <h1 className="text-4xl md:text-6xl font-display font-black text-white uppercase tracking-tight">
          Contatta il <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-gold">Portal</span>
        </h1>
        <p className="text-neutral-400 text-sm md:text-base max-w-xl mx-auto font-light leading-relaxed">
          Hai domande, suggerimenti per il blog o vuoi collaborare con noi? Inviaci un messaggio e ti risponderemo il prima possibile.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side (5 cols): Official contacts info & mock map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 md:p-8 space-y-6">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display border-b border-neutral-800 pb-3 flex items-center gap-2">
              <Info className="w-4 h-4 text-brand-gold" />
              Sede Principale
            </h3>

            <div className="space-y-4 text-sm leading-relaxed">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-neutral-950 flex items-center justify-center text-brand-gold border border-neutral-800 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase text-xs tracking-wider">Juventus Football Club S.p.A.</h4>
                  <p className="text-neutral-400 mt-1">Via Druento, 175<br />10151 Torino, Italia</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-neutral-950 flex items-center justify-center text-brand-gold border border-neutral-800 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase text-xs tracking-wider">Telefono Ufficiale</h4>
                  <p className="text-neutral-400 mt-1">+39 011 45 30 111</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-neutral-950 flex items-center justify-center text-brand-gold border border-neutral-800 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase text-xs tracking-wider">Email Portal Redazione</h4>
                  <p className="text-neutral-400 mt-1">redazione@juvefanportal.it</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stylized premium high-contrast Map Mockup of Allianz Stadium */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden relative aspect-video shadow-xl" id="stadium-map-placeholder">
            {/* Dark abstract radar lines or grid representing location */}
            <div className="absolute inset-0 opacity-15 zebra-bg" />
            <div className="absolute inset-0 bg-neutral-950 flex flex-col items-center justify-center p-4 text-center">
              <div className="w-12 h-12 rounded-full bg-brand-gold/10 border-2 border-brand-gold flex items-center justify-center text-brand-gold mb-2 animate-pulse">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest font-display">Allianz Stadium</h4>
              <p className="text-[10px] text-neutral-500 font-mono mt-1">45° 06' 34.02" N • 7° 38' 27.60" E</p>
              <span className="text-[9px] text-brand-gold uppercase tracking-wider bg-brand-gold/10 rounded px-2.5 py-0.5 mt-3 border border-brand-gold/10 font-mono">
                Torino, Italia
              </span>
            </div>
          </div>
        </div>

        {/* Right Side (7 cols): Contact Form with state management */}
        <div className="lg:col-span-7 bg-neutral-900 border border-neutral-800 rounded-2xl p-6 md:p-8" id="contacts-form-card">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              // Contact Form
              <motion.div
                key="contact-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display border-b border-neutral-800 pb-3 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-brand-gold" />
                  Invia una Richiesta
                </h3>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Nome Completo *</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="E.g., Mario Rossi"
                        className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Indirizzo Email *</label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="E.g., mario.rossi@email.com"
                        className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Oggetto del messaggio</label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="E.g., Segnalazione bug o proposta articolo"
                      className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Il tuo messaggio *</label>
                    <textarea
                      id="contact-message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Scrivi qui nei dettagli la tua richiesta..."
                      className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-brand-gold hover:bg-brand-gold-hover text-black font-bold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" /> Invia Messaggio
                  </button>
                </form>
              </motion.div>
            ) : (
              // Success feedback screen
              <motion.div
                key="success-screen"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12 space-y-6 flex flex-col items-center justify-center h-full"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-500 flex items-center justify-center text-emerald-500 animate-bounce">
                  <CheckCircle className="w-8 h-8" />
                </div>
                
                <div className="space-y-2 max-w-md mx-auto">
                  <h3 className="text-xl font-bold font-display text-white uppercase tracking-tight">Messaggio Inviato!</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed font-light">
                    Grazie <span className="font-bold text-white">{formData.name}</span>, la tua richiesta è stata consegnata alla redazione del portale. Ti risponderemo all'indirizzo <span className="font-bold text-white">{formData.email}</span> il prima possibile.
                  </p>
                </div>

                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 border border-neutral-800 text-xs font-bold text-neutral-400 hover:text-white rounded-lg uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Invia un altro messaggio
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
