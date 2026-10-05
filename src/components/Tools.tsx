import { portfolio } from '../data/portfolio';

export function Tools() {
  return <section className="container tools-section" aria-labelledby="tools-heading"><div className="tools-heading"><h2 id="tools-heading">{portfolio.toolsSection.heading}</h2><p>{portfolio.toolsSection.note}</p></div><ul className="tools-list">{portfolio.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></section>;
}
