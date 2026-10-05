import { MapPin, Globe2, ArrowUpRight } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { Reveal } from './ui/Reveal';

export function About() {
  return <section id="about" className="about-section" aria-labelledby="about-heading"><div className="container about-layout">
    <Reveal className="about-identity"><p className="eyebrow"><span className="section-index">03 /</span>{portfolio.about.eyebrow}</p>
      {portfolio.profileImage ? <img className="profile-image" src={portfolio.profileImage} alt={portfolio.profileImageAlt} width="620" height="700" loading="lazy"/> : <div className="personal-art" aria-label="Mehrab Hossain monogram"><span className="art-corner">MH / DHAKA</span><svg viewBox="0 0 400 340" aria-hidden="true"><path d="M48 250V90l82 96 82-96v160M212 170h136M348 90v160" fill="none" stroke="currentColor" strokeWidth="9" strokeLinejoin="round"/><path d="M318 52h42v42" fill="none" stroke="#FC6214" strokeWidth="6"/></svg><span className="art-bottom">DESIGN + COMMERCE + GROWTH<ArrowUpRight size={19}/></span></div>}
      <div className="about-location"><p><MapPin size={16} aria-hidden="true"/>Based in {portfolio.location}</p><p><Globe2 size={16} aria-hidden="true"/>{portfolio.about.remote}</p></div>
    </Reveal>
    <Reveal className="about-copy"><h2 id="about-heading">{portfolio.about.heading}</h2><div className="about-paragraphs">{portfolio.about.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div><div className="about-tags">{portfolio.about.tags.map(tag => <span key={tag}>{tag}</span>)}</div></Reveal>
  </div></section>;
}
