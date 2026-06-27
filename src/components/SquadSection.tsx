import React, { useState } from 'react';
import { INITIAL_PLAYERS } from '../data/mockData';
import { Player } from '../types';
import { Users, Filter, Star, Eye, ShieldCheck, Zap, Activity, Info, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function SquadSection() {
  const [activeFilter, setActiveFilter] = useState<'Tutti' | 'Portiere' | 'Difensore' | 'Centrocampista' | 'Attaccante'>('Tutti');
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);

  const roles = [
    { id: 'Tutti', label: 'Tutti' },
    { id: 'Portiere', label: 'Portieri' },
    { id: 'Difensore', label: 'Difensori' },
    { id: 'Centrocampista', label: 'Centrocampisti' },
    { id: 'Attaccante', label: 'Attaccanti' },
  ];

  const filteredPlayers = activeFilter === 'Tutti' 
    ? INITIAL_PLAYERS 
    : INITIAL_PLAYERS.filter(p => p.role === activeFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12" id="squad-page">
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs text-brand-gold font-mono uppercase tracking-widest">
          <Users className="w-4 h-4" /> La Rosa Bianconera
        </div>
        <h1 className="text-4xl md:text-6xl font-display font-black text-white uppercase tracking-tight">
          Rosa Attuale <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-gold">& Statistiche</span>
        </h1>
        <p className="text-neutral-400 text-sm md:text-base max-w-xl mx-auto font-light leading-relaxed">
          Esplora l'organico ufficiale della Juventus. Clicca sui singoli profili per consultare le prestazioni atletiche e i dati prestazionali aggiornati.
        </p>
      </div>

      {/* Role Filters */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-neutral-900 pb-6">
        {roles.map((role) => (
          <button
            key={role.id}
            onClick={() => setActiveFilter(role.id as any)}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeFilter === role.id
                ? 'bg-white text-black shadow-lg shadow-white/5'
                : 'bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800/80 border border-neutral-800'
            }`}
          >
            {role.label}
          </button>
        ))}
      </div>

      {/* Squad Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        id="squad-players-grid"
      >
        <AnimatePresence mode="popLayout">
          {filteredPlayers.map((player) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={player.id}
              onClick={() => setSelectedPlayer(player)}
              id={`player-card-${player.id}`}
              className="group bg-neutral-900 border border-neutral-800 hover:border-neutral-700/80 rounded-2xl overflow-hidden cursor-pointer flex flex-col justify-between shadow-lg hover:shadow-xl transition-all"
            >
              {/* Image & Shirt Number Container */}
              <div className="relative aspect-[4/5] bg-neutral-950 overflow-hidden">
                {/* Back Zebra overlay watermark */}
                <div className="absolute inset-0 opacity-10 zebra-bg" />
                
                <img
                  src={player.image}
                  alt={player.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />

                {/* Big Shirt Number overlay */}
                <div className="absolute top-4 right-4 bg-black/85 border border-brand-gold/30 rounded-lg px-3 py-1 text-center min-w-12 backdrop-blur-sm z-10">
                  <span className="font-display font-black text-white text-2xl leading-none">{player.number}</span>
                </div>

                {/* Role badge */}
                <div className="absolute bottom-4 left-4 z-10">
                  <span className="bg-white text-black text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded">
                    {player.role}
                  </span>
                </div>

                {/* Cover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent" />
              </div>

              {/* Player details footer */}
              <div className="p-5 space-y-4 bg-neutral-900">
                <div className="space-y-1">
                  <p className="text-[10px] text-brand-gold uppercase font-mono tracking-widest font-bold">{player.nationality}</p>
                  <h3 className="font-display font-bold text-white text-lg tracking-tight group-hover:text-brand-gold transition-colors leading-tight">
                    {player.name}
                  </h3>
                </div>

                {/* Mini Quick stats row */}
                <div className="flex items-center justify-between border-t border-neutral-800/80 pt-3 text-[11px] text-neutral-400 font-mono">
                  <div className="flex flex-col">
                    <span className="text-neutral-500 uppercase text-[9px]">Partite</span>
                    <span className="font-bold text-white">{player.stats.matchPlayed}</span>
                  </div>
                  <div className="h-6 w-[1px] bg-neutral-800" />
                  <div className="flex flex-col">
                    <span className="text-neutral-500 uppercase text-[9px]">
                      {player.role === 'Portiere' ? 'Rigori P.' : 'Gol'}
                    </span>
                    <span className="font-bold text-white">
                      {player.role === 'Portiere' ? player.stats.cleanSheets : player.stats.goals}
                    </span>
                  </div>
                  <div className="h-6 w-[1px] bg-neutral-800" />
                  <div className="flex flex-col items-end">
                    <span className="text-neutral-500 uppercase text-[9px]">Voto Med.</span>
                    <span className="font-bold text-brand-gold flex items-center gap-0.5">
                      <Star className="w-3 h-3 text-brand-gold fill-current" /> {player.stats.rating}
                    </span>
                  </div>
                </div>

                {/* Eye icon trigger indicator */}
                <div className="pt-1 flex justify-center">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-neutral-500 group-hover:text-white transition-colors flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-brand-gold" /> Vedi Scheda Tecnica
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Interactive Modal displaying athlete statistics */}
      <AnimatePresence>
        {selectedPlayer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/92 backdrop-blur-md overflow-y-auto"
            id="player-detail-modal"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              className="bg-neutral-950 border border-neutral-800 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPlayer(null)}
                className="absolute top-4 right-4 z-20 w-9 h-9 bg-black/80 rounded-full border border-neutral-800 text-white flex items-center justify-center hover:bg-brand-gold hover:text-black transition-colors"
                aria-label="Chiudi scheda"
              >
                ✕
              </button>

              {/* Grid content */}
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Left side: Photo & basic stats */}
                <div className="relative aspect-[4/5] md:aspect-auto bg-neutral-900 md:h-[500px]">
                  <img
                    src={selectedPlayer.image}
                    alt={selectedPlayer.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Stripes watermarks */}
                  <div className="absolute inset-0 opacity-15 zebra-bg pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
                  
                  {/* Bio details overlay */}
                  <div className="absolute bottom-6 left-6 right-6 space-y-1 text-left">
                    <div className="flex items-center gap-2">
                      <span className="bg-brand-gold text-black text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded">
                        #{selectedPlayer.number}
                      </span>
                      <span className="text-xs text-neutral-300 font-mono font-medium">{selectedPlayer.role}</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-display font-black text-white leading-none uppercase">
                      {selectedPlayer.name}
                    </h2>
                    <p className="text-xs text-brand-gold font-mono">{selectedPlayer.nationality}</p>
                  </div>
                </div>

                {/* Right side: In-depth technical data */}
                <div className="p-8 space-y-6 flex flex-col justify-between">
                  <div className="space-y-6">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display border-b border-neutral-800 pb-3 flex items-center gap-1.5">
                      <Info className="w-4 h-4 text-brand-gold" /> Informazioni Personali
                    </h4>
                    
                    {/* Personal data list */}
                    <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                      <div>
                        <span className="text-neutral-500 block text-[10px] uppercase">Data Nascita</span>
                        <span className="text-white font-bold">{selectedPlayer.birthDate}</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 block text-[10px] uppercase">Piede Preferito</span>
                        <span className="text-white font-bold">{selectedPlayer.foot}</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 block text-[10px] uppercase">Altezza</span>
                        <span className="text-white font-bold">{selectedPlayer.height}</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 block text-[10px] uppercase">Peso</span>
                        <span className="text-white font-bold">{selectedPlayer.weight}</span>
                      </div>
                    </div>
                  </div>

                  {/* Physical Stats Indicators */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display border-b border-neutral-800 pb-3 flex items-center gap-1.5">
                      <Activity className="w-4 h-4 text-brand-gold animate-pulse" /> Rendimento Stagione 25/26
                    </h4>

                    <div className="space-y-3">
                      {/* Presenze bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-mono text-neutral-400">
                          <span>Partite Giocate</span>
                          <span className="font-bold text-white">{selectedPlayer.stats.matchPlayed} / 38</span>
                        </div>
                        <div className="w-full bg-neutral-900 rounded-full h-1.5 overflow-hidden">
                          <div className="bg-white h-full rounded-full" style={{ width: `${(selectedPlayer.stats.matchPlayed / 38) * 100}%` }} />
                        </div>
                      </div>

                      {/* Attacker or Goalkeeper distinct indicators */}
                      {selectedPlayer.role === 'Portiere' ? (
                        <>
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs font-mono text-neutral-400">
                              <span>Porte Inviolate (Clean Sheets)</span>
                              <span className="font-bold text-white">{selectedPlayer.stats.cleanSheets}</span>
                            </div>
                            <div className="w-full bg-neutral-900 rounded-full h-1.5 overflow-hidden">
                              <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${(selectedPlayer.stats.cleanSheets! / selectedPlayer.stats.matchPlayed) * 100}%` }} />
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs font-mono text-neutral-400">
                              <span>Gol Realizzati</span>
                              <span className="font-bold text-white">{selectedPlayer.stats.goals}</span>
                            </div>
                            <div className="w-full bg-neutral-900 rounded-full h-1.5 overflow-hidden">
                              <div className="bg-brand-gold h-full rounded-full" style={{ width: `${Math.min((selectedPlayer.stats.goals / 25) * 100, 100)}%` }} />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <div className="flex justify-between text-xs font-mono text-neutral-400">
                              <span>Assist Forniti</span>
                              <span className="font-bold text-white">{selectedPlayer.stats.assists}</span>
                            </div>
                            <div className="w-full bg-neutral-900 rounded-full h-1.5 overflow-hidden">
                              <div className="bg-neutral-300 h-full rounded-full" style={{ width: `${Math.min((selectedPlayer.stats.assists / 15) * 100, 100)}%` }} />
                            </div>
                          </div>
                        </>
                      )}

                      {/* Sprint speed speed (Km/h) */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-mono text-neutral-400">
                          <span className="flex items-center gap-1">
                            <Zap className="w-3.5 h-3.5 text-brand-gold" /> Velocità di Picco
                          </span>
                          <span className="font-bold text-brand-gold">{selectedPlayer.stats.speed} km/h</span>
                        </div>
                        <div className="w-full bg-neutral-900 rounded-full h-1.5 overflow-hidden">
                          <div className="bg-brand-gold h-full rounded-full" style={{ width: `${(selectedPlayer.stats.speed / 36) * 100}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Performance Rating Shield */}
                  <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold border border-brand-gold/20">
                        <Trophy className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-white uppercase font-display">Rating MVP Globale</h5>
                        <p className="text-[10px] text-neutral-500 font-mono">Media statistica stagionale</p>
                      </div>
                    </div>
                    <span className="font-display font-black text-white text-3xl">{selectedPlayer.stats.rating}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
