import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { NotFound } from './NotFound';
import { Reveal } from '../components/ui/Reveal';
import { ButtonLink } from '../components/ui/ButtonLink';

export function CaseStudy() {
  const { slug } = useParams();
  const index = portfolio.projects.findIndex(project => project.slug === slug);
  if (index < 0) return <NotFound/>;
  const project = portfolio.projects[index];
  const next = portfolio.projects[(index + 1) % portfolio.projects.length];
  return <article className="case-study"><header className="container case-header"><Link to="/#work" className="text-link"><ArrowLeft size={16}/>{portfolio.caseStudy.back}</Link><p className="eyebrow">SELECTED WORK / 0{index + 1}</p><h1>{project.title}</h1><div className="case-header-bottom"><span>{project.category}</span><ButtonLink to="/#contact" variant="outline">{portfolio.caseStudy.projectCta}</ButtonLink></div></header>
    <div className="container"><img className="case-cover" src={project.cover} alt={project.coverAlt} width="1600" height="1100" fetchPriority="high"/><p className="image-notice">{portfolio.caseStudy.visualNotice}</p></div>
    <section className="container case-overview" aria-labelledby="case-overview"><div><p className="eyebrow">01 / THE PROJECT</p><h2 id="case-overview">{portfolio.caseStudy.overview}</h2></div><div><p className="case-lead">{project.description}</p><div className="case-scope"><h3>{portfolio.caseStudy.responsibilities}</h3><ul>{project.responsibilities.map(item => <li key={item}>{item}</li>)}</ul></div></div></section>
    <section className="container case-thinking"><Reveal><p className="eyebrow">02 / CONTEXT</p><h2>{portfolio.caseStudy.challenge}</h2><p>{project.challenge}</p></Reveal><Reveal><p className="eyebrow">03 / DIRECTION</p><h2>{portfolio.caseStudy.approach}</h2><p>{project.approach}</p></Reveal></section>
    <section className="container case-gallery" aria-labelledby="gallery-heading"><div className="section-heading"><p className="eyebrow">04 / VISUAL DIRECTION</p><h2 id="gallery-heading">{portfolio.caseStudy.gallery}</h2></div><div className="gallery-grid">{project.gallery.map(item => <Reveal key={item.src}><figure><img src={item.src} alt={item.alt} width="1600" height="1100" loading="lazy"/><figcaption>{item.caption}{portfolio.caseStudy.galleryLabel && <span>{portfolio.caseStudy.galleryLabel}</span>}</figcaption></figure></Reveal>)}</div></section>
    <section className="case-outcome"><div className="container"><p className="eyebrow">05 / THE RESULT</p><h2>{portfolio.caseStudy.outcome}</h2><p>{project.outcome}</p><ButtonLink to="/#contact">{portfolio.caseStudy.outcomeCta}</ButtonLink></div></section>
    <section className="container next-project"><Link to={`/work/${next.slug}`}><div><p className="eyebrow">{portfolio.caseStudy.next}</p><h2>{next.brand}</h2><span>{next.category}</span></div><span className="next-arrow"><ArrowUpRight size={48} strokeWidth={1.2} aria-hidden="true"/></span></Link></section>
  </article>;
}
