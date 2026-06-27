import React from 'react';
import { motion } from 'motion/react';
import { HISTORICAL_TIMELINE } from '../data/mockData';
import { History, ShieldAlert, Award, Compass, Star, Footprints } from 'lucide-react';

export default function HistorySection() {
  const legendHeroes = [
    { name: 'Alessandro Del Piero', role: 'Record di presenze (705) e gol (290)', desc: 'Il capitano leggendario, icona di stile, lealtà e colpi magistrali a giro.', year: '1993-2012' },
    { name: 'Michel Platini', role: 'Tre Palloni d\'Oro consecutivi', desc: 'Regista d\'attacco sontuoso, intelligenza tattica fuori categoria e carisma unico.', year: '1982-1987' },
    { name: 'Gianluigi Buffon', role: 'Portiere leggendario, campione del mondo', desc: 'Considerato da molti il miglior portiere della storia, pilastro fondamentale dei nove scudetti.', year: '2001-2018, 2019-2021' },
    { name: 'Gaetano Scirea', role: 'Simbolo di classe e fair-play', desc: 'Libero insuperabile, campione del mondo e uomo di straordinaria integrità morale.', year: '1974-1988' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16" id="history-page">
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs text-brand-gold font-mono uppercase tracking-widest">
          <History className="w-4 h-4" /> La Nostra Storia
        </div>
        <h1 className="text-4xl md:text-6xl font-display font-black text-white uppercase tracking-tight">
          L'Eredità <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-gold">Bianconera</span>
        </h1>
        <p className="text-neutral-400 text-sm md:text-base max-w-xl mx-auto font-light leading-relaxed">
          Dal 1897, una storia di vittorie, leggende leggendarie e una passione indomabile che unisce milioni di cuori in tutto il pianeta.
        </p>
      </div>

      {/* Decorative Zebra Line */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-neutral-800 to-transparent max-w-lg mx-auto" />

      {/* Vertical Interactive Timeline */}
      <div className="relative border-l border-neutral-800 ml-4 md:ml-0 md:left-1/2 md:-translate-x-[1px] space-y-12 py-8" id="history-timeline-track">
        {HISTORICAL_TIMELINE.map((item, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: isEven ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`relative flex flex-col md:flex-row items-start md:items-center ${
                isEven ? 'md:flex-row-reverse' : ''
              } w-full`}
            >
              {/* Central Circle Node */}
              <div className="absolute -left-[21px] md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-black border-2 border-brand-gold flex items-center justify-center z-10 shadow-lg">
                <span className="text-xs font-mono font-bold text-brand-gold">{item.year}</span>
              </div>

              {/* Spacer on desktop to offset items properly */}
              <div className="hidden md:block w-1/2 px-12" />

              {/* Timeline Card */}
              <div className="w-full md:w-1/2 pl-8 pr-4 md:px-12">
                <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 hover:border-neutral-700 transition-all shadow-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-display font-black text-neutral-700 font-mono">{item.year}</span>
                    <Award className="w-5 h-5 text-brand-gold" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-white uppercase tracking-wider">{item.title}</h3>
                    <p className="text-sm text-neutral-400 leading-relaxed font-light">{item.desc}</p>
                  </div>

                  {/* Aesthetic image */}
                  <div className="h-32 rounded-lg overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale opacity-60 hover:grayscale-0 hover:opacity-90 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/10 to-transparent" />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Legendary Figures / Hall of fame */}
      <section className="bg-neutral-950 border border-neutral-900 rounded-2xl p-8 md:p-12 space-y-8" id="legendary-heroes-grid">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 text-xs text-brand-gold font-mono uppercase tracking-widest font-semibold justify-center">
            <Star className="w-4 h-4 text-brand-gold animate-spin" style={{ animationDuration: '6s' }} /> Leggende Eterne
          </div>
          <h2 className="text-2xl md:text-4xl font-display font-bold text-white uppercase tracking-tight">Hall of Fame Bianconera</h2>
          <p className="text-xs md:text-sm text-neutral-500 max-w-md mx-auto">
            I campioni divini che hanno onorato la maglia bianconera portandola sui tetti del mondo con onore e dedizione.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {legendHeroes.map((hero, index) => (
            <motion.div
              key={hero.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-6 flex flex-col justify-between hover:bg-neutral-900 hover:border-brand-gold/30 transition-all group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-display font-bold text-white text-lg group-hover:text-brand-gold transition-colors">{hero.name}</h4>
                  <span className="text-[10px] font-mono text-brand-gold border border-brand-gold/20 rounded px-2 py-0.5 bg-brand-gold/5">{hero.year}</span>
                </div>
                <p className="text-xs text-neutral-400 font-medium italic">{hero.role}</p>
                <p className="text-xs text-neutral-500 leading-relaxed font-light pt-1">{hero.desc}</p>
              </div>
              <div className="flex items-center gap-2 text-neutral-600 group-hover:text-neutral-400 transition-colors text-[10px] uppercase font-mono mt-4 border-t border-neutral-800/50 pt-3">
                <Footprints className="w-3.5 h-3.5 text-brand-gold" />
                <span>Leggenda numero {index + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
