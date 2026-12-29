import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS } from '../data/projects';
import { cn } from '../lib/utils';

const FEATURED = PROJECTS.filter(p => p.isFeatured);

/** Lets visitors flip through the featured projects without leaving the hero. */
export default function HeroShowcase() {
  const [activeId, setActiveId] = useState(FEATURED[0].id);
  const active = FEATURED.find(p => p.id === activeId)!;

  return (
    <div className="flex flex-col gap-6">
      <div role="group" aria-label="Choose a project to preview" className="mx-auto flex flex-wrap justify-center gap-2">
        {FEATURED.map(p => (
          <button
            key={p.id}
            type="button"
            aria-pressed={p.id === activeId}
            onClick={() => setActiveId(p.id)}
            className={cn('relative px-5 py-2.5 rounded-full text-sm font-semibold transition-colors', p.id === activeId ? 'text-white' : 'text-slate-600 hover:text-primary-600 dark:text-slate-300')}
          >
            {p.id === activeId && <motion.span layoutId="hero-tab" className="absolute inset-0 rounded-full bg-primary-600" />}
            <span className="relative">{p.title}</span>
          </button>
        ))}
      </div>

      <Link
        to={`/projects/${active.id}`}
        className="group flex flex-col gap-5"
      >
        <span className="relative block w-full rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl bg-white aspect-[4/3] md:aspect-[21/9] dark:border-slate-800 dark:bg-slate-900">
        {FEATURED.map(p => (
          <img
            key={p.id}
            src={p.images[0]}
            alt={p.id === activeId ? `${p.title} screenshot` : ''}
            aria-hidden={p.id !== activeId}
            className={cn('absolute inset-0 w-full h-full object-cover object-top transition duration-500 motion-reduce:transition-none', p.id === activeId ? 'opacity-100 scale-100' : 'opacity-0 scale-105')}
          />
        ))}
        </span>
        <span className="flex items-center justify-center gap-3 px-4 text-center font-medium text-slate-600 group-hover:text-primary-600 dark:text-slate-300 dark:group-hover:text-primary-300">
          {active.shortDescription}
          <ArrowRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </div>
  );
}
