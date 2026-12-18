import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECTS, isNew } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import { CtaBand, PageHeader, usePageTitle } from '../components/ui';

const FILTERS = [
  { key: 'all', label: 'All projects' },
  { key: 'new', label: 'New launches' },
  { key: 'completed', label: 'Completed' },
] as const;

type FilterKey = (typeof FILTERS)[number]['key'];

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const raw = params.get('show');
  const show: FilterKey = raw === 'new' || raw === 'completed' ? raw : 'all';
  const list = PROJECTS.filter((p) => (show === 'all' ? true : show === 'new' ? isNew(p) : !isNew(p)));
  usePageTitle(show === 'new' ? 'New launches' : 'Projects');

  return (
    <>
      <PageHeader
        title={show === 'new' ? 'New launches\nin Udaipur.' : 'Every home we’ve\nbuilt, and what’s next.'}
        intro={
          show === 'new'
            ? 'Dhyanam Villas, Shubhankar One, Azores and ABS Courtyard bring future-ready living to some of Udaipur’s most sought-after locations.'
            : 'We focus on location, space and lifestyle. By building several projects in the same area, we have created a strong, peaceful and connected community.'
        }
      />
      <section className="wrap" style={{ paddingBottom: 'clamp(80px, 11vw, 160px)' }}>
        <div className="tabs" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              className="tab"
              aria-pressed={show === f.key}
              onClick={() => setParams(f.key === 'all' ? {} : { show: f.key }, { replace: true })}
            >
              {f.label}
            </button>
          ))}
        </div>
        <motion.div layout className="pgrid">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5 }}
              >
                <ProjectCard p={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
      <CtaBand />
    </>
  );
}