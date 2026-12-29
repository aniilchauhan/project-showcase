import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { cn } from '../lib/utils';
import { DEMOS, DemoPanel } from './demos';

export default function TryDemos() {
  const [activeId, setActiveId] = useState(DEMOS[0].id);
  const demo = DEMOS.find(d => d.id === activeId)!;
  const nameOf = (id: string) => PROJECTS.find(p => p.id === id)?.title ?? id;

  return (
    <section id="try" className="container mx-auto px-4 md:px-6 flex flex-col gap-8">
      <div className="max-w-2xl flex flex-col gap-4">
        <h2 className="text-4xl font-bold tracking-tight">Try them here</h2>
        <p className="text-slate-500 text-lg dark:text-slate-400">Small working samples of three of my apps.</p>
      </div>

      <div role="group" aria-label="Choose a demo" className="grid md:grid-cols-3 gap-3">
        {DEMOS.map(d => (
          <button
            key={d.id}
            type="button"
            aria-pressed={d.id === activeId}
            onClick={() => setActiveId(d.id)}
            className={cn(
              'p-5 rounded-2xl border text-left transition-colors',
              d.id === activeId
                ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/30'
                : 'border-slate-200 bg-white hover:border-primary-400 dark:border-slate-800 dark:bg-slate-900',
            )}
          >
            <span className="block font-bold">{d.title}</span>
            <span className="block mt-1 text-sm text-slate-500 dark:text-slate-400">{nameOf(d.id)}</span>
          </button>
        ))}
      </div>

      <p className="text-slate-600 dark:text-slate-300">{demo.description}</p>
      <DemoPanel key={demo.id} demo={demo} />
      <Link to={`/projects/${demo.id}`} className="w-fit flex items-center gap-2 text-primary-600 dark:text-primary-400 font-bold hover:gap-3 transition-all">
        See {nameOf(demo.id)} <ArrowRight className="w-5 h-5" />
      </Link>
    </section>
  );
}
