import { Link } from 'react-router-dom';
import logoWhite from '../assets/logo/logo-white.png';
import { SITE, waLink } from '../data/site';
import { PROJECTS } from '../data/projects';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from './ui';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <p className="footer-big">Come home to Udaipur.</p>
          <Link className="btn btn-light" to="/contact?visit=1">Book a site visit</Link>
        </div>

        <div className="footer-grid">
          <div>
            <img src={logoWhite} alt="Shubhankar Group" className="footer-logo" />
            <p className="footer-note">Gated villa communities in Udaipur, Rajasthan. Building since 2011, trusted by 350+ families.</p>
          </div>
          <div>
            <h4>Projects</h4>
            <ul>
              {PROJECTS.map((p) => (
                <li key={p.slug}><Link to={`/projects/${p.slug}`}>{p.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/reviews">Reviews</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Visit or call</h4>
            <ul>
              <li><a href={SITE.phoneHref}>{SITE.phone}</a></li>
              <li><a href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></li>
            </ul>
            <iframe className="footer-map" src={SITE.mapEmbed} title="Shubhankar Group office on the map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Shubhankar Group. All rights reserved.</span>
          <div className="socials">
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}