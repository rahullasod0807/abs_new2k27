import { getProject } from '../data/projects';
import { img } from '../utils/cloudinary';
import { ArchImage, CtaBand, Lines, PageHeader, Reveal, usePageTitle } from '../components/ui';

const cover = (slug: string) => img(getProject(slug)?.cover ?? '', 600);

const SERVICES = [
  {
    title: 'Premium developments',
    text: 'Luxury villas, 3 BHK premium flats and gated community townships, designed for a better everyday life.',
    items: ['Luxury villas', '3 BHK premium flats', 'Gated townships'],
    image: cover('dhyanam-villas'),
  },
  {
    title: 'Plots and investment',
    text: 'Residential plots and property investment opportunities, with honest guidance for long-term growth.',
    items: ['Residential plots', 'Investment consultation', 'Market guidance'],
    image: cover('shubhankar-one'),
  },
  {
    title: 'Support at every step',
    text: 'Project consultation, personal site visits and ongoing customer support, so buying a home feels simple.',
    items: ['Project consultation', 'Site visits', 'After-sales support'],
    image: cover('tatvam-villa'),
  },
];

const STEPS = [
  { title: 'Talk to us', text: 'Call, WhatsApp or send a message. Tell us what you are looking for.' },
  { title: 'Visit the site', text: 'We show you the communities, the homes and the location in person.' },
  { title: 'Choose your home', text: 'Pick the villa or plot that fits your family and budget, with no pressure.' },
  { title: 'Book with clarity', text: 'Every document and payment is explained openly before you sign.' },
  { title: 'Move in', text: 'We stay with you through handover and after.' },
];

export default function Services() {
  usePageTitle('Services');
  return (
    <>
      <PageHeader
        title={'Everything you need\nto own a home here.'}
        intro="From luxury villas to residential plots and investment guidance, we help families find the right home and invest with confidence."
      />

      <section className="wrap" style={{ paddingBottom: 'clamp(80px, 11vw, 160px)' }}>
        {SERVICES.map((s) => (
          <div className="svc" key={s.title}>
            <ArchImage src={s.image} alt="" className="svc-media" />
            <Reveal><h2 className="svc-title">{s.title}</h2></Reveal>
            <Reveal delay={0.1}>
              <p className="lede">{s.text}</p>
              <ul>
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        ))}
      </section>

      <section className="sec dark">
        <div className="wrap">
          <Lines as="h2" text={'How buying\nwith us works.'} />
          <ol className="steps">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <li>
                  <h3>{s.title}</h3>
                  <p className="muted">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec wrap">
        <div className="split">
          <Lines as="h2" text={'Communities,\nnot just houses.'} />
          <Reveal>
            <p className="lede">
              We create premium lifestyle projects that go beyond construction. With trusted guidance and full support, we help
              families find their perfect home while securing their investment in future-ready developments.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}