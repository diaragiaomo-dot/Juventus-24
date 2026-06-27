import React from 'react';
import { Send, MapPin, Mail, Phone, ExternalLink } from 'lucide-react';

interface FooterProps {
  setTab: (tab: string) => void;
}

export default function Footer({ setTab }: FooterProps) {
  const handleLinkClick = (tabId: string) => {
    setTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t border-neutral-800 text-neutral-400 pt-16 pb-8" id="app-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & Slogan */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleLinkClick('home')}>
              <div className="flex items-center justify-center w-10 h-10 bg-white rounded-lg">
                <svg viewBox="0 0 100 100" className="w-7 h-7 text-black fill-current">
                  <path d="M40,15 L40,65 C40,75 48,83 58,83 C68,83 75,75 75,65 L75,50 L63,50 L63,65 C63,68 61,71 58,71 C55,71 52,68 52,65 L52,15 L40,15 Z M20,15 L20,55 C20,60 23,63 27,63 L27,51 C24,51 22,49 22,46 L22,15 L20,15 Z" />
                </svg>
              </div>
              <span className="font-display font-bold tracking-wider text-white text-lg">
                JUVENTUS <span className="text-brand-gold text-sm font-semibold tracking-wide block">FAN PORTAL</span>
              </span>
            </div>
            <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">
              Benvenuto nel portale non ufficiale dedicato a tutti i tifosi bianconeri nel mondo. Cronache, analisi, storia, forum e statistiche.
            </p>
            <p className="text-brand-gold font-display font-bold text-sm tracking-widest pt-2">
              FINO ALLA FINE.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Navigazione</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => handleLinkClick('home')} className="hover:text-brand-gold transition-colors">
                  Home & Notizie
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('history')} className="hover:text-brand-gold transition-colors">
                  La Nostra Storia
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('squad')} className="hover:text-brand-gold transition-colors">
                  Rosa & Statistiche Giocatori
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('palmares')} className="hover:text-brand-gold transition-colors">
                  Palmarès & Trofei
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('blog')} className="hover:text-brand-gold transition-colors">
                  Blog Articoli
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('forum')} className="hover:text-brand-gold transition-colors">
                  Forum dei Tifosi
                </button>
              </li>
            </ul>
          </div>

          {/* Sede & Contatti info */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Contatti Club</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span>Corso Gaetano Scirea, 50<br />10151 Torino, Italia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <span>+39 011 45 30 111</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <span>info@juvefanportal.it</span>
              </li>
            </ul>
          </div>

          {/* Official newsletter feel */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Newsletter Tifosi</h4>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Iscriviti per ricevere aggiornamenti sulle partite, notizie calde di mercato e notifiche del blog.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Grazie per l\'iscrizione alla newsletter!'); }} className="flex">
              <input
                type="email"
                required
                placeholder="La tua email..."
                className="w-full bg-neutral-900 border border-neutral-800 rounded-l-md px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-gold"
              />
              <button
                type="submit"
                className="bg-brand-gold text-black rounded-r-md px-4 py-2 hover:bg-brand-gold-hover transition-colors"
                aria-label="Invia iscrizione newsletter"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom banner */}
        <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-neutral-600">
          <p>© {new Date().getFullYear()} Juventus Fan Portal. Realizzato con passione bianconera. Tutti i diritti riservati.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="https://www.juventus.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-white transition-colors">
              Sito Ufficiale Juventus <ExternalLink className="w-3 h-3" />
            </a>
            <span>•</span>
            <span className="cursor-pointer hover:text-white transition-colors" onClick={() => handleLinkClick('contacts')}>
              Supporto & Segnalazioni
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
