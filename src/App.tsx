import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { CaseStudy } from './pages/CaseStudy';
import { NotFound } from './pages/NotFound';
import { portfolio } from './data/portfolio';

function RouteEffects() {
  const location = useLocation();
  useEffect(() => {
    const pathname = location.pathname.replace(/\/$/, '') || '/';
    const project = portfolio.projects.find(item => pathname === `/work/${item.slug}`);
    const unknown = pathname !== '/' && !project;
    const title = project ? `${project.brand} — ${portfolio.name}` : unknown ? `Page not found — ${portfolio.name}` : portfolio.seo.title;
    const description = project?.description ?? portfolio.seo.description;
    document.title = title;
    for (const [attribute, key, content] of [['name', 'description', description], ['property', 'og:title', title], ['property', 'og:description', description], ['name', 'twitter:title', title], ['name', 'twitter:description', description]]) {
      let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!tag) { tag = document.createElement('meta'); tag.setAttribute(attribute, key); document.head.append(tag); }
      tag.content = content;
    }
    const origin = portfolio.siteUrl || document.querySelector<HTMLMetaElement>('meta[name="site-origin"]')?.content;
    if (origin) { let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]'); if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.append(link); } link.href = `${origin}${pathname}`; document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.setAttribute('content', link.href); }
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.append(robots); }
    robots.content = unknown ? 'noindex, follow' : 'index, follow';
    if (location.hash) { requestAnimationFrame(() => { const target = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (target) { target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); } }); }
    else { window.scrollTo({ top: 0, behavior: 'instant' }); }
  }, [location]);
  return null;
}

export default function App() { return <MotionConfig reducedMotion="user"><RouteEffects/><a className="skip-link" href="#main">Skip to content</a><div id="top"/><Header/><main id="main"><Routes><Route path="/" element={<Home/>}/><Route path="/work/:slug" element={<CaseStudy/>}/><Route path="*" element={<NotFound/>}/></Routes></main><Footer/></MotionConfig>; }
