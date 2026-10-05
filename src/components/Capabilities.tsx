import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { ContentIcon } from './ui/Icons';
import { Reveal } from './ui/Reveal';

export function Capabilities() {
  const [active, setActive] = useState<number | null>(0);
  return <section id="capabilities" className="section capabilities-section" aria-labelledby="capabilities-heading"><div className="container">
    <Reveal className="section-heading split-heading"><div><p className="eyebrow"><span className="section-index">02 /</span>{portfolio.capabilitiesSection.eyebrow}</p><h2 id="capabilities-heading">{portfolio.capabilitiesSection.heading}</h2></div><p className="section-description">{portfolio.capabilitiesSection.introduction}</p></Reveal>
    <div className="capability-list">{portfolio.capabilities.map((capability, index) => <div key={capability.title} className={`capability ${active === index ? 'is-open' : ''}`}>
      <h3><button aria-expanded={active === index} aria-controls={`capability-panel-${index}`} id={`capability-toggle-${index}`} onClick={() => setActive(active === index ? null : index)}><span className="capability-number">0{index + 1}</span><span className="capability-icon"><ContentIcon name={capability.icon}/></span><span className="capability-title">{capability.title}</span><span className="capability-toggle">{active === index ? <Minus size={22}/> : <Plus size={22}/>}</span></button></h3>
      <div id={`capability-panel-${index}`} className="capability-panel" role="region" aria-labelledby={`capability-toggle-${index}`} hidden={active !== index}><p>{capability.description}</p><ul>{capability.items.map(item => <li key={item}>{item}</li>)}</ul></div>
    </div>)}</div>
  </div></section>;
}
