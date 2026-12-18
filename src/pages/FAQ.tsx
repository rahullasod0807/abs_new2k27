import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { SITE } from '../data/site';
import { CtaBand, PageHeader, usePageTitle } from '../components/ui';

const GROUPS = [
  {
    title: 'Our projects',
    items: [
      { q: 'Where are your projects located?', a: 'All of our projects are in Udaipur, Rajasthan. Four of them are in the same location, so residents live in a connected, peaceful community. Book a site visit and we’ll show you around.' },
      { q: 'Which projects are completed?', a: 'Sparsh Villa, Tatvam Villa and Sharanya Villa are completed gated communities where families live today.' },
      { q: 'What are your new launches?', a: 'Dhyanam Villas (50+ premium villas), Shubhankar One (a premium plotted development), Azores (in planning) and ABS Courtyard (villas and plots).' },
      { q: 'What amenities does Dhyanam Villas offer?', a: 'Lush green gardens, a swimming pool, a yoga centre, a clubhouse, a gym and security, among other modern amenities.' },
      { q: 'What types of property do you offer?', a: 'Luxury villas, residential plots, 3 BHK premium flats and gated community townships, plus property investment opportunities.' },
    ],
  },
  {
    title: 'Buying and visits',
    items: [
      { q: 'How do I book a site visit?', a: `Call us on ${SITE.phone}, send a WhatsApp message, or fill in the form on our Contact page. We’ll arrange a time that suits you.` },
      { q: 'Can I see a brochure?', a: 'Brochures for Dhyanam Villas and ABS Courtyard are on their project pages, both as a flipbook and as a PDF. For other projects, contact us and we’ll share the details.' },
      { q: 'Do you help with property investment?', a: 'Yes. We offer residential plots and investment consultation, with honest guidance on long-term value.' },
      { q: 'How can I hear about new projects first?', a: 'Leave your details on the Contact page or follow us on Instagram, LinkedIn and Facebook. We share updates on new launches there.' },
    ],
  },
  {
    title: 'About Shubhankar Group',
    items: [
      { q: 'How long have you been building?', a: 'Since 2011. More than 350 families have trusted us with their homes and investments.' },
      { q: 'What makes your communities different?', a: 'We were the first to bring gated community and township projects with modern amenities to Udaipur. Our focus is simple: top quality, trust and complete customer satisfaction.' },
      { q: 'How can I contact you?', a: `Call ${SITE.phone}, email ${SITE.email}, or message us on WhatsApp.` },
    ],
  },
];

export default function FAQ() {
  usePageTitle('FAQ');
  const [open, setOpen] = useState<string | null>(null);

  return (
    <>
      <PageHeader title={'Questions,\nanswered.'} intro="Everything families usually ask before visiting. Don’t see your question? Ask us directly." />
      <section className="wrap faq" style={{ paddingBottom: 'clamp(80px, 11vw, 160px)' }}>
        {GROUPS.map((g, gi) => (
          <div className="faq-group" key={g.title}>
            <h2>{g.title}</h2>
            {g.items.map((item, i) => {
              const key = `${gi}-${i}`;
              const isOpen = open === key;
              return (
                <div className="faq-item" key={key}>
                  <button className="faq-q" aria-expanded={isOpen} aria-controls={`faq-${key}`} onClick={() => setOpen(isOpen ? null : key)}>
                    <span>{item.q}</span>
                    <Plus size={22} aria-hidden="true" />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-${key}`}
                        className="faq-a"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.2, 0.7, 0.1, 1] }}
                      >
                        <p>{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        ))}
        <p className="muted mt-m">Still have a question? <Link to="/contact" className="text-link">Send us a message</Link>.</p>
      </section>
      <CtaBand />
    </>
  );
}