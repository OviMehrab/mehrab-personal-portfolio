import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowDown, Check, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { ButtonLink } from './ui/ButtonLink';

function CommerceWorkspace() {
  const copy = portfolio.hero.workspace;
  const area = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0); const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 90, damping: 25 });
  const springY = useSpring(y, { stiffness: 90, damping: 25 });
  const reduced = useReducedMotion();
  return <div className="workspace" ref={area} onPointerMove={event => {
    if (reduced || event.pointerType !== 'mouse' || !window.matchMedia('(min-width: 1024px)').matches) return;
    const bounds = area.current!.getBoundingClientRect();
    x.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 10);
    y.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 10);
  }} onPointerLeave={() => { x.set(0); y.set(0); }}>
    <div className="workspace-label"><span>{copy.label}</span><span>{copy.reference}</span></div>
    <motion.div className="workspace-composition" style={{ x: springX, y: springY }}>
      <div className="store-browser"><div className="browser-bar"><span className="browser-dots"><i/><i/><i/></span><span>{copy.journey}</span><ArrowUpRight size={13}/></div><img src={portfolio.projects[0].cover} alt={portfolio.projects[0].coverAlt} width="1600" height="1100" fetchPriority="high"/><div className="browser-footer"><ShoppingBag size={14}/><span>{copy.caption}</span></div></div>
      <div className="workspace-note note-creative"><span className="note-icon"><Check size={16}/></span><div><strong>{copy.creativeTitle}</strong><span>{copy.creativeNote}</span></div></div>
      <div className="workspace-note note-strategy"><span className="tiny-label">{copy.strategyLabel}</span><div><span>{copy.product}</span><ArrowUpRight size={15}/><span>{copy.experience}</span></div><div className="strategy-line" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/><i/></div><span className="note-caption">{copy.strategyNote}</span></div>
    </motion.div>
    <div className="workspace-bottom"><span>{copy.leftNote}</span><span className="workspace-cross">+</span><span>{copy.rightNote}</span></div>
  </div>;
}

export function Hero() {
  return <section className="hero container" aria-labelledby="hero-heading">
    <div className="hero-layout"><div className="hero-copy">
      <p className="eyebrow availability"><span aria-hidden="true"/>{portfolio.hero.eyebrow}</p>
      <h1 id="hero-heading">{portfolio.hero.headline.map((line, index) => <span className="hero-line" key={index}>{index === portfolio.hero.headline.length - 1 ? <span className="hero-final-line">{line}</span> : `${line} `}</span>)}</h1>
      <p className="hero-intro">{portfolio.hero.introduction}</p>
      <div className="button-row"><ButtonLink to="/#work">{portfolio.hero.primaryCta}</ButtonLink><ButtonLink to="/#contact" variant="outline">{portfolio.hero.secondaryCta}</ButtonLink></div>
      <p className="expertise-line">{portfolio.hero.expertise.map((item, index) => <span key={item}>{index > 0 && <b aria-hidden="true">·</b>}{item}</span>)}</p>
    </div><CommerceWorkspace/></div>
    <div className="hero-bottom"><span>{portfolio.descriptor}</span><a href="#work" aria-label="Scroll to selected work"><span>{portfolio.hero.explore}</span><ArrowDown size={16}/></a><span>Based in {portfolio.location}</span></div>
  </section>;
}
