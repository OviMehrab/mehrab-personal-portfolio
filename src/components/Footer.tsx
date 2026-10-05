import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { Monogram } from './ui/Monogram';

export function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-main"><div><Link to="/" className="identity"><Monogram className="brand-mark"/><span><strong>{portfolio.name}</strong><small>{portfolio.title}</small></span></Link><p>{portfolio.footer.text}</p></div><nav aria-label="Footer navigation">{portfolio.navigation.map(item => <Link key={item.label} to={item.href}>{item.label}</Link>)}</nav><div className="footer-socials">{portfolio.socialLinks.map(social => social.url ? <a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer">{social.label}<ArrowUpRight size={15} aria-hidden="true"/><span className="sr-only"> (opens in a new tab)</span></a> : <span key={social.label} className="social-placeholder" aria-label={`${social.label} link coming soon`}>{social.label}<ArrowUpRight size={15} aria-hidden="true"/></span>)}</div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {portfolio.name}. All rights reserved.</span><a href="#top">Back to top<ArrowUpRight size={15} aria-hidden="true"/></a></div></div></footer>;
}
