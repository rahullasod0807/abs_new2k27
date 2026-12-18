import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import iconBlack from '../assets/logo/icon-black.png';
import iconWhite from '../assets/logo/icon-white.png';
import { OFFICE, SITE } from '../data/site';
import { PROJECTS } from '../data/projects';
import { img } from '../utils/cloudinary';

const cover = (slug: string) => img(PROJECTS.find((p) => p.slug === slug)?.cover ?? '', 700);

const PRIMARY = [
  { to: '/projects', label: 'Projects' },
  { to: '/projects?show=new', label: 'New launches' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
];

const ALL = [
  { to: '/', label: 'Home', image: cover('tatvam-villa') },
  { to: '/projects', label: 'Projects', image: cover('sparsh-villa') },
  { to: '/projects?show=new', label: 'New launches', image: cover('dhyanam-villas') },
  { to: '/about', label: 'About us', image: OFFICE },
  { to: '/services', label: 'Services', image: cover('shubhankar-one') },
  { to: '/gallery', label: 'Gallery', image: cover('azores') },
  { to: '/reviews', label: 'Reviews', image: cover('sharanya-villa') },
  { to: '/faq', label: 'FAQ', image: cover('abs-courtyard') },
  { to: '/contact', label: 'Contact', image: cover('tatvam-villa') },
];

export default function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [preview, setPreview] = useState(ALL[0].image);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      setHidden(y > last && y > 240);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      html.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (to: string) => {
    const [path, query] = to.split('?');
    if (query) return location.pathname === path && location.search === `?${query}`;
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path) && !location.search.includes('show=new');
  };

  return (
    <>
      <header className={`nav${solid ? ' is-solid' : ''}${hidden && !open ? ' is-hidden' : ''}`}>
        <Link to="/" className="nav-logo" aria-label="Shubhankar Group home">
          <img src={iconBlack} alt="Shubhankar Group" />
        </Link>
        <nav className="nav-links" aria-label="Main">
          {PRIMARY.map((l) => (
            <Link key={l.to} to={l.to} aria-current={isActive(l.to) ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="nav-right">
          <Link className="btn btn-sm" to="/contact?visit=1">Book a site visit</Link>
          <button className="menu-btn" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="site-menu">
            <i aria-hidden="true" />
            Menu
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
          >
            <div className="menu-top">
              <img src={iconWhite} alt="" className="menu-logo" />
              <button className="menu-close" onClick={() => setOpen(false)}>
                <X size={22} /> Close
              </button>
            </div>

            <nav className="menu-links" aria-label="All pages">
              {ALL.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.045, duration: 0.6, ease: [0.2, 0.7, 0.1, 1] }}
                >
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    onMouseEnter={() => setPreview(l.image)}
                    onFocus={() => setPreview(l.image)}
                    aria-current={isActive(l.to) ? 'page' : undefined}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="menu-side">
              <div className="arch menu-preview">
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={preview}
                    src={preview}
                    alt=""
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                  />
                </AnimatePresence>
              </div>
              <div className="menu-contact">
                <a href={SITE.phoneHref}>{SITE.phone}</a>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                <p>{SITE.address}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}