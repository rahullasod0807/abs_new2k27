import { Link } from 'react-router-dom';
import { REVIEWS, SITE } from '../data/site';
import { PROJECTS } from '../data/projects';
import { img } from '../utils/cloudinary';
import { ArchImage, CtaBand, Lines, PageHeader, Reveal, usePageTitle } from '../components/ui';

export default function Reviews() {
  usePageTitle('Reviews');
  const completed = PROJECTS.filter((p) => p.status === 'completed');

  return (
    <>
      <PageHeader title={'350+ families\ncall it home.'} intro="Since 2011, families across Udaipur have trusted us with their homes and investments." />
      <section className="wrap" style={{ paddingBottom: 'clamp(80px, 11vw, 160px)' }}>
        {REVIEWS.length > 0 ? (
          <div className="quotes">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name + i} delay={(i % 2) * 0.1}>
                <blockquote className="quote">
                  <p>“{r.quote}”</p>
                  <footer>{r.name}, {r.detail}</footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="split">
            <div>
              <Lines as="h2" text={'The best review\nis a visit.'} />
              <Reveal delay={0.1}>
                <p className="lede mt-s">
                  Walk through Sparsh, Tatvam and Sharanya Villa, meet the families who live there, and see how the
                  communities have grown.
                </p>
              </Reveal>
              <div className="actions">
                <Link className="btn" to="/contact?visit=1">Book a site visit</Link>
                <a className="btn btn-line" href={SITE.mapUrl} target="_blank" rel="noopener noreferrer">Read Google reviews</a>
              </div>
            </div>
            <div className="review-arches">
              {completed.map((p) => (
                <ArchImage key={p.slug} src={img(p.cover, 700)} alt={p.name} />
              ))}
            </div>
          </div>
        )}
      </section>
      <CtaBand />
    </>
  );
}