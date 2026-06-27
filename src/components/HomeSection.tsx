import React, { useState } from 'react';
import { Calendar, Users, Trophy, ChevronRight, MessageSquare, Flame, BarChart2, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NewsArticle, Comment } from '../types';

interface HomeSectionProps {
  news: NewsArticle[];
  onAddComment: (articleId: string, comment: Comment) => void;
}

export default function HomeSection({ news, onAddComment }: HomeSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [newCommentAuthor, setNewCommentAuthor] = useState('');
  const [newCommentText, setNewCommentText] = useState('');
  const [pollVotes, setPollVotes] = useState({ home: 184, draw: 42, away: 15 });
  const [hasVoted, setHasVoted] = useState(false);

  // Quick stats counter helper
  const stats = [
    { label: 'Scudetti Ufficiali', value: '36', detail: 'Record Nazionale', icon: Trophy },
    { label: 'Coppe Italia', value: '15', detail: 'Plurititolati', icon: Star },
    { label: 'Capienza Allianz', value: '41.507', detail: 'Stadio di Proprietà', icon: Users },
    { label: 'Anno Fondazione', value: '1897', detail: 'Fondata da Studenti', icon: Calendar },
  ];

  const handleVote = (choice: 'home' | 'draw' | 'away') => {
    if (hasVoted) return;
    setPollVotes(prev => ({
      ...prev,
      [choice]: prev[choice] + 1
    }));
    setHasVoted(true);
  };

  const totalVotes = pollVotes.home + pollVotes.draw + pollVotes.away;
  const votePercentages = {
    home: Math.round((pollVotes.home / totalVotes) * 100),
    draw: Math.round((pollVotes.draw / totalVotes) * 100),
    away: Math.round((pollVotes.away / totalVotes) * 100),
  };

  const handlePostComment = (e: React.FormEvent, articleId: string) => {
    e.preventDefault();
    if (!newCommentAuthor.trim() || !newCommentText.trim()) return;

    const colors = [
      'bg-amber-500 text-black', 
      'bg-black text-white border border-neutral-700', 
      'bg-neutral-600 text-white', 
      'bg-indigo-600 text-white', 
      'bg-emerald-600 text-white'
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const comment: Comment = {
      id: `c-${Date.now()}`,
      author: newCommentAuthor,
      text: newCommentText,
      date: new Date().toISOString(),
      avatarColor: randomColor
    };

    onAddComment(articleId, comment);
    
    // Update local selected article state to show new comment immediately
    if (selectedArticle && selectedArticle.id === articleId) {
      setSelectedArticle({
        ...selectedArticle,
        comments: [...selectedArticle.comments, comment]
      });
    }

    setNewCommentText('');
    setNewCommentAuthor('');
  };

  return (
    <div className="space-y-16 pb-12" id="home-section-container">
      {/* Immersive Hero Banner */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-black" id="hero-banner">
        {/* Zebra Stripes background watermark */}
        <div className="absolute inset-0 opacity-20 zebra-bg" />
        {/* Modern dark gradientoverlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-transparent" />
        
        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl px-4 mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-brand-gold/30 text-xs tracking-widest uppercase font-bold text-brand-gold"
          >
            <Flame className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
            Il Club Più Titolato d'Italia
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-5xl md:text-8xl font-black text-white tracking-tighter leading-none uppercase"
          >
            FORZA <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-neutral-400">JUVENTUS</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-neutral-400 text-sm md:text-lg tracking-wide max-w-xl mx-auto font-light leading-relaxed"
          >
            Segui le ultime notizie, esplora le statistiche dettagliate della rosa, partecipa al forum dei tifosi e scrivi nel nostro blog bianconero.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="pt-4"
          >
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a 
                href="#news-section"
                className="px-6 py-3 bg-white text-black font-bold text-sm tracking-wider uppercase rounded-md hover:bg-neutral-200 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg"
              >
                Ultimissime Notizie
              </a>
              <div className="h-6 w-[1px] bg-neutral-800 hidden sm:block" />
              <div className="text-left hidden sm:flex items-center gap-2 text-xs text-neutral-400 font-mono">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span>Allianz Stadium Online Hub</span>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Subtle decorative bottom borders */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-gold via-white to-brand-gold" />
      </section>

      {/* Quick Numbers / Stat Cards Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex flex-col justify-between hover:border-neutral-700 transition-all shadow-xl group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-neutral-500 font-mono tracking-wider uppercase">{item.label}</span>
                  <div className="w-8 h-8 rounded-lg bg-neutral-950 flex items-center justify-center border border-neutral-800 text-brand-gold group-hover:text-white transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <h3 className="text-3xl md:text-4xl font-display font-black text-white group-hover:text-brand-gold transition-colors">{item.value}</h3>
                  <p className="text-xs text-neutral-400 mt-1">{item.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Main Grid: Matches Poll & Latest News */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12" id="news-section">
        {/* Left 2 Columns: News list & details */}
        <div className="lg:col-span-2 space-y-8" id="news-and-comments-pane">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight uppercase flex items-center gap-2">
              <span className="w-1.5 h-6 bg-brand-gold block rounded-full" />
              Notizie in Evidenza
            </h2>
            <span className="text-xs text-neutral-500 font-mono">Aggiornato in Tempo Reale</span>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {news.map((article) => (
              <motion.article
                key={article.id}
                whileHover={{ y: -4 }}
                className="bg-neutral-900/50 border border-neutral-800/80 rounded-xl overflow-hidden hover:border-neutral-700 transition-all flex flex-col md:flex-row h-full cursor-pointer"
                onClick={() => setSelectedArticle(article)}
                id={`article-card-${article.id}`}
              >
                <div className="md:w-2/5 relative h-48 md:h-auto overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-black/90 border border-brand-gold/30 rounded px-2.5 py-1 text-[10px] font-bold text-brand-gold uppercase font-mono tracking-widest">
                    {article.category}
                  </div>
                </div>

                <div className="p-6 md:w-3/5 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-xs text-neutral-500 font-mono">
                      {new Date(article.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-white leading-tight group-hover:text-brand-gold">
                      {article.title}
                    </h3>
                    <p className="text-sm text-neutral-400 line-clamp-2">
                      {article.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-neutral-800/60 pt-4">
                    <div className="flex items-center gap-2 text-xs text-neutral-400">
                      <MessageSquare className="w-4 h-4 text-brand-gold" />
                      <span>{article.comments.length} commenti</span>
                    </div>
                    <span className="text-xs text-brand-gold font-bold uppercase tracking-wider flex items-center gap-1">
                      Leggi tutto <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Right 1 Column: Next Match Info & Voting Poll */}
        <div className="space-y-8" id="match-predictions-pane">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
            <h2 className="text-2xl font-display font-bold text-white uppercase flex items-center gap-2">
              <span className="w-1.5 h-6 bg-brand-gold block rounded-full" />
              Prossimo Incontro
            </h2>
          </div>

          {/* Next Match Card */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 space-y-6" id="next-match-card">
            <div className="text-center space-y-1">
              <span className="bg-neutral-950 border border-neutral-800 rounded px-3 py-1 text-[10px] font-bold text-brand-gold font-mono tracking-widest uppercase">
                Serie A Enilive • Giornata 1
              </span>
              <p className="text-xs text-neutral-500 pt-1">Domenica, 21:00 CEST • Allianz Stadium, Torino</p>
            </div>

            {/* Teams Duel */}
            <div className="flex items-center justify-around py-2">
              {/* Juventus */}
              <div className="text-center space-y-2 w-24">
                <div className="w-16 h-16 mx-auto bg-white rounded-xl flex items-center justify-center shadow-lg border border-neutral-800">
                  <svg viewBox="0 0 100 100" className="w-11 h-11 text-black fill-current">
                    <path d="M40,15 L40,65 C40,75 48,83 58,83 C68,83 75,75 75,65 L75,50 L63,50 L63,65 C63,68 61,71 58,71 C55,71 52,68 52,65 L52,15 L40,15 Z M20,15 L20,55 C20,60 23,63 27,63 L27,51 C24,51 22,49 22,46 L22,15 L20,15 Z" />
                  </svg>
                </div>
                <h4 className="text-sm font-bold text-white truncate uppercase tracking-wider">Juventus</h4>
              </div>

              {/* VS */}
              <div className="text-center font-display font-black text-2xl text-neutral-600">VS</div>

              {/* Opponent (Generic Inter Milan lookalike/rival) */}
              <div className="text-center space-y-2 w-24">
                <div className="w-16 h-16 mx-auto bg-neutral-950 rounded-xl flex items-center justify-center shadow-lg border border-neutral-800">
                  <div className="w-10 h-10 rounded-full border-4 border-dashed border-blue-600 flex items-center justify-center">
                    <span className="font-display font-extrabold text-sm text-blue-500">INT</span>
                  </div>
                </div>
                <h4 className="text-sm font-bold text-white truncate uppercase tracking-wider">Inter Milan</h4>
              </div>
            </div>

            {/* Interactive Poll */}
            <div className="border-t border-neutral-800/80 pt-6 space-y-4" id="prediction-poll-container">
              <h5 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5 justify-center font-mono">
                <BarChart2 className="w-4 h-4 text-brand-gold" />
                Pronostico dei Tifosi
              </h5>

              {!hasVoted ? (
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    onClick={() => handleVote('home')}
                    className="py-2.5 bg-neutral-950 border border-neutral-800 hover:border-brand-gold rounded text-xs font-bold text-white transition-all uppercase hover:bg-neutral-900"
                  >
                    1 (Juve)
                  </button>
                  <button
                    onClick={() => handleVote('draw')}
                    className="py-2.5 bg-neutral-950 border border-neutral-800 hover:border-brand-gold rounded text-xs font-bold text-white transition-all uppercase hover:bg-neutral-900"
                  >
                    X (Pareggio)
                  </button>
                  <button
                    onClick={() => handleVote('away')}
                    className="py-2.5 bg-neutral-950 border border-neutral-800 hover:border-brand-gold rounded text-xs font-bold text-white transition-all uppercase hover:bg-neutral-900"
                  >
                    2 (Inter)
                  </button>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-3"
                >
                  {/* Progress Bars */}
                  <div>
                    <div className="flex justify-between text-xs text-neutral-400 mb-1">
                      <span>Vittoria Juventus (1)</span>
                      <span className="font-bold text-brand-gold">{votePercentages.home}%</span>
                    </div>
                    <div className="w-full bg-neutral-950 rounded-full h-2 overflow-hidden border border-neutral-800">
                      <div className="bg-brand-gold h-full rounded-full" style={{ width: `${votePercentages.home}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-neutral-400 mb-1">
                      <span>Pareggio (X)</span>
                      <span className="font-bold text-white">{votePercentages.draw}%</span>
                    </div>
                    <div className="w-full bg-neutral-950 rounded-full h-2 overflow-hidden border border-neutral-800">
                      <div className="bg-neutral-400 h-full rounded-full" style={{ width: `${votePercentages.draw}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-neutral-400 mb-1">
                      <span>Vittoria Inter (2)</span>
                      <span className="font-bold text-neutral-500">{votePercentages.away}%</span>
                    </div>
                    <div className="w-full bg-neutral-950 rounded-full h-2 overflow-hidden border border-neutral-800">
                      <div className="bg-neutral-700 h-full rounded-full" style={{ width: `${votePercentages.away}%` }} />
                    </div>
                  </div>

                  <p className="text-[10px] text-center text-emerald-500 font-mono mt-2 animate-pulse">
                    ✓ Voto registrato con successo! ({totalVotes} voti totali)
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Modal for Article Reading & Commenting */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm overflow-y-auto"
            id="article-detail-modal"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-neutral-950 border border-neutral-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 bg-black/80 rounded-full border border-neutral-800 text-white flex items-center justify-center hover:bg-brand-gold hover:text-black transition-colors"
                aria-label="Chiudi articolo"
              >
                ✕
              </button>

              {/* Cover Image */}
              <div className="h-64 md:h-80 relative">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent" />
                <div className="absolute bottom-4 left-6">
                  <span className="bg-brand-gold text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded font-mono">
                    {selectedArticle.category}
                  </span>
                </div>
              </div>

              {/* Article content */}
              <div className="p-6 md:p-8 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs text-neutral-500 font-mono">
                    {new Date(selectedArticle.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight">
                    {selectedArticle.title}
                  </h2>
                  <p className="text-neutral-300 text-sm italic border-l-2 border-brand-gold pl-3">
                    {selectedArticle.subtitle}
                  </p>
                </div>

                <div className="text-neutral-300 text-sm leading-relaxed whitespace-pre-line border-b border-neutral-900 pb-8">
                  {selectedArticle.content}
                </div>

                {/* Comment Section */}
                <div className="space-y-6">
                  <h4 className="text-base font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-brand-gold" />
                    Commenti dei Tifosi ({selectedArticle.comments.length})
                  </h4>

                  {/* Add Comment Form */}
                  <form onSubmit={(e) => handlePostComment(e, selectedArticle.id)} className="space-y-3 bg-neutral-900 p-4 rounded-xl border border-neutral-800">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="comment-author" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Nickname</label>
                        <input
                          id="comment-author"
                          type="text"
                          required
                          value={newCommentAuthor}
                          onChange={(e) => setNewCommentAuthor(e.target.value)}
                          placeholder="E.g., BianconeroDOC"
                          className="w-full bg-black border border-neutral-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-gold"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="comment-text" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Commento</label>
                      <textarea
                        id="comment-text"
                        rows={3}
                        required
                        value={newCommentText}
                        onChange={(e) => setNewCommentText(e.target.value)}
                        placeholder="Lascia la tua opinione su questa notizia..."
                        className="w-full bg-black border border-neutral-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-gold resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-brand-gold hover:bg-brand-gold-hover text-black font-bold text-xs rounded uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Invia Commento
                    </button>
                  </form>

                  {/* Comments List */}
                  <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
                    {selectedArticle.comments.length === 0 ? (
                      <p className="text-xs text-neutral-500 italic text-center py-4">Nessun commento presente. Scrivi il primo commento!</p>
                    ) : (
                      selectedArticle.comments.map((comment) => (
                        <div key={comment.id} className="flex gap-3 text-xs bg-neutral-900/40 p-3 rounded-lg border border-neutral-900">
                          <div className={`w-8 h-8 rounded-full ${comment.avatarColor} flex items-center justify-center font-bold text-xs shrink-0 uppercase`}>
                            {comment.author.substring(0, 2)}
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-white">{comment.author}</span>
                              <span className="text-[10px] text-neutral-500">
                                {new Date(comment.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <p className="text-neutral-300 leading-relaxed">{comment.text}</p>
                          </div>
                        </div>
                      ))
                    )}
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
