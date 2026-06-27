import React, { useState } from 'react';
import { INITIAL_TROPHIES } from '../data/mockData';
import { Trophy as TrophyType } from '../types';
import { Trophy, Award, Globe, Shield, Zap, Crown, Star, ChevronDown, ChevronUp, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function PalmaresSection() {
  const [expandedTrophy, setExpandedTrophy] = useState<string | null>(null);

  // Map icon names to lucide icons
  const getIcon = (name: string) => {
    switch (name) {
      case 'Award': return Award;
      case 'Trophy': return Trophy;
      case 'Globe': return Globe;
      case 'Zap': return Zap;
      case 'Shield': return Shield;
      case 'Crown': return Crown;
      default: return Trophy;
    }
  };

  const toggleYears = (trophyId: string) => {
    if (expandedTrophy === trophyId) {
      setExpandedTrophy(null);
    } else {
      setExpandedTrophy(trophyId);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16" id="palmares-page">
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs text-brand-gold font-mono uppercase tracking-widest">
          <Trophy className="w-4 h-4 text-brand-gold animate-bounce" /> Sala dei Trofei
        </div>
        <h1 className="text-4xl md:text-6xl font-display font-black text-white uppercase tracking-tight">
          Il Nostro <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-gold">Palmarès</span>
        </h1>
        <p className="text-neutral-400 text-sm md:text-base max-w-xl mx-auto font-light leading-relaxed">
          Un viaggio memorabile tra i trionfi nazionali ed europei che rendono la Juventus la leggenda d'Italia e d'Europa.
        </p>
      </div>

      {/* Grid of trophies */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="trophies-gallery-grid">
        {INITIAL_TROPHIES.map((trophy, index) => {
          const Icon = getIcon(trophy.iconName);
          const isExpanded = expandedTrophy === trophy.id;
          
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={trophy.id}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 hover:border-brand-gold/30 hover:shadow-xl hover:shadow-brand-gold/5 transition-all flex flex-col justify-between"
              id={`trophy-card-${trophy.id}`}
            >
              <div className="space-y-4">
                {/* Trophy Header */}
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-center text-brand-gold group-hover:text-white">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-right">
                    <span className="text-neutral-500 font-mono text-[10px] uppercase block">Trofei Vinti</span>
                    <span className="font-display font-black text-4xl text-white block mt-0.5">{trophy.count}</span>
                  </div>
                </div>

                {/* Trophy Title & Desc */}
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-white text-lg tracking-tight leading-tight uppercase">
                    {trophy.name}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed font-light">
                    {trophy.description}
                  </p>
                </div>
              </div>

              {/* Collapsible winning years */}
              <div className="mt-6 pt-4 border-t border-neutral-800/80">
                <button
                  onClick={() => toggleYears(trophy.id)}
                  className="flex items-center justify-between w-full text-xs font-bold text-neutral-400 hover:text-white uppercase tracking-wider transition-colors"
                  aria-expanded={isExpanded}
                  aria-controls={`years-container-${trophy.id}`}
                >
                  <span className="flex items-center gap-1.5 font-mono text-[10px]">
                    <Calendar className="w-3.5 h-3.5 text-brand-gold" /> 
                    Vedi gli Anni d'Oro
                  </span>
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`years-container-${trophy.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 flex flex-wrap gap-1.5 max-h-40 overflow-y-auto pr-1">
                        {trophy.years.map((year) => (
                          <span
                            key={year}
                            className="bg-neutral-950 border border-neutral-800/80 rounded px-2.5 py-1 text-[10px] font-mono text-white hover:border-brand-gold/45 hover:text-brand-gold transition-colors"
                          >
                            {year}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Aesthetic quote / commitment */}
      <section className="bg-neutral-950 border border-neutral-900 rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto relative overflow-hidden" id="palmares-quote-banner">
        {/* Background striping */}
        <div className="absolute inset-0 opacity-15 zebra-bg pointer-events-none" />
        
        <div className="relative z-10 space-y-6">
          <Star className="w-8 h-8 text-brand-gold mx-auto animate-pulse" />
          <h2 className="text-2xl md:text-3xl font-display font-black text-white uppercase tracking-tight">
            "Vincere non è importante, è l'unica cosa che conta."
          </h2>
          <p className="text-xs md:text-sm text-neutral-400 font-mono tracking-widest uppercase">
            — Giampiero Boniperti (Storica Bandiera e Presidente d'Onore)
          </p>
        </div>
      </section>
    </div>
  );
}
