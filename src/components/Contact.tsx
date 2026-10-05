import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, LoaderCircle, Mail } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { ButtonLink } from './ui/ButtonLink';
import { Reveal } from './ui/Reveal';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';
export function Contact() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [error, setError] = useState('');
  const form = useRef<HTMLFormElement>(null);
  const name = useRef<HTMLInputElement>(null);
  const statusPanel = useRef<HTMLDivElement>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'loading' || !form.current?.reportValidity()) return;
    const data = new FormData(form.current);
    if (!String(data.get('name') ?? '').trim() || !String(data.get('message') ?? '').trim()) {
      setError('Please enter your name and a short description of your project.'); setStatus('error'); return;
    }
    // A local Vite preview can return an HTML 200 for POST requests. Never treat that as delivery.
    if (import.meta.env.DEV || ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)) {
      setError(portfolio.contact.localMessage); setStatus('error'); return;
    }
    setStatus('loading'); setError('');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(Array.from(data.entries()).map(([key, value]) => [key, String(value)])).toString(), signal: controller.signal });
      if (!response.ok) throw new Error('Submission rejected');
      const responseText = await response.text();
      if (responseText.includes('name="rendered-path"') || responseText.includes('<!--app-html-->')) throw new Error('Form service is not active');
      setStatus('success'); form.current.reset();
      requestAnimationFrame(() => statusPanel.current?.focus());
    } catch { setError(portfolio.contact.errorMessage); setStatus('error'); }
    finally { window.clearTimeout(timeout); }
  }
  return <section id="contact" className="contact-section" aria-labelledby="contact-heading"><div className="container contact-layout">
    <Reveal className="contact-copy"><p className="eyebrow">{portfolio.contact.eyebrow}</p><h2 id="contact-heading">{portfolio.contact.heading}</h2><p>{portfolio.contact.introduction}</p><div className="button-row"><button className="button button--dark" onClick={() => { name.current?.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); name.current?.focus({ preventScroll: true }); }}>{portfolio.contact.primaryCta}<ArrowUpRight size={18} aria-hidden="true"/></button>{portfolio.email ? <ButtonLink to={`mailto:${portfolio.email}`} variant="outline">{portfolio.contact.secondaryCta}</ButtonLink> : <span className="contact-email-unset"><Mail size={17} aria-hidden="true"/>Project inquiries welcome</span>}</div><div className="contact-signoff"><span className="signoff-mark">MH</span><div><strong>{portfolio.name}</strong><span>{portfolio.title} · {portfolio.location}</span></div></div></Reveal>
    <div className="contact-form-panel">{status === 'success' ? <div className="form-success" ref={statusPanel} tabIndex={-1} role="status"><span className="success-icon"><Check size={25}/></span><h3>{portfolio.contact.successHeading}</h3><p>{portfolio.contact.successMessage}</p><button className="text-link" onClick={() => setStatus('idle')}>{portfolio.contact.anotherInquiry}<ArrowUpRight size={18}/></button></div> : <form ref={form} name="project-inquiry" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" suppressHydrationWarning onSubmit={submit} aria-busy={status === 'loading'}>
      <input type="hidden" name="form-name" value="project-inquiry"/>
      <p hidden><label>Leave this empty<input name="bot-field" tabIndex={-1} autoComplete="off"/></label></p>
      <div className="form-heading"><h3>{portfolio.contact.formHeading}</h3><span>01 / LET'S TALK</span></div>
      <fieldset disabled={status === 'loading'}><legend className="sr-only">Project details</legend>
        <div className="form-row"><label htmlFor="contact-name">Name <span>*</span><input ref={name} id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Your name"/></label><label htmlFor="contact-email">Email <span>*</span><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@yourbrand.com"/></label></div>
        <label htmlFor="contact-business">Business / Brand<input id="contact-business" name="business" autoComplete="organization" maxLength={150} placeholder="Your business or brand"/></label>
        <label htmlFor="contact-type">Project Type <span>*</span><select id="contact-type" name="project-type" defaultValue="" required><option value="" disabled>Select a project type</option>{portfolio.contact.projectTypes.map(type => <option key={type}>{type}</option>)}</select></label>
        <label htmlFor="contact-message">Message <span>*</span><textarea id="contact-message" name="message" required minLength={10} maxLength={5000} rows={4} placeholder="A little about your project, where you are now, and what you'd like to improve." aria-describedby={status === 'error' ? 'form-error' : undefined}/></label>
      </fieldset>
      {status === 'error' && <p className="form-error" id="form-error" role="alert">{error}{portfolio.email && <> Or <a href={`mailto:${portfolio.email}`}>email me directly</a>.</>}</p>}
      <div className="form-bottom"><span>* Required fields</span><button className="button button--dark" type="submit" disabled={status === 'loading'}>{status === 'loading' ? <>Sending<LoaderCircle size={18} className="loading-spinner" aria-hidden="true"/></> : <>{portfolio.contact.submitLabel}<ArrowUpRight size={18} aria-hidden="true"/></>}</button></div>
    </form>}</div>
  </div></section>;
}
