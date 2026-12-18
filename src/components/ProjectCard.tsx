import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { img } from '../utils/cloudinary';
import { StatusChip } from './ui';

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <Link to={`/projects/${p.slug}`} className="pcard" data-cursor="View">
      <div className="pcard-media arch">
        <img src={img(p.cover, 900)} alt={`${p.name}, ${p.location}`} loading="lazy" />
      </div>
      <div className="pcard-meta">
        <h3>{p.name}</h3>
        <StatusChip status={p.status} />
      </div>
      <p className="pcard-type">{p.type}</p>
    </Link>
  );
}