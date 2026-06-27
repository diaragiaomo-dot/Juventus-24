import React, { useState } from 'react';
import { BlogPost, Comment } from '../types';
import { BookOpen, Calendar, User, PenTool, MessageSquare, PlusCircle, ArrowLeft, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BlogSectionProps {
  blogPosts: BlogPost[];
  onAddBlogPost: (newPost: BlogPost) => void;
  onAddBlogComment: (postId: string, comment: Comment) => void;
}

export default function BlogSection({ blogPosts, onAddBlogPost, onAddBlogComment }: BlogSectionProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostSubtitle, setNewPostSubtitle] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('Analisi Tattica');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostAuthor, setNewPostAuthor] = useState('');

  // Comment state inside detailed view
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentText, setCommentText] = useState('');

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim() || !newPostAuthor.trim()) return;

    // Use a high quality generic football Unsplash image for new articles based on category
    let coverUrl = 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800'; // default match
    if (newPostCategory === 'Storie Bianconere') {
      coverUrl = 'https://images.unsplash.com/photo-1577223625856-7589e2f3df7b?auto=format&fit=crop&q=80&w=800';
    } else if (newPostCategory === 'Infortuni' || newPostCategory === 'Calciomercato') {
      coverUrl = 'https://images.unsplash.com/photo-1524012435808-f13670984920?auto=format&fit=crop&q=80&w=800';
    }

    const newPost: BlogPost = {
      id: `blog-post-${Date.now()}`,
      title: newPostTitle,
      subtitle: newPostSubtitle,
      content: newPostContent,
      author: newPostAuthor,
      date: new Date().toISOString(),
      category: newPostCategory,
      comments: []
    };

    onAddBlogPost(newPost);

    // Reset Form
    setNewPostTitle('');
    setNewPostSubtitle('');
    setNewPostCategory('Analisi Tattica');
    setNewPostContent('');
    setNewPostAuthor('');
    setIsFormOpen(false);

    alert('Articolo pubblicato con successo nel blog!');
  };

  const handlePostComment = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    if (!commentAuthor.trim() || !commentText.trim()) return;

    const colors = [
      'bg-amber-500 text-black', 
      'bg-black text-white border border-neutral-700', 
      'bg-neutral-600 text-white', 
      'bg-indigo-600 text-white', 
      'bg-emerald-600 text-white'
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const comment: Comment = {
      id: `bc-${Date.now()}`,
      author: commentAuthor,
      text: commentText,
      date: new Date().toISOString(),
      avatarColor: randomColor
    };

    onAddBlogComment(postId, comment);

    // Update locally displayed post with new comment
    if (selectedPost && selectedPost.id === postId) {
      setSelectedPost({
        ...selectedPost,
        comments: [...selectedPost.comments, comment]
      });
    }

    setCommentAuthor('');
    setCommentText('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12" id="blog-page-container">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-neutral-900 pb-8">
        <div className="space-y-3 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs text-brand-gold font-mono uppercase tracking-widest">
            <BookOpen className="w-4 h-4" /> Spazio Editoriale
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-black text-white uppercase tracking-tight">
            Il Blog dei <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-gold">Tifosi</span>
          </h1>
          <p className="text-neutral-400 text-xs md:text-sm max-w-lg font-light leading-relaxed">
            Leggi le opinioni e analisi degli esperti o scrivi il tuo articolo personalizzato per condividerlo con tutta la community bianconera.
          </p>
        </div>

        {/* Create article button */}
        <button
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="flex items-center gap-2 px-5 py-3 bg-brand-gold hover:bg-brand-gold-hover text-black font-bold text-xs uppercase tracking-wider rounded-lg transition-transform active:scale-95 shadow-lg shadow-brand-gold/10 cursor-pointer"
        >
          <PenTool className="w-4 h-4" />
          {isFormOpen ? 'Annulla Scrittura' : 'Scrivi un Articolo'}
        </button>
      </div>

      {/* Slide down / Collapsible form to compose article */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <form onSubmit={handleCreatePost} className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 md:p-8 space-y-6" id="write-article-form">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-brand-gold" />
                Componi un Nuovo Articolo
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="article-title" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Titolo Articolo *</label>
                  <input
                    id="article-title"
                    type="text"
                    required
                    value={newPostTitle}
                    onChange={(e) => setNewPostTitle(e.target.value)}
                    placeholder="E.g., Analisi post partita o pensieri tattici"
                    className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold"
                  />
                </div>
                <div>
                  <label htmlFor="article-subtitle" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Sottotitolo / Breve Riassunto</label>
                  <input
                    id="article-subtitle"
                    type="text"
                    value={newPostSubtitle}
                    onChange={(e) => setNewPostSubtitle(e.target.value)}
                    placeholder="E.g., I punti cardine dell'incontro o prospettive future"
                    className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold"
                  />
                </div>
                <div>
                  <label htmlFor="article-category" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Categoria</label>
                  <select
                    id="article-category"
                    value={newPostCategory}
                    onChange={(e) => setNewPostCategory(e.target.value)}
                    className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold"
                  >
                    <option value="Analisi Tattica">Analisi Tattica</option>
                    <option value="Storie Bianconere">Storie Bianconere</option>
                    <option value="Calciomercato">Calciomercato</option>
                    <option value="Opere e Pensieri">Opere e Pensieri</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="article-author" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Nome Autore *</label>
                  <input
                    id="article-author"
                    type="text"
                    required
                    value={newPostAuthor}
                    onChange={(e) => setNewPostAuthor(e.target.value)}
                    placeholder="E.g., Dott. Bianconero"
                    className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="article-content" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Contenuto dell'Articolo *</label>
                <textarea
                  id="article-content"
                  required
                  rows={8}
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  placeholder="Scrivi qui il corpo del tuo articolo con dovizia di particolari..."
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
                  Pubblica Articolo
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main layout: Grid of articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="blog-articles-grid">
        {blogPosts.map((post) => (
          <motion.div
            key={post.id}
            whileHover={{ y: -4 }}
            className="bg-neutral-900 border border-neutral-800 hover:border-neutral-700 rounded-2xl p-6 flex flex-col justify-between hover:shadow-xl transition-all h-[340px] cursor-pointer"
            onClick={() => setSelectedPost(post)}
            id={`blog-card-${post.id}`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="bg-neutral-950 border border-neutral-800 px-2.5 py-1 text-[9px] font-bold text-brand-gold font-mono rounded uppercase tracking-wider">
                  {post.category}
                </span>
                <span className="text-[10px] text-neutral-500 font-mono flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(post.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display font-bold text-white text-xl tracking-tight leading-tight line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-neutral-400 font-light line-clamp-3">
                  {post.subtitle || post.content}
                </p>
              </div>
            </div>

            <div className="border-t border-neutral-800/80 pt-4 flex items-center justify-between text-xs">
              <span className="text-neutral-500 font-medium flex items-center gap-1.5 font-mono">
                <User className="w-3.5 h-3.5 text-brand-gold" />
                Scritto da: <span className="text-white font-bold">{post.author}</span>
              </span>
              <span className="text-brand-gold font-bold flex items-center gap-1 uppercase tracking-wider text-[10px]">
                <MessageSquare className="w-4 h-4 text-brand-gold" />
                {post.comments.length} Commenti
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Full reading post dialog / overlay */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-y-auto"
            id="blog-detail-overlay"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              className="bg-neutral-950 border border-neutral-800 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative p-6 md:p-10 space-y-8"
            >
              {/* Close Overlay */}
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-6 right-6 z-10 w-9 h-9 bg-black border border-neutral-800 text-white flex items-center justify-center rounded-full hover:bg-brand-gold hover:text-black transition-colors"
                aria-label="Chiudi articolo blog"
              >
                ✕
              </button>

              {/* Category, Date & Author header */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-500 font-mono">
                  <span className="bg-brand-gold/10 text-brand-gold border border-brand-gold/20 px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                    {selectedPost.category}
                  </span>
                  <span>{new Date(selectedPost.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-white">
                    <User className="w-3.5 h-3.5 text-brand-gold" /> {selectedPost.author}
                  </span>
                </div>

                <h2 className="text-2xl md:text-4xl font-display font-black text-white tracking-tight uppercase leading-tight">
                  {selectedPost.title}
                </h2>

                {selectedPost.subtitle && (
                  <p className="text-sm md:text-base text-neutral-300 italic border-l-4 border-brand-gold pl-4 font-light">
                    {selectedPost.subtitle}
                  </p>
                )}
              </div>

              {/* Article content block */}
              <div className="text-neutral-300 text-sm md:text-base leading-relaxed whitespace-pre-line border-b border-neutral-900 pb-10">
                {selectedPost.content}
              </div>

              {/* Interactive commenting section */}
              <div className="space-y-6">
                <h4 className="text-base font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-brand-gold" />
                  Commenti dei lettori ({selectedPost.comments.length})
                </h4>

                {/* Form to submit blog comments */}
                <form onSubmit={(e) => handlePostComment(e, selectedPost.id)} className="space-y-3 bg-neutral-900 p-5 rounded-2xl border border-neutral-800">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="blog-comment-author" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Il Tuo Nome / Nickname</label>
                      <input
                        id="blog-comment-author"
                        type="text"
                        required
                        value={commentAuthor}
                        onChange={(e) => setCommentAuthor(e.target.value)}
                        placeholder="E.g., CurvaSudPazzo"
                        className="w-full bg-black border border-neutral-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="blog-comment-text" className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Lascia il tuo parere</label>
                    <textarea
                      id="blog-comment-text"
                      rows={3}
                      required
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Commenta questo articolo con educazione..."
                      className="w-full bg-black border border-neutral-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-gold resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-brand-gold hover:bg-brand-gold-hover text-black font-bold text-xs rounded uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Invia Parere
                  </button>
                </form>

                {/* Comment collection */}
                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                  {selectedPost.comments.length === 0 ? (
                    <p className="text-xs text-neutral-500 italic text-center py-4">Ancora nessun parere espresso. Scrivi tu per primo!</p>
                  ) : (
                    selectedPost.comments.map((comment) => (
                      <div key={comment.id} className="flex gap-3 text-xs bg-neutral-900/50 p-4 rounded-xl border border-neutral-900">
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
                          <p className="text-neutral-300 leading-relaxed font-light">{comment.text}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
