import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { cn } from '../lib/utils';

/** Main screenshot with thumbnails, and a full-screen view. */
export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const many = images.length > 1;
  const step = (by: number) => setIndex(i => (i + by + images.length) % images.length);
  const alt = many ? `${title}, screenshot ${index + 1} of ${images.length}` : `${title} screenshot`;
  const round = 'p-3 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors';

  return (
    <div className="flex flex-col gap-4">
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label="View screenshot full screen"
        className="group relative block w-full rounded-[2rem] overflow-hidden border border-slate-200 shadow-2xl cursor-zoom-in dark:border-slate-800"
      >
        <img src={images[index]} alt={alt} className="w-full aspect-[16/10] object-cover object-top" />
        <span className="absolute bottom-4 right-4 p-3 rounded-full bg-slate-900/80 text-white transition-transform group-hover:scale-110">
          <Expand className="w-5 h-5" />
        </span>
      </button>

      {many && (
        <div className="flex gap-3">
          {images.map((image, i) => (
            <button
              key={image}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show screenshot ${i + 1}`}
              aria-pressed={i === index}
              className={cn('w-28 rounded-xl overflow-hidden border-2 transition-opacity', i === index ? 'border-primary-600' : 'border-transparent opacity-60 hover:opacity-100')}
            >
              <img src={image} alt="" className="w-full aspect-[16/10] object-cover object-top" />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-label={`${title} screenshots`}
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
          <button type="button" aria-label="Close" onClick={() => dialogRef.current?.close()} className={round}><X className="w-5 h-5" /></button>
        </div>
        <img src={images[index]} alt={alt} className="mx-auto max-w-full max-h-[80vh] rounded-2xl" />
      </dialog>
    </div>
  );
}
