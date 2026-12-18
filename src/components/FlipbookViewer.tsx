import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function FlipbookViewer({ url, title, onClose }: { url: string; title: string; onClose: () => void }) {
  useEffect(() => {
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      html.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return createPortal(
    <motion.div className="flip" role="dialog" aria-modal="true" aria-label={`${title} brochure`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="flip-bar">
        <h2 className="h3">{title} brochure</h2>
        <button onClick={onClose} className="btn btn-line btn-sm"><X size={16} /> Close</button>
      </div>
      <iframe src={url} title={`${title} brochure`} allowFullScreen allow="clipboard-write" />
    </motion.div>,
    document.body
  );
}