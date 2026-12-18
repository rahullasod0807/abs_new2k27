import { useState } from 'react';
import type { FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE, waLink } from '../data/site';
import { PROJECTS, getProject } from '../data/projects';
import { FacebookIcon, InstagramIcon, LinkedinIcon, PageHeader, Reveal, usePageTitle } from '../components/ui';

type FormStatus = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  usePageTitle('Contact us');
  const [params] = useSearchParams();
  const [status, setStatus] = useState<FormStatus>('idle');
  const preProject = getProject(params.get('project') ?? '');
  const defaultInterest = preProject ? preProject.name : params.get('visit') ? 'Book a site visit' : 'General enquiry';

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(SITE.formspree, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (res.ok) {
        setStatus('sent');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <PageHeader title={'Let’s find your\nhome in Udaipur.'} intro="Call, message or fill in the form. Our team will get back to you to answer questions or plan a site visit." />

      <section className="wrap contact-grid">
        <Reveal className="cinfo">
          <a href={SITE.phoneHref}><Phone size={20} /><span><small>Call us</small>{SITE.phone}</span></a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} /><span><small>WhatsApp</small>Chat with our team</span></a>
          <a href={`mailto:${SITE.email}`}><Mail size={20} /><span><small>Email</small>{SITE.email}</span></a>
          <a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer"><MapPin size={20} /><span><small>Office</small>{SITE.address}</span></a>
          <div className="socials socials-dark">
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          {status === 'sent' ? (
            <div className="form form-done" role="status">
              <h2>Message sent.</h2>
              <p className="lede mt-s">Thank you. Our team will contact you shortly. For a faster reply, message us on WhatsApp.</p>
              <div className="actions">
                <a className="btn" href={waLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> WhatsApp us</a>
                <button className="btn btn-line" onClick={() => setStatus('idle')}>Send another message</button>
              </div>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit}>
              <input type="hidden" name="_subject" value="New website enquiry" />
              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">Full name</label>
                  <input id="name" name="name" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone number</label>
                  <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required />
                </div>
              </div>
              <div className="field">
                <label htmlFor="email">Email (optional)</label>
                <input id="email" name="email" type="email" autoComplete="email" />
              </div>
              <div className="field">
                <label htmlFor="interest">I’m interested in</label>
                <select id="interest" name="interest" defaultValue={defaultInterest}>
                  <option>General enquiry</option>
                  <option>Book a site visit</option>
                  {PROJECTS.map((p) => (
                    <option key={p.slug}>{p.name}</option>
                  ))}
                  <option>Investment advice</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={4} placeholder="Tell us what you’re looking for, and a good time to call." />
              </div>
              <button type="submit" className="btn" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              {status === 'error' && (
                <p className="form-msg err" role="alert">
                  Your message didn’t send. Check your connection and try again, or call us on {SITE.phone}.
                </p>
              )}
            </form>
          )}
        </Reveal>
      </section>

      <section className="wrap" style={{ padding: 'clamp(64px, 9vw, 120px) var(--gutter)' }}>
        <iframe className="map" src={SITE.mapEmbed} title="Shubhankar Group office location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </>
  );
}