import React, { useState } from 'react';
import { cn } from '../../lib/utils';

const FORMATS = [
  { ratio: '4:5', name: 'Post' },
  { ratio: '1:1', name: 'Square' },
  { ratio: '3:4', name: 'Tall' },
  { ratio: '9:16', name: 'Story' },
].map(f => ({ ...f, src: `/projects/pauseframe-format-${f.ratio.replace(':', '-')}.webp`, aspect: f.ratio.replace(':', ' / ') }));

/** One real Pauseframe slide, captured from the editor in each format. */
export default function FormatPicker() {
  const [active, setActive] = useState(FORMATS[0]);

  return (
    <section className="py-20 md:py-28 bg-[#0d0d13] text-white">
      <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="flex flex-col gap-4">
          <h2 className="text-4xl md:text-6xl font-bold leading-none tracking-[-0.03em] text-white">One slide, four shapes</h2>
          <p className="text-lg md:text-xl leading-relaxed text-slate-300">
            Pick a format and the photo is cropped again to fit. These are real slides from the editor.
          </p>
          <div role="group" aria-label="Slide format" className="mt-4 border-t border-slate-700">
            {FORMATS.map(format => {
              const on = format === active;
              return (
                <button
                  key={format.ratio}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(format)}
                  className={cn(
                    'w-full py-4 flex items-baseline justify-between border-b border-slate-700 font-display text-3xl md:text-4xl font-bold transition-[padding,color] duration-300',
                    on ? 'pl-4 text-[#f5bd55]' : 'text-slate-300 hover:pl-2 hover:text-white',
                  )}
                >
                  {format.name} <span className="text-xl md:text-2xl font-medium">{format.ratio}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="h-[min(34rem,125vw)] flex items-center justify-center">
          <div
            style={{ aspectRatio: active.aspect }}
            className={cn('relative overflow-hidden rounded-2xl shadow-[0_30px_80px_-20px_#f5bd5566] transition-[aspect-ratio,height] duration-500 ease-out motion-reduce:transition-none', active.ratio === '1:1' ? 'h-[min(28rem,86vw)]' : 'h-[min(34rem,108vw)]')}
          >
            {FORMATS.map(format => (
              <img
                key={format.ratio}
                src={format.src}
                alt={format === active ? `A slide about iced matcha in the ${format.ratio} format` : ''}
                aria-hidden={format !== active}
                loading="lazy"
                className={cn('absolute inset-0 w-full h-full object-cover transition-opacity duration-300', format === active ? 'opacity-100' : 'opacity-0')}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
