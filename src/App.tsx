import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeSection from './components/HomeSection';
import HistorySection from './components/HistorySection';
import SquadSection from './components/SquadSection';
import PalmaresSection from './components/PalmaresSection';
import BlogSection from './components/BlogSection';
import ForumSection from './components/ForumSection';
import ContactsSection from './components/ContactsSection';

import { NewsArticle, BlogPost, ForumTopic, Comment, ForumReply } from './types';
import { INITIAL_NEWS, INITIAL_BLOG, INITIAL_FORUM_TOPICS } from './data/mockData';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentTab, setTab] = useState<string>('home');

  // Interactive Database persistent states backed by localStorage
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [forumTopics, setForumTopics] = useState<ForumTopic[]>([]);

  // On mount, load data from localStorage or seed initially
  useEffect(() => {
    const savedNews = localStorage.getItem('juve_portal_news');
    const savedBlog = localStorage.getItem('juve_portal_blog');
    const savedForum = localStorage.getItem('juve_portal_forum');

    if (savedNews) {
      setNews(JSON.parse(savedNews));
    } else {
      setNews(INITIAL_NEWS);
      localStorage.setItem('juve_portal_news', JSON.stringify(INITIAL_NEWS));
    }

    if (savedBlog) {
      setBlogPosts(JSON.parse(savedBlog));
    } else {
      setBlogPosts(INITIAL_BLOG);
      localStorage.setItem('juve_portal_blog', JSON.stringify(INITIAL_BLOG));
    }

    if (savedForum) {
      setForumTopics(JSON.parse(savedForum));
    } else {
      setForumTopics(INITIAL_FORUM_TOPICS);
      localStorage.setItem('juve_portal_forum', JSON.stringify(INITIAL_FORUM_TOPICS));
    }
  }, []);

  // Update localStorage when states mutate
  const updateNews = (updated: NewsArticle[]) => {
    setNews(updated);
    localStorage.setItem('juve_portal_news', JSON.stringify(updated));
  };

  const updateBlog = (updated: BlogPost[]) => {
    setBlogPosts(updated);
    localStorage.setItem('juve_portal_blog', JSON.stringify(updated));
  };

  const updateForum = (updated: ForumTopic[]) => {
    setForumTopics(updated);
    localStorage.setItem('juve_portal_forum', JSON.stringify(updated));
  };

  // 1. News commenting action
  const handleAddNewsComment = (articleId: string, comment: Comment) => {
    const updatedNews = news.map(article => {
      if (article.id === articleId) {
        return {
          ...article,
          comments: [...article.comments, comment]
        };
      }
      return article;
    });
    updateNews(updatedNews);
  };

  // 2. Blog writing action
  const handleAddBlogPost = (newPost: BlogPost) => {
    const updatedBlog = [newPost, ...blogPosts];
    updateBlog(updatedBlog);
  };

  // 3. Blog commenting action
  const handleAddBlogComment = (postId: string, comment: Comment) => {
    const updatedBlog = blogPosts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, comment]
        };
      }
      return post;
    });
    updateBlog(updatedBlog);
  };

  // 4. Forum topic creation action
  const handleAddForumTopic = (newTopic: ForumTopic) => {
    const updatedForum = [newTopic, ...forumTopics];
    updateForum(updatedForum);
  };

  // 5. Forum replying action
  const handleAddForumReply = (topicId: string, reply: ForumReply) => {
    const updatedForum = forumTopics.map(topic => {
      if (topic.id === topicId) {
        return {
          ...topic,
          replies: [...topic.replies, reply]
        };
      }
      return topic;
    });
    updateForum(updatedForum);
  };

  // View renderer helper
  const renderTabContent = () => {
    switch (currentTab) {
      case 'home':
        return <HomeSection news={news} onAddComment={handleAddNewsComment} />;
      case 'history':
        return <HistorySection />;
      case 'squad':
        return <SquadSection />;
      case 'palmares':
        return <PalmaresSection />;
      case 'blog':
        return (
          <BlogSection 
            blogPosts={blogPosts} 
            onAddBlogPost={handleAddBlogPost} 
            onAddBlogComment={handleAddBlogComment} 
          />
        );
      case 'forum':
        return (
          <ForumSection 
            topics={forumTopics} 
            onAddTopic={handleAddForumTopic} 
            onAddReply={handleAddForumReply} 
          />
        );
      case 'contacts':
        return <ContactsSection />;
      default:
        return <HomeSection news={news} onAddComment={handleAddNewsComment} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-black text-brand-white selection:bg-brand-gold selection:text-black">
      {/* Premium Header/Navigation */}
      <Navbar currentTab={currentTab} setTab={setTab} />

      {/* Primary Animated Canvas Viewport */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="w-full"
          >
            {renderTabContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Premium Footer */}
      <Footer setTab={setTab} />
    </div>
  );
}
