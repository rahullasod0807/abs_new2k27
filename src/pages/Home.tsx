import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { PROJECTS, getProject } from '../data/projects';
import { img, TOUR_VIDEO } from '../utils/cloudinary';
import ProjectCard from '../components/ProjectCard';
import { ArchImage, CtaBand, EASE, Lines, Reveal, StatusChip, usePageTitle } from '../components/ui';

function HeroLine({ text, delay }: { text: string; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="line">
      <motion.span initial={reduce ? false : { y: '105%' }} animate={{ y: '0%' }} transition={{ duration: 1.1, ease: EASE, delay }}>
        {text}
      </motion.span>
    </span>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // The video sits in an arch window, then opens to full screen as you scroll.
  const clipPath = useTransform(scrollYProgress, (v) => {
    const mobile = window.innerWidth <= 760;
    const g = mobile ? { side: 12, top: 38, bottom: 6 } : { side: 35, top: 15, bottom: 5 };
    const t = Math.min(1, v / 0.7);
    const k = 1 - (1 - Math.pow(1 - t, 2));
    const r = (50 - g.side) * k;
    return `inset(${g.top * k}% ${g.side * k}% ${g.bottom * k}% ${g.side * k}% round ${r}vw ${r}vw 0px 0px)`;
  });
  const color = useTransform(scrollYProgress, [0.2, 0.5], ['#12262B', '#FBFAF7']);
  const shade = useTransform(scrollYProgress, [0.3, 0.7], [0, 1]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const cover = getProject('tatvam-villa')?.cover ?? '';

  return (
    <section ref={ref} className={`hero${reduce ? ' is-static' : ''}`} aria-label="Introduction">
      <div className="hero-sticky">
        <motion.div className="hero-media" style={reduce ? undefined : { clipPath }}>
          <video src={TOUR_VIDEO} poster={img(cover, 1600)} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
          <motion.div className="hero-shade" style={{ opacity: reduce ? 1 : shade }} />
        </motion.div>

        <motion.div className="hero-text" style={reduce ? { color: '#FBFAF7' } : { color, y: textY }}>
          <h1 className="hero-title">
            <span className="l1">
              <HeroLine text="Udaipur’s" delay={0.3} />
              <HeroLine text="first gated" delay={0.38} />
            </span>
            <span className="l2">
              <HeroLine text="villa" delay={0.46} />
              <HeroLine text="communities." delay={0.54} />
            </span>
          </h1>
          <div className="hero-foot">
            <span>Building in Udaipur, Rajasthan since 2011</span>
            <span>Scroll to explore</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="sec wrap">
      <Lines as="h2" className="intro-statement" text={'Since 2011 we have built\ncommunities, not just houses.'} />
      <div className="intro-grid">
        <Reveal>
          <p className="lede">
            Shubhankar Group is a trusted Udaipur developer of gated villa communities and residential plots. Four of our
            projects stand in the same location, so families live among neighbours in a peaceful, connected community.
          </p>
          <div className="actions">
            <Link className="btn btn-line" to="/about">Our story</Link>
          </div>
        </Reveal>
        <dl className="facts">
          <div><dt>Building since</dt><dd>2011</dd></div>
          <div><dt>Families who trust us</dt><dd>350+</dd></div>
          <div><dt>Projects in Udaipur</dt><dd>{PROJECTS.length}</dd></div>
          <div><dt>Projects in one location</dt><dd>4</dd></div>
        </dl>
      </div>
    </section>
  );
}

function ProjectRail() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);

  return (
    <section ref={ref} className="rail" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="rail-sticky">
        <div className="wrap head">
          <Lines as="h2" text={'Seven projects,\none city.'} />
          <Link className="btn btn-line" to="/projects">All projects</Link>
        </div>
        <motion.div ref={track} className="rail-track" style={{ x }}>
          {PROJECTS.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Spotlight() {
  const p = getProject('dhyanam-villas');
  if (!p) return null;
  return (
    <section className="sec dark">
      <div className="wrap split">
        <ArchImage src={img(p.cover, 1200)} alt={`${p.name}, Udaipur`} className="split-media" />
        <div>
          <StatusChip status={p.status} />
          <Lines as="h2" className="mt-s" text={'Dhyanam Villas.\nOur latest community.'} />
          <Reveal delay={0.15}>
            <p className="lede mt-s">{p.description[0]}</p>
          </Reveal>
          <ul className="amenities">
            {p.highlights.slice(1).map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <div className="actions">
            <Link className="btn" to={`/projects/${p.slug}`}>Explore Dhyanam</Link>
            <Link className="btn btn-line" to={`/contact?project=${p.slug}`}>Enquire now</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const VALUES = [
  { title: 'Quality at heart', text: 'Premium materials, careful planning and precise construction in every project we deliver.' },
  { title: 'Trust and transparency', text: 'Complete openness in every contract and conversation. The trust of 350+ families is what we protect most.' },
  { title: 'Peace of mind', text: 'From the first site visit to handover and beyond, our gated communities are built for security and comfort.' },
];

function Values() {
  return (
    <section className="sec wrap">
      <Lines as="h2" text={'What every\nproject stands on.'} />
      <div className="values">
        {VALUES.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.1}>
            <svg viewBox="0 0 40 48" aria-hidden="true"><path d="M4 47V20a16 16 0 0 1 32 0v27" /></svg>
            <h3>{v.title}</h3>
            <p className="muted mt-xs">{v.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const MOSAIC = [
  { id: '7_lynsy3', alt: 'Tatvam Villa' },
  { id: '1_qbmscg', alt: 'Sparsh Villa' },
  { id: '18_buxj03', alt: 'Sharanya Villa' },
  { id: '12_bkfyju', alt: 'Dhyanam Villas' },
  { id: '13_pnceyo', alt: 'Azores' },
];

function Mosaic() {
  return (
    <section className="sec wrap" style={{ paddingTop: 0 }}>
      <div className="head">
        <Lines as="h2" text={'Life inside\nour communities.'} />
        <Link className="btn btn-line" to="/gallery">Open the gallery</Link>
      </div>
      <div className="mosaic">
        {MOSAIC.map((m) => (
          <Link key={m.id} to="/gallery" data-cursor="Gallery">
            <img src={img(m.id, 1100)} alt={m.alt} loading="lazy" />
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  usePageTitle('Gated villa communities in Udaipur');
  return (
    <>
      <Hero />
      <Intro />
      <ProjectRail />
      <Spotlight />
      <Values />
      <Mosaic />
      <CtaBand />
    </>
  );
}