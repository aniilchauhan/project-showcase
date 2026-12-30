import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { toneStyle, toneText } from '../data/tones';
import { cn } from '../lib/utils';

/** The projects that are not featured, as rows that take on each project's colour. */
export default function MoreProjects() {
  return (
    <section className="container mx-auto px-4 md:px-6">
      <div className="mb-8 md:mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-4xl md:text-6xl font-bold tracking-[-0.03em]">More projects</h2>
        <Link to="/projects" className="py-2 font-bold underline underline-offset-8 decoration-2 hover:text-primary-600 dark:hover:text-primary-400">
          See all {PROJECTS.length}
        </Link>
      </div>
      <ul className="border-t border-slate-300 dark:border-slate-700">
        {PROJECTS.filter(p => !p.isFeatured).map(project => (
          <li key={project.id} style={toneStyle(project.id)} className="border-b border-slate-300 dark:border-slate-700">
            <Link
              to={`/projects/${project.id}`}
              className="group grid grid-cols-[6.5rem_1fr] md:grid-cols-[11rem_1fr_1fr_auto] items-center gap-x-5 md:gap-x-10 gap-y-1 py-5 md:py-6 md:px-5 md:-mx-5 transition-colors duration-300 hover:bg-[var(--tone)] focus-visible:bg-[var(--tone)] dark:hover:bg-[var(--tone-dark)] dark:focus-visible:bg-[var(--tone-dark)]"
            >
              <img src={project.images[0]} alt="" loading="lazy" width={1440} height={900} className="row-span-2 md:row-span-1 w-full h-auto rounded-xl" />
              <h3 className={cn('self-end md:self-center text-2xl md:text-5xl font-bold tracking-[-0.03em]', toneText)}>{project.title}</h3>
              <p className="self-start md:self-center text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white">{project.shortDescription}</p>
              <ArrowRight className="hidden md:block w-7 h-7 transition-transform duration-300 group-hover:translate-x-2" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
