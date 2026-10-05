import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { portfolio } from '../data/portfolio';
import { Monogram } from './ui/Monogram';
import { ButtonLink } from './ui/ButtonLink';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const reduced = useReducedMotion();
  useEffect(() => { const update = () => setScrolled(window.scrollY > 16); update(); window.addEventListener('scroll', update, { passive: true }); return () => window.removeEventListener('scroll', update); }, []);
  useEffect(() => { setOpen(false); }, [location]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menu.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
      if (event.key === 'Tab') {
        const items = [toggle.current, ...Array.from(menu.current?.querySelectorAll<HTMLAnchorElement>('a') ?? [])].filter(Boolean) as HTMLElement[];
        const index = items.indexOf(document.activeElement as HTMLElement);
        if (event.shiftKey && index <= 0) { event.preventDefault(); items.at(-1)?.focus(); }
        else if (!event.shiftKey && index === items.length - 1) { event.preventDefault(); items[0]?.focus(); }
      }
    };
    const media = window.matchMedia('(min-width: 900px)');
    const resize = () => { if (media.matches) setOpen(false); };
    media.addEventListener('change', resize);
    document.addEventListener('keydown', keydown);
    return () => { document.body.style.overflow = previous; document.removeEventListener('keydown', keydown); media.removeEventListener('change', resize); };
  }, [open]);
  const close = () => { setOpen(false); toggle.current?.focus(); };
  return <header className={`header ${scrolled || open ? 'header--scrolled' : ''}`}>
    <div className="container header-inner">
      <Link to="/" className="identity" aria-label={`${portfolio.name}, home`}><Monogram className="brand-mark"/><span><strong>{portfolio.name}</strong><small>{portfolio.title}</small></span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{portfolio.navigation.map(item => <Link key={item.label} to={item.href}>{item.label}</Link>)}</nav>
      <ButtonLink to="/#contact" className="header-cta">{portfolio.contact.primaryCta}</ButtonLink>
      <button ref={toggle} className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(value => !value)}>{open ? <X size={25}/> : <Menu size={25}/>}</button>
    </div>
    <AnimatePresence>{open && <motion.div ref={menu} id="mobile-navigation" className="mobile-menu" initial={{ opacity: 0, y: reduced ? 0 : -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -8 }} transition={{ duration: 0.18 }}>
      <nav aria-label="Mobile navigation">{portfolio.navigation.map((item, index) => <Link key={item.label} to={item.href} onClick={close}><span className="eyebrow">0{index + 1}</span>{item.label}<ArrowUpRight size={25} aria-hidden="true"/></Link>)}</nav>
      <p>{portfolio.hero.note}</p><ButtonLink to="/#contact">{portfolio.contact.primaryCta}</ButtonLink>
    </motion.div>}</AnimatePresence>
  </header>;
}
