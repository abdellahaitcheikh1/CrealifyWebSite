import React, { useState, useEffect } from 'react';
import { Menu, X, Video, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Pourquoi nous', href: '#pourquoi' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Processus', href: '#processus' },
  { label: 'Tarifs', href: '#tarifs' },
  { label: 'Avis', href: '#temoignages' },
];

const whatsappNumber = '+212621309235';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100'
            : 'bg-white/90 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18">
            {/* Brand Logo */}
            <a
              href="#"
              className="flex items-center gap-2.5 group select-none"
              aria-label="Crealify - Accueil"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#893EB8] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200">
                <Video size={17} className="text-white" fill="white" />
              </div>
              <span className="font-extrabold text-xl sm:text-2xl text-gray-900 tracking-tight">
                Crealify
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-7 lg:gap-8" aria-label="Navigation principale">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="relative text-sm font-semibold text-gray-600 hover:text-[#893EB8] transition-colors duration-150 focus:outline-none focus:text-[#893EB8] group py-1"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#893EB8] transition-all duration-300 group-hover:w-full rounded-full" />
                </button>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  "Bonjour Crealify, je souhaite lancer mon premier projet vidéo UGC."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#893EB8] hover:bg-[#722E9D] text-white font-bold text-xs lg:text-sm shadow-md transition-all duration-200 hover:scale-105"
              >
                <MessageCircle size={15} />
                <span>Commander</span>
              </a>
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <button
              className="md:hidden w-11 h-11 rounded-xl flex items-center justify-center text-gray-700 hover:text-[#893EB8] hover:bg-purple-50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#893EB8]"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden bg-white border-t border-gray-100 shadow-2xl overflow-hidden"
            >
              <nav
                className="max-w-6xl mx-auto px-4 py-5 flex flex-col gap-1.5"
                aria-label="Navigation mobile"
              >
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ x: -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => handleNavClick(link.href)}
                    className="text-left px-4 py-3 text-base font-semibold text-gray-800 hover:text-[#893EB8] hover:bg-purple-50 rounded-xl transition-colors focus:outline-none focus:bg-purple-50 active:bg-purple-100"
                  >
                    {link.label}
                  </motion.button>
                ))}

                {/* Mobile Quick Action Button */}
                <div className="pt-3 mt-1 border-t border-gray-100">
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                      "Bonjour Crealify, je souhaite lancer mon premier projet vidéo UGC."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#893EB8] text-white font-bold text-sm shadow-md transition-all active:scale-98"
                  >
                    <MessageCircle size={16} />
                    <span>Commander sur WhatsApp</span>
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Backdrop overlay for mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/30 backdrop-blur-xs z-40 md:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
