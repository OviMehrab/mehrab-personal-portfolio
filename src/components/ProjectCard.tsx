import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolio, type Project } from '../data/portfolio';

export function ProjectCard({ project, index, featured = false }: { project: Project; index: number; featured?: boolean }) {
  return <article className={`project-card ${featured ? 'project-card--featured' : ''}`}>
    <Link className="project-image" to={`/work/${project.slug}`} aria-label={`View ${project.brand} case study`} style={{ backgroundColor: project.color }}>
      <img src={project.cover} alt={project.coverAlt} width="1600" height="1100" loading="lazy" decoding="async"/>
      <span className="project-image-arrow"><ArrowUpRight size={24} aria-hidden="true"/></span>
    </Link>
    <div className="project-copy"><div className="project-topline"><span className="eyebrow">0{index + 1} / {featured ? 'Featured project' : 'Selected project'}</span><span className="project-dot" aria-hidden="true"/></div>
      <h3><Link to={`/work/${project.slug}`}>{project.title}</Link></h3>
      <p className="project-category">{project.category}</p>
      <p className="project-description">{project.description}</p>
      <Link className="text-link" to={`/work/${project.slug}`}>{portfolio.work.cta}<ArrowUpRight size={18} aria-hidden="true"/></Link>
    </div>
  </article>;
}
