import React, { useRef, useState } from 'react';
import type { Screen } from '../types';
import Lightbox from './Lightbox';

/** A row of phone screenshots with captions. Tap one to see it larger. */
export default function PhoneScreens({ screens, title }: { screens: Screen[]; title: string }) {
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <ul aria-label={`${title} screens`} className="flex gap-5 overflow-x-auto pb-4 snap-x">
        {screens.map((screen, i) => (
          <li key={screen.src} className="w-48 md:w-52 shrink-0 snap-start flex flex-col gap-3">
            <button
              type="button"
              aria-label={`Enlarge: ${screen.caption}`}
              onClick={() => { setIndex(i); dialogRef.current?.showModal(); }}
              className="rounded-[1.75rem] overflow-hidden border-4 border-slate-900 cursor-zoom-in transition-transform hover:-translate-y-1 dark:border-slate-600"
            >
              <img src={screen.src} alt="" loading="lazy" width={780} height={1688} className="w-full h-auto" />
            </button>
            <p className="text-sm text-slate-600 dark:text-slate-300">{screen.caption}</p>
          </li>
        ))}
      </ul>
      <Lightbox
        ref={dialogRef}
        label={`${title} screens`}
        images={screens.map(s => ({ src: s.src, alt: s.caption }))}
        index={index}
        onIndexChange={setIndex}
      />
    </>
  );
}
