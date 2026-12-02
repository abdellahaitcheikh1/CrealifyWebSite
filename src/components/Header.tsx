import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { label: 'Pourquoi nous', href: '#pourquoi' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Processus', href: '#processus' },
  { label: 'Tarifs', href: '#tarifs' },
  { label: 'Avis', href: '#temoignages' },
];

export const WHATSAPP = '+212621309235';
export const waLink = (msg: string) => `https://wa.me/${WHATSAPP.replace('+', '')}?text=${encodeURIComponent(msg)}`;
export const scrollToId = (href: string) => {
  const el = document.querySelector(href);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
};

export const Logo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`inline-flex items-center gap-2.5 font-display text-[1.35rem] font-bold tracking-tight ${className}`}>
    <span className="relative flex h-8 w-8 items-center justify-center rounded-[10px] bg-gradient-to-br from-violet-300 to-violet-600 shadow-[0_6px_18px_-4px_rgba(137,62,184,.7)]">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" /></svg>
    </span>
    crealify
  </span>
);

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = (href: string) => { setOpen(false); scrollToId(href); };
  const msg = 'Bonjour Crealify, je souhaite lancer mon premier projet vidéo UGC.';

  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-white transition-all duration-300 ${scrolled || open ? 'bg-night/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#" aria-label="Crealify — accueil"><Logo /></a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation principale">
          {navLinks.map((l) => (
            <button key={l.href} onClick={() => go(l.href)} className="rounded-full px-4 py-2 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white">{l.label}</button>
          ))}
        </nav>

        <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-night transition hover:bg-violet-300 md:inline-flex">
          Commander <ArrowUpRight size={15} />
        </a>

        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 md:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav className="h-[calc(100dvh-68px)] px-5 pt-4 md:hidden" aria-label="Navigation mobile">
          {navLinks.map((l) => (
            <button key={l.href} onClick={() => go(l.href)} className="flex w-full items-center justify-between border-b border-white/10 py-5 text-left font-display text-2xl font-semibold">
              {l.label}<ArrowUpRight size={20} className="text-white/40" />
            </button>
          ))}
          <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="mt-8 flex items-center justify-center gap-2 rounded-full bg-white py-4 font-semibold text-night">Commander sur WhatsApp <ArrowUpRight size={18} /></a>
        </nav>
      )}
    </header>
  );
};

export default Header;
