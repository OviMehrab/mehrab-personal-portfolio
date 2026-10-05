import { ArrowRight } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { Reveal } from './ui/Reveal';

export function Process() {
  return <section className="section container process-section" aria-labelledby="process-heading"><Reveal className="section-heading"><p className="eyebrow"><span className="section-index">04 /</span>{portfolio.processSection.eyebrow}</p><h2 id="process-heading">{portfolio.processSection.heading}</h2></Reveal><ol className="process-list">{portfolio.process.map((stage, index) => <li key={stage.title}><Reveal delay={index * 0.04}><div className="process-top"><span>0{index + 1}</span>{index < portfolio.process.length - 1 && <ArrowRight size={17} aria-hidden="true"/>}</div><h3>{stage.title}</h3><p>{stage.description}</p></Reveal></li>)}</ol></section>;
}
