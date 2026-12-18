import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { waLink } from '../data/site';
import { STATUS_LABEL } from '../data/projects';
import type { Status } from '../data/projects';

export const EASE: [number, number, number, number] = [0.2, 0.7, 0.1, 1];

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} | Shubhankar Group`;
  }, [title]);
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Heading whose lines slide up from behind a mask. Use "\n" for line breaks. */
export function Lines({ text, as = 'h2', className, delay = 0 }: { text: string; as?: 'h1' | 'h2' | 'h3' | 'p'; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  const Tag = as;
  return (
    <Tag className={className}>
      {text.split('\n').map((line, i) => (
        <span className="line" key={i}>
          <motion.span
            initial={reduce ? false : { y: '105%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE, delay: delay + i * 0.08 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Photo inside an arch window, revealed upward on scroll. */
export function ArchImage({ src, alt, className = '', ratio = '3 / 4', eager = false }: { src: string; alt: string; className?: string; ratio?: string; eager?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`arch ${className}`}
      style={{ aspectRatio: ratio }}
      initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 1.3, ease: [0.7, 0, 0.2, 1] }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        initial={reduce ? false : { scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: EASE }}
      />
    </motion.div>
  );
}

export function StatusChip({ status }: { status: Status }) {
  return <span className={`chip chip-${status}`}>{STATUS_LABEL[status]}</span>;
}

export function PageHeader({ title, intro, image, children }: { title: string; intro?: string; image?: string; children?: ReactNode }) {
  return (
    <header className="page-head wrap">
      <div className={image ? 'page-head-grid' : undefined}>
        <div>
          <Lines as="h1" text={title} />
          {intro && (
            <Reveal delay={0.2}>
              <p className="lede mt-m">{intro}</p>
            </Reveal>
          )}
          {children}
        </div>
        {image && <ArchImage src={image} alt="" className="page-head-media" eager />}
      </div>
    </header>
  );
}

export function CtaBand({
  title = 'See the homes\nin person.',
  text = 'Walk the communities, see the villas and plots, and ask us anything. We’ll plan the visit around your time.',
}: { title?: string; text?: string }) {
  return (
    <section className="cta dark">
      <div className="cta-arch" aria-hidden="true" />
      <div className="wrap">
        <div>
          <Lines as="h2" text={title} />
          <Reveal delay={0.15}>
            <p className="lede mt-s">{text}</p>
          </Reveal>
        </div>
        <div className="actions">
          <Link className="btn" to="/contact?visit=1">Book a site visit</Link>
          <a className="btn btn-line" href={waLink()} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}

export const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
export const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
  </svg>
);
export const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);