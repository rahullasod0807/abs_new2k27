import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../data/projects';
import { img } from '../utils/cloudinary';
import Lightbox from '../components/Lightbox';
import { CtaBand, PageHeader, usePageTitle } from '../components/ui';

const ALL = PROJECTS.flatMap((p) => p.gallery.map((id) => ({ id, slug: p.slug, name: p.name })));

export default function Gallery() {
  usePageTitle('Gallery');
  const [filter, setFilter] = useState('all');
  const [photo, setPhoto] = useState<number | null>(null);
  const list = filter === 'all' ? ALL : ALL.filter((x) => x.slug === filter);

  return (
    <>
      <PageHeader title={'A closer look at\nour communities.'} intro={`${ALL.length} photos from all seven projects. Choose a project or browse everything.`} />
      <section className="wrap" style={{ paddingBottom: 'clamp(80px, 11vw, 160px)' }}>
        <div className="tabs" role="group" aria-label="Filter photos by project">
          <button className="tab" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All</button>
          {PROJECTS.map((p) => (
            <button key={p.slug} className="tab" aria-pressed={filter === p.slug} onClick={() => setFilter(p.slug)}>
              {p.name}
            </button>
          ))}
        </div>
        <div className="masonry" key={filter}>
          {list.map((x, i) => (
            <button key={x.id} onClick={() => setPhoto(i)} data-cursor="Open" aria-label={`Open photo of ${x.name}`}>
              <img src={img(x.id, 900)} alt={x.name} loading="lazy" />
            </button>
          ))}
        </div>
      </section>
      <CtaBand />
      <AnimatePresence>
        {photo !== null && (
          <Lightbox key="lb" ids={list.map((x) => x.id)} captions={list.map((x) => x.name)} start={photo} title="Gallery" onClose={() => setPhoto(null)} />
        )}
      </AnimatePresence>
    </>
  );
}