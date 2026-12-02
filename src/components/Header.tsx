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
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: 'smooth' });
};

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = (href: string) => { setOpen(false); scrollToId(href); };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${scrolled || open ? 'bg-paper border-b-2 border-ink' : 'bg-transparent'}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#" aria-label="Crealify — accueil" className="font-display text-2xl font-extrabold tracking-tight">
          crealify<span className="text-violet">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
          {navLinks.map((l) => (
            <button key={l.href} onClick={() => go(l.href)} className="text-sm font-semibold text-ink/70 underline-offset-8 hover:text-ink hover:underline decoration-2 decoration-violet">
              {l.label}
            </button>
          ))}
        </nav>

        <a
          href={waLink('Bonjour Crealify, je souhaite lancer mon premier projet vidéo UGC.')}
          target="_blank" rel="noopener noreferrer"
          className="press hidden items-center gap-1.5 border-2 border-ink bg-lemon px-4 py-2 text-sm font-bold shadow-hard-sm md:inline-flex"
        >
          Commander <ArrowUpRight size={16} />
        </a>

        <button className="flex h-11 w-11 items-center justify-center border-2 border-ink bg-paper md:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav className="h-[calc(100dvh-4rem)] bg-paper px-5 pt-6 md:hidden" aria-label="Navigation mobile">
          {navLinks.map((l, i) => (
            <button key={l.href} onClick={() => go(l.href)} className="flex w-full items-baseline gap-3 border-b-2 border-ink/15 py-4 text-left font-display text-3xl font-bold">
              <span className="text-xs font-semibold text-violet">0{i + 1}</span>{l.label}
            </button>
          ))}
          <a href={waLink('Bonjour Crealify, je souhaite lancer mon premier projet vidéo UGC.')} target="_blank" rel="noopener noreferrer" className="press mt-8 flex items-center justify-center gap-2 border-2 border-ink bg-lemon py-4 font-bold shadow-hard">
            Commander sur WhatsApp <ArrowUpRight size={18} />
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
