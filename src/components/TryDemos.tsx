import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { toneBg, toneStyle, toneText } from '../data/tones';
import { cn } from '../lib/utils';
import { DEMOS, DemoPanel } from './demos';

const nameOf = (id: string) => PROJECTS.find(p => p.id === id)?.title ?? id;

/** Working samples. The section takes on the colour of the app being tried. */
export default function TryDemos() {
  const [activeId, setActiveId] = useState(DEMOS[0].id);
  const demo = DEMOS.find(d => d.id === activeId)!;

  return (
    <section id="try" style={toneStyle(demo.id)} className={cn('py-16 md:py-24 transition-colors duration-700', toneBg)}>
      <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-8 lg:gap-14 items-start">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28">
          <h2 className="text-4xl md:text-6xl font-bold leading-none tracking-[-0.03em]">Try them here</h2>
          <p className="text-lg text-slate-800 dark:text-slate-200">Small working samples of three of my apps.</p>
          <div role="group" aria-label="Choose a demo" className="flex flex-col border-t border-slate-950/25 dark:border-white/25">
            {DEMOS.map(d => {
              const active = d.id === activeId;
              return (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveId(d.id)}
                  className={cn(
                    'py-4 border-b border-slate-950/25 text-left transition-[padding] duration-300 dark:border-white/25',
                    active ? cn('pl-4', toneText) : 'hover:pl-2',
                  )}
                >
                  <span className="block text-xl font-display font-bold">{d.title}</span>
                  <span className="block mt-0.5 text-slate-700 dark:text-slate-300">{nameOf(d.id)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-w-0 flex flex-col gap-5">
          <p className="text-lg text-slate-800 dark:text-slate-200">{demo.description}</p>
          <DemoPanel key={demo.id} demo={demo} />
          <Link to={`/projects/${demo.id}`} className={cn('w-fit flex items-center gap-2 text-lg font-bold hover:gap-3 transition-all', toneText)}>
            See {nameOf(demo.id)} <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
