import React, { useRef, useState } from 'react';
import { Expand } from 'lucide-react';
import { cn } from '../lib/utils';
import Lightbox from './Lightbox';

/** Main screenshot with thumbnails, and a full-screen view. */
export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const many = images.length > 1;
  const altFor = (i: number) => many ? `${title}, screenshot ${i + 1} of ${images.length}` : `${title} screenshot`;

  return (
    <div className="flex flex-col gap-4">
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label="View screenshot full screen"
        className="group relative block w-full rounded-[2rem] overflow-hidden border border-slate-200 shadow-2xl cursor-zoom-in dark:border-slate-800"
      >
        <img src={images[index]} alt={altFor(index)} className="w-full aspect-[16/10] object-cover object-top" />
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

      <Lightbox
        ref={dialogRef}
        label={`${title} screenshots`}
        images={images.map((src, i) => ({ src, alt: altFor(i) }))}
        index={index}
        onIndexChange={setIndex}
      />
    </div>
  );
}
