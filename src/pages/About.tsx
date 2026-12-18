import { Link } from 'react-router-dom';
import { OFFICE, TEAM } from '../data/site';
import { PROJECTS } from '../data/projects';
import { img } from '../utils/cloudinary';
import { ArchImage, CtaBand, Lines, PageHeader, Reveal, usePageTitle } from '../components/ui';

const GROUPS = [
  { title: 'Delivered', text: 'Completed communities where families live today.', status: 'completed' },
  { title: 'Building now', text: 'Projects currently under development.', status: 'ongoing' },
  { title: 'Next', text: 'Projects in planning.', status: 'upcoming' },
] as const;

const WHY = [
  { title: 'Quality at heart', text: 'We don’t just build structures. Every square foot is a commitment to premium materials, architectural precision and lasting quality.' },
  { title: 'Trust and transparency', text: 'Your investment is safe with us. We keep every contract and conversation open, and the trust of 350+ families is our most valuable asset.' },
  { title: 'Peace of mind', text: 'From your first site visit to handover and beyond, we make the journey simple. Our gated communities offer security, comfort and a life without compromise.' },
];

export default function About() {
  usePageTitle('About us');
  const [lead, ...members] = TEAM;

  return (
    <>
      <PageHeader
        title={'Building in Udaipur\nsince 2011.'}
        intro="Shubhankar Group is a luxury real estate developer in Udaipur, known for refined gated residential communities."
        image={OFFICE}
      />

      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="split split-top">
          <Lines as="h2" text={'Our journey\nso far.'} />
          <Reveal>
            <p className="lede">
              Since 2011 we have delivered Sparsh Villa, Tatvam Villa and Sharanya Villa. We were the first to bring gated
              community and township projects with modern amenities to Udaipur.
            </p>
            <p className="muted mt-s">
              Building on that legacy, Dhyanam Villas and Shubhankar One reflect modern, future-ready living. With Azores and
              ABS Courtyard, we continue to raise the bar for luxury and architectural quality. Our mission stays the same:
              homes that bring long-term value, comfort and complete peace of mind.
            </p>
          </Reveal>
        </div>

        <div className="journey">
          {GROUPS.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.1}>
              <h3>{g.title}</h3>
              <p>{g.text}</p>
              <ul>
                {PROJECTS.filter((p) => p.status === g.status).map((p) => (
                  <li key={p.slug}>
                    <Link to={`/projects/${p.slug}`}>
                      <span>{p.name}</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec band">
        <div className="wrap">
          <div className="head">
            <Lines as="h2" text={'The people\nbehind the work.'} />
            <p className="muted head-note">
              Our team brings years of industry experience and a shared commitment to getting every detail right.
            </p>
          </div>
          <Reveal>
            <figure className="team-lead">
              <img src={img(lead.id, 1800)} alt={lead.name} loading="lazy" />
              <figcaption>{lead.name}</figcaption>
            </figure>
          </Reveal>
          <div className="team">
            {members.map((m) => (
              <figure key={m.id}>
                <ArchImage src={img(m.id, 700)} alt={m.name} />
                <figcaption>{m.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sec wrap">
        <Lines as="h2" text={'Why families\nchoose us.'} />
        <div className="values">
          {WHY.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1}>
              <svg viewBox="0 0 40 48" aria-hidden="true"><path d="M4 47V20a16 16 0 0 1 32 0v27" /></svg>
              <h3>{v.title}</h3>
              <p className="muted mt-xs">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}