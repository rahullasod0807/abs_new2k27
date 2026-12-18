import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { img } from '../utils/cloudinary';

interface Props {
  ids: string[];
  start: number;
  onClose: () => void;
  title?: string;
  captions?: string[];
}

export default function Lightbox({ ids, start, onClose, title, captions }: Props) {
  const [index, setIndex] = useState(start);
  const [dir, setDir] = useState(1);
  const count = ids.length;

  const go = useCallback(
    (step: number) => {
      setDir(step);
      setIndex((i) => (i + step + count) % count);
    },
    [count]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      html.style.overflow = '';
    };
  }, [go, onClose]);

  useEffect(() => {
    document.querySelector('.lb-thumbs .on')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [index]);

  const label = captions?.[index] ?? title ?? 'Photo';

  return createPortal(
    <motion.div
      className="lb"
      role="dialog"
      aria-modal="true"
      aria-label={title ?? 'Photo viewer'}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="lb-top">
        <span>{label}</span>
        <span className="lb-count">{index + 1} / {count}</span>
        <button onClick={onClose} aria-label="Close photo viewer"><X size={20} /></button>
      </div>

      <div className="lb-stage">
        <button className="lb-nav prev" onClick={() => go(-1)} aria-label="Previous photo"><ChevronLeft size={26} /></button>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.img
            key={`${ids[index]}-${index}`}
            src={img(ids[index], 2000)}
            alt={`${label}, photo ${index + 1} of ${count}`}
            initial={{ opacity: 0, x: dir * 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -80 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.1, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.35}
            onDragEnd={(_e, info) => {
              if (info.offset.x < -80) go(1);
              else if (info.offset.x > 80) go(-1);
            }}
          />
        </AnimatePresence>
        <button className="lb-nav next" onClick={() => go(1)} aria-label="Next photo"><ChevronRight size={26} /></button>
      </div>

      <div className="lb-thumbs">
        {ids.map((id, n) => (
          <button
            key={`${id}-${n}`}
            className={n === index ? 'on' : undefined}
            onClick={() => {
              setDir(n > index ? 1 : -1);
              setIndex(n);
            }}
            aria-label={`Show photo ${n + 1}`}
          >
            <img src={img(id, 160)} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </motion.div>,
    document.body
  );
}