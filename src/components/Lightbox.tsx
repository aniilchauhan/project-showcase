import React from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';

interface LightboxProps {
  ref: React.RefObject<HTMLDialogElement | null>;
  images: { src: string; alt: string }[];
  index: number;
  onIndexChange: (index: number) => void;
  label: string;
}

/** Full-screen image viewer. Open it with ref.current.showModal(). */
export default function Lightbox({ ref, images, index, onIndexChange, label }: LightboxProps) {
  const many = images.length > 1;
  const step = (by: number) => onIndexChange((index + by + images.length) % images.length);
  const round = 'p-3 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors';

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      onKeyDown={e => {
        if (!many) return;
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      className="m-auto w-[95vw] max-w-7xl max-h-[95vh] bg-transparent backdrop:bg-slate-950/90"
    >
      <div className="flex items-center justify-end gap-2 pb-3 text-white">
        {many && (
          <>
            <span className="mr-auto tabular-nums">{index + 1} / {images.length}</span>
            <button type="button" aria-label="Previous screenshot" onClick={() => step(-1)} className={round}><ArrowLeft className="w-5 h-5" /></button>
            <button type="button" aria-label="Next screenshot" onClick={() => step(1)} className={round}><ArrowRight className="w-5 h-5" /></button>
          </>
        )}
        <button type="button" aria-label="Close" onClick={e => e.currentTarget.closest('dialog')?.close()} className={round}><X className="w-5 h-5" /></button>
      </div>
      <img src={images[index].src} alt={images[index].alt} className="mx-auto max-w-full max-h-[80vh] rounded-2xl" />
    </dialog>
  );
}
