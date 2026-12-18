import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { BookOpen, Download, MessageCircle } from 'lucide-react';
import { PROJECTS, STATUS_LABEL, getProject } from '../data/projects';
import { waLink } from '../data/site';
import { img } from '../utils/cloudinary';
import Lightbox from '../components/Lightbox';
import FlipbookViewer from '../components/FlipbookViewer';
import { CtaBand, EASE, Lines, Reveal, StatusChip, usePageTitle } from '../components/ui';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug = '' } = useParams();
  const project = getProject(slug);
  const [photo, setPhoto] = useState<number | null>(null);
  const [flip, setFlip] = useState(false);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 180]);
  usePageTitle(project ? project.name : 'Project not found');

  if (!project) return <NotFound />;
  const p = project;
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];

  return (
    <>
      <section className="pd-hero">
        <motion.img src={img(p.cover, 2200)} alt={`${p.name}, ${p.location}`} style={{ y }} />
        <div className="pd-hero-text wrap">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <StatusChip status={p.status} />
          </motion.div>
          <h1>
            <span className="line">
              <motion.span initial={{ y: '105%' }} animate={{ y: '0%' }} transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}>
                {p.name}
              </motion.span>
            </span>
          </h1>
          <p className="lede">{p.tagline}</p>
        </div>
      </section>

      <div className="wrap">
        <dl className="pd-facts">
          <div><dt>Status</dt><dd>{STATUS_LABEL[p.status]}</dd></div>
          <div><dt>Type</dt><dd>{p.type}</dd></div>
          <div><dt>Location</dt><dd>{p.location}</dd></div>
          <div><dt>Photos</dt><dd>{p.gallery.length}</dd></div>
        </dl>
      </div>

      <section className="sec wrap">
        <div className="pd-body">
          <div>
            <Lines as="h2" text={'About the\nproject.'} />
            <Reveal delay={0.1}>
              <div className="pd-text">
                {p.description.map((d) => (
                  <p key={d} className="lede">{d}</p>
                ))}
              </div>
            </Reveal>
            <div className="actions">
              <Link className="btn" to={`/contact?project=${p.slug}`}>Enquire about {p.name}</Link>
              <a className="btn btn-line" href={waLink(`Hello, I am interested in ${p.name}. Please share details.`)} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} /> WhatsApp
              </a>
            </div>
          </div>
          <aside className="pd-aside">
            <h3>Highlights</h3>
            <ul className="checklist mt-xs">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            {(p.flipbook || p.brochure) && (
              <div className="actions">
                {p.flipbook && (
                  <button className="btn btn-sm" onClick={() => setFlip(true)}>
                    <BookOpen size={16} /> View brochure
                  </button>
                )}
                {p.brochure && (
                  <a className="btn btn-line btn-sm" href={p.brochure} download={`${p.name} brochure.pdf`}>
                    <Download size={16} /> Download PDF
                  </a>
                )}
              </div>
            )}
          </aside>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 'clamp(80px, 11vw, 160px)' }}>
        <div className="head">
          <Lines as="h2" text="Gallery" />
          <p className="muted head-note">Select any photo to view it full screen. Swipe or use the arrow keys to browse.</p>
        </div>
        <div className="masonry">
          {p.gallery.map((id, i) => (
            <button key={id} onClick={() => setPhoto(i)} data-cursor="Open" aria-label={`Open photo ${i + 1} of ${p.name}`}>
              <img src={img(id, 900)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </section>

      <Link to={`/projects/${next.slug}`} className="next-proj" data-cursor="Next">
        <img src={img(next.cover, 2000)} alt="" loading="lazy" />
        <div className="wrap">
          <p>Next project</p>
          <h2>{next.name}</h2>
        </div>
      </Link>

      <CtaBand />

      <AnimatePresence>
        {photo !== null && <Lightbox key="lb" ids={p.gallery} start={photo} title={p.name} onClose={() => setPhoto(null)} />}
      </AnimatePresence>
      <AnimatePresence>
        {flip && p.flipbook && <FlipbookViewer key="flip" url={p.flipbook} title={p.name} onClose={() => setFlip(false)} />}
      </AnimatePresence>
    </>
  );
}