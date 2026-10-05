import { portfolio } from '../data/portfolio';
import { ContentIcon } from './ui/Icons';
import { Reveal } from './ui/Reveal';

export function Value() {
  return <section className="section value-section" aria-labelledby="value-heading"><div className="container value-layout"><Reveal className="value-intro"><p className="eyebrow"><span className="section-index">05 /</span>{portfolio.valueSection.eyebrow}</p><h2 id="value-heading">{portfolio.valueSection.heading}</h2><div className="value-motif" aria-hidden="true"><span>Brand</span><span>Store</span><span>Growth</span><i>↗</i></div></Reveal><div className="value-grid">{portfolio.values.map((value, index) => <Reveal className="value-item" key={value.title} delay={index * 0.04}><ContentIcon name={value.icon} size={28}/><h3>{value.title}</h3><p>{value.description}</p></Reveal>)}</div></div></section>;
}
