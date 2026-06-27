import React, { useState } from 'react';
import { ForumTopic, ForumReply } from '../types';
import { MessageSquare, MessageCircle, User, Calendar, PlusCircle, PenTool, ArrowLeft, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ForumSectionProps {
  topics: ForumTopic[];
  onAddTopic: (newTopic: ForumTopic) => void;
  onAddReply: (topicId: string, reply: ForumReply) => void;
}

export default function ForumSection({ topics, onAddTopic, onAddReply }: ForumSectionProps) {
  const [selectedTopic, setSelectedTopic] = useState<ForumTopic | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [newTopicDesc, setNewTopicDesc] = useState('');
  const [newTopicCategory, setNewTopicCategory] = useState('Calciomercato');
  const [newTopicAuthor, setNewTopicAuthor] = useState('');

  // Reply states inside thread detail
  const [replyAuthor, setReplyAuthor] = useState('');
  const [replyText, setReplyText] = useState('');

  const handleCreateTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopicTitle.trim() || !newTopicDesc.trim() || !newTopicAuthor.trim()) return;

    const newTopic: ForumTopic = {
      id: `forum-topic-${Date.now()}`,
      title: newTopicTitle,
      description: newTopicDesc,
      category: newTopicCategory,
      author: newTopicAuthor,
      date: new Date().toISOString(),
      replies: []
    };

    onAddTopic(newTopic);

    // Reset inputs
    setNewTopicTitle('');
    setNewTopicDesc('');
    setNewTopicCategory('Calciomercato');
    setNewTopicAuthor('');
    setIsFormOpen(false);

    alert('Discussione aperta nel forum con successo!');
  };

  const handlePostReply = (e: React.FormEvent, topicId: string) => {
    e.preventDefault();
    if (!replyAuthor.trim() || !replyText.trim()) return;

    const colors = [
      'bg-indigo-600 text-white', 
      'bg-purple-600 text-white', 
      'bg-emerald-600 text-white', 
      'bg-amber-500 text-black', 
      'bg-neutral-600 text-white', 
      'bg-rose-600 text-white'
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const reply: ForumReply = {
      id: `reply-${Date.now()}`,
      author: replyAuthor,
      text: replyText,
      date: new Date().toISOString(),
      avatarColor: randomColor
    };

    onAddReply(topicId, reply);

    // Update locally displayed topic to reflect the new comment
    if (selectedTopic && selectedTopic.id === topicId) {
      setSelectedTopic({
        ...selectedTopic,
        replies: [...selectedTopic.replies, reply]
      });
    }

    setReplyAuthor('');
    setReplyText('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12" id="forum-page-wrapper">
      <AnimatePresence mode="wait">
        {!selectedTopic ? (
          // VIEW A: List of all discussions
          <motion.div
            key="list-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-10"
          >
            {/* Forum Header */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-neutral-900 pb-8">
              <div className="space-y-3 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs text-brand-gold font-mono uppercase tracking-widest">
                  <MessageSquare className="w-4 h-4" /> Curva Sud Digitale
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-black text-white uppercase tracking-tight">
                  Forum dei <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-gold">Tifosi</span>
                </h1>
                <p className="text-neutral-400 text-xs md:text-sm max-w-lg font-light leading-relaxed">
                  Connettiti con migliaia di juventini nel mondo. Discuti di tattiche, calciomercato, trasferte o commenta le ultime prestazioni.
                </p>
              </div>

              {/* Compose Topic Trigger button */}
              <button
                onClick={() => setIsFormOpen(!isFormOpen)}
                className="flex items-center gap-2 px-5 py-3 bg-brand-gold hover:bg-brand-gold-hover text-black font-bold text-xs uppercase tracking-wider rounded-lg transition-transform active:scale-95 shadow-lg shadow-brand-gold/10 cursor-pointer shrink-0"
              >
                <PlusCircle className="w-4 h-4" />
                {isFormOpen ? 'Annulla' : 'Apri Discussione'}
              </button>
            </div>

            {/* Compose topic form */}
            <AnimatePresence>
              {isFormOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <form onSubmit={handleCreateTopic} className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 md:p-8 space-y-6" id="create-topic-form">
                    <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                      <PenTool className="w-5 h-5 text-brand-gold" />
                      Avvia un Nuovo Dibattito
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="topic-title" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Titolo Discussione *</label>
                        <input
                          id="topic-title"
                          type="text"
                          required
                          value={newTopicTitle}
                          onChange={(e) => setNewTopicTitle(e.target.value)}
                          placeholder="E.g., Idee su acquisti a centrocampo"
                          className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold"
                        />
                      </div>
                      <div>
                        <label htmlFor="topic-category" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Categoria Discussione</label>
                        <select
                          id="topic-category"
                          value={newTopicCategory}
                          onChange={(e) => setNewTopicCategory(e.target.value)}
                          className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold"
                        >
                          <option value="Calciomercato">Calciomercato</option>
                          <option value="Tattica">Tattica</option>
                          <option value="Trasferte & Biglietti">Trasferte & Biglietti</option>
                          <option value="Generale">Discussione Generale</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="topic-author" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Il Tuo Nickname *</label>
                        <input
                          id="topic-author"
                          type="text"
                          required
                          value={newTopicAuthor}
                          onChange={(e) => setNewTopicAuthor(e.target.value)}
                          placeholder="E.g., AlexSuperJuve"
                          className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="topic-desc" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Argomentazione / Dettaglio Discussione *</label>
                      <textarea
                        id="topic-desc"
                        required
                        rows={5}
                        value={newTopicDesc}
                        onChange={(e) => setNewTopicDesc(e.target.value)}
                        placeholder="Argomenta con cura il tuo punto di vista per favorire lo scambio civile di opinioni..."
                        className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold resize-none"
                      />
                    </div>

                    <div className="flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setIsFormOpen(false)}
                        className="px-4 py-2.5 border border-neutral-800 text-neutral-400 hover:text-white rounded-lg text-xs font-bold uppercase transition-colors"
                      >
                        Annulla
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-brand-gold hover:bg-brand-gold-hover text-black font-bold text-xs rounded-lg uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Apri Discussione
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* List of active topics */}
            <div className="space-y-4" id="forum-topics-list">
              {topics.map((topic) => (
                <div
                  key={topic.id}
                  onClick={() => setSelectedTopic(topic)}
                  id={`topic-item-${topic.id}`}
                  className="bg-neutral-900 border border-neutral-800 hover:border-neutral-700 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 cursor-pointer hover:shadow-lg transition-all"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="bg-neutral-950 border border-neutral-800 px-2.5 py-1 text-[9px] font-bold text-brand-gold font-mono rounded uppercase tracking-wider">
                        {topic.category}
                      </span>
                      <span className="text-[10px] text-neutral-500 font-mono flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(topic.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' })}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-white text-lg tracking-tight hover:text-brand-gold transition-colors">
                      {topic.title}
                    </h3>
                    <p className="text-xs text-neutral-400 line-clamp-1 font-light">
                      {topic.description}
                    </p>
                  </div>

                  {/* Right: metadata (replies, author) */}
                  <div className="flex items-center gap-6 border-t border-neutral-800/60 md:border-t-0 pt-3 md:pt-0 w-full md:w-auto justify-between md:justify-end">
                    <span className="text-neutral-500 text-xs font-mono flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-brand-gold" />
                      di <span className="text-white font-semibold">{topic.author}</span>
                    </span>

                    <div className="flex items-center gap-2 px-3 py-1.5 bg-black rounded-lg border border-neutral-800">
                      <MessageCircle className="w-4 h-4 text-brand-gold" />
                      <span className="text-xs font-bold text-white font-mono">{topic.replies.length} risposte</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          // VIEW B: Detailed thread reading & replying
          <motion.div
            key="thread-view"
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 15 }}
            className="space-y-8"
            id="forum-topic-detail"
          >
            {/* Back Button */}
            <button
              onClick={() => setSelectedTopic(null)}
              className="flex items-center gap-2 text-xs font-bold text-neutral-400 hover:text-white uppercase tracking-wider transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-brand-gold" />
              Torna alle discussioni
            </button>

            {/* Main Thread OP Card */}
            <div className="bg-neutral-900 border border-neutral-800 p-6 md:p-8 rounded-2xl space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500 font-mono">
                <span className="bg-brand-gold/10 text-brand-gold border border-brand-gold/20 px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                  {selectedTopic.category}
                </span>
                <span>{new Date(selectedTopic.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                <span>•</span>
                <span className="flex items-center gap-1 text-white">
                  <User className="w-3.5 h-3.5 text-brand-gold" /> {selectedTopic.author}
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-display font-black text-white uppercase tracking-tight">
                {selectedTopic.title}
              </h2>

              <p className="text-neutral-300 text-sm md:text-base leading-relaxed whitespace-pre-line border-t border-neutral-800/80 pt-4 font-light">
                {selectedTopic.description}
              </p>
            </div>

            {/* List of Replies */}
            <div className="space-y-4">
              <h4 className="text-base font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-brand-gold animate-bounce" />
                Risposte dei Tifosi ({selectedTopic.replies.length})
              </h4>

              <div className="space-y-4">
                {selectedTopic.replies.length === 0 ? (
                  <p className="text-xs text-neutral-500 italic text-center py-6 bg-neutral-900/20 border border-dashed border-neutral-800 rounded-xl">
                    Ancora nessuna risposta per questa discussione. Lascia la prima risposta!
                  </p>
                ) : (
                  selectedTopic.replies.map((reply) => (
                    <div key={reply.id} className="flex gap-4 text-xs bg-neutral-900/50 p-5 rounded-xl border border-neutral-800">
                      <div className={`w-9 h-9 rounded-full ${reply.avatarColor} flex items-center justify-center font-bold text-xs shrink-0 uppercase shadow-md`}>
                        {reply.author.substring(0, 2)}
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-sm">{reply.author}</span>
                          <span className="text-[10px] text-neutral-500 font-mono">
                            {new Date(reply.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-neutral-300 leading-relaxed font-light text-sm">{reply.text}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Post Reply Form */}
            <form onSubmit={(e) => handlePostReply(e, selectedTopic.id)} className="space-y-3 bg-neutral-900 p-6 rounded-2xl border border-neutral-800">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                Scrivi una Risposta
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="reply-author" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Il Tuo Nickname *</label>
                  <input
                    id="reply-author"
                    type="text"
                    required
                    value={replyAuthor}
                    onChange={(e) => setReplyAuthor(e.target.value)}
                    placeholder="E.g., CapitanoDOC"
                    className="w-full bg-black border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-gold"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="reply-text" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Testo della risposta *</label>
                <textarea
                  id="reply-text"
                  rows={4}
                  required
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Scrivi qui la tua argomentazione civile..."
                  className="w-full bg-black border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-gold resize-none"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 bg-brand-gold hover:bg-brand-gold-hover text-black font-bold text-xs rounded-lg uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Invia Risposta
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
