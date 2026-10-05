export function Monogram({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect width="64" height="64" rx="14" fill="currentColor"/><path d="M13 44V20l11 13 11-13v24M35 32h16M51 20v24" stroke="var(--background)" strokeWidth="3.5" strokeLinejoin="round"/><path d="M49 12h7v7" stroke="var(--accent)" strokeWidth="2.5"/></svg>;
}
