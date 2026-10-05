import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

export function ButtonLink({ children, to, variant = 'dark', className = '' }: { children: ReactNode; to: string; variant?: 'dark' | 'outline' | 'light'; className?: string }) {
  const classes = `button button--${variant} ${className}`;
  const content = <>{children}<ArrowUpRight size={18} aria-hidden="true" /></>;
  return to.startsWith('mailto:') ? <a className={classes} href={to}>{content}</a> : <Link className={classes} to={to}>{content}</Link>;
}
