import React, { useState } from 'react';
import { Menu, X, Shield, MessageSquare, BookOpen, Users, Trophy, History, PhoneCall, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentTab: string;
  setTab: (tab: string) => void;
}

export default function Navbar({ currentTab, setTab }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'history', label: 'Storia', icon: History },
    { id: 'squad', label: 'Rosa & Statistiche', icon: Users },
    { id: 'palmares', label: 'Palmarès', icon: Trophy },
    { id: 'blog', label: 'Blog', icon: BookOpen },
    { id: 'forum', label: 'Forum Tifosi', icon: MessageSquare },
    { id: 'contacts', label: 'Contatti', icon: PhoneCall },
  ];

  const handleNavClick = (tabId: string) => {
    setTab(tabId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 bg-black/95 border-b border-neutral-800 backdrop-blur-md" id="app-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleNavClick('home')}>
            <div className="relative flex items-center justify-center w-11 h-11 bg-white rounded-lg transition-transform duration-300 group-hover:scale-105">
              {/* Minimalist Juventus Double J SVG logo representation */}
              <svg 
                viewBox="0 0 100 100" 
                className="w-8 h-8 text-black fill-current"
                aria-label="Juventus Logo"
              >
                <path d="M40,15 L40,65 C40,75 48,83 58,83 C68,83 75,75 75,65 L75,50 L63,50 L63,65 C63,68 61,71 58,71 C55,71 52,68 52,65 L52,15 L40,15 Z M20,15 L20,55 C20,60 23,63 27,63 L27,51 C24,51 22,49 22,46 L22,15 L20,15 Z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold tracking-widest text-lg text-white leading-tight">
                JUVENTUS
              </span>
              <span className="text-xs text-brand-gold font-semibold tracking-wider">
                FAN PORTAL
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-link-${item.id}`}
                  className={`relative flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-all duration-300 ${
                    isActive 
                      ? 'text-brand-gold bg-neutral-900/80 border border-brand-gold/20' 
                      : 'text-neutral-300 hover:text-white hover:bg-neutral-900/45'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-brand-gold' : 'text-neutral-400'}`} />
                  {item.label}
                  {isActive && (
                    <motion.span 
                      layoutId="activeTabGlow"
                      className="absolute bottom-0 left-4 right-4 h-[2px] bg-brand-gold shadow-[0_2px_8px_rgba(212,175,55,0.4)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="mobile-menu-btn"
              className="inline-flex items-center justify-center p-2 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-900 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden bg-neutral-950 border-b border-neutral-800"
            id="mobile-menu"
          >
            <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    id={`mobile-nav-link-${item.id}`}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-md text-base font-medium transition-colors ${
                      isActive
                        ? 'text-brand-gold bg-neutral-900 border-l-4 border-brand-gold'
                        : 'text-neutral-300 hover:text-white hover:bg-neutral-900/50'
                    }`}
                  >
                    <Icon className="w-5 h-5 text-neutral-400" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
