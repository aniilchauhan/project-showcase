import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { toneBg, toneStyle, toneText } from '../data/tones';
import { cn } from '../lib/utils';
import type { Project } from '../types';
import LoopVideo from './LoopVideo';

/** The first featured project gets the full width. The others share a row. */
export default function FeaturedProjects() {
  const featured = PROJECTS.filter(p => p.isFeatured);

  return (
    <section aria-labelledby="featured" className="px-3 md:px-6">
      <h2 id="featured" className="sr-only">Featured projects</h2>
      <div className="grid lg:grid-cols-2 gap-3 md:gap-6">
        {featured.map((project, i) => <Panel key={project.id} project={project} wide={i === 0} />)}
      </div>
    </section>
  );
}

function Panel({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <article
      style={toneStyle(project.id)}
      className={cn(
        'group relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] flex flex-col',
        toneBg,
        wide && 'lg:col-span-2 lg:grid lg:grid-cols-[5fr_7fr] lg:items-center',
      )}
    >
      <div className={cn('p-7 md:p-12 flex flex-col gap-5', wide && 'lg:pr-6 xl:p-16 xl:pr-8')}>
        <h3 className={cn('font-bold leading-[0.95] tracking-[-0.04em]', wide ? 'text-5xl md:text-7xl xl:text-8xl' : 'text-5xl md:text-6xl')}>
          {/* This link covers the whole panel. Clicks on the video pass through to it. */}
          <Link to={`/projects/${project.id}`} className="after:absolute after:inset-0 after:rounded-[inherit]">
            {project.title}
          </Link>
        </h3>
        <p className="text-lg md:text-xl leading-relaxed max-w-xl text-slate-800 dark:text-slate-200">{project.shortDescription}</p>
        {wide && <p className="text-lg leading-relaxed max-w-xl text-slate-800 dark:text-slate-200">{project.story.problem}</p>}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-lg font-bold">
          <span className={cn('flex items-center gap-2', toneText)}>
            See how it works <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1.5" />
          </span>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`} className="relative flex items-center gap-2 underline underline-offset-4 decoration-2 hover:no-underline">
              Open the app <ExternalLink className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>
      {project.video && (
        <LoopVideo
          src={project.video}
          title={project.title}
          className={cn(
            'mt-auto ml-7 md:ml-12 overflow-hidden rounded-tl-2xl shadow-[0_20px_60px_-15px_rgb(0_0_0/0.4)] transition-transform duration-500 group-hover:-translate-x-2 motion-reduce:transform-none',
            wide && 'lg:my-14 lg:ml-0 lg:rounded-l-2xl',
          )}
        />
      )}
    </article>
  );
}
