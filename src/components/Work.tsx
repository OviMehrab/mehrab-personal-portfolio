import { portfolio } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';
import { Reveal } from './ui/Reveal';

export function Work() {
  return <section id="work" className="section container work-section" aria-labelledby="work-heading">
    <Reveal className="section-heading split-heading"><div><p className="eyebrow"><span className="section-index">01 /</span>{portfolio.work.eyebrow}</p><h2 id="work-heading">{portfolio.work.heading}</h2></div><p className="section-description">{portfolio.work.introduction}</p></Reveal>
    <Reveal><ProjectCard project={portfolio.projects[0]} index={0} featured/></Reveal>
    <div className="secondary-projects">{portfolio.projects.slice(1).map((project, index) => <Reveal key={project.slug} delay={index * 0.06}><ProjectCard project={project} index={index + 1}/></Reveal>)}</div>
    <p className="image-notice">{portfolio.work.imageNotice}</p>
  </section>;
}
