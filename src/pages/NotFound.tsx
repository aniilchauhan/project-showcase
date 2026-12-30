import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { toneBg, toneStyle, toneText } from '../data/tones';
import { cn } from '../lib/utils';

export default function NotFound() {
  const { pathname } = useLocation();
  const project = PROJECTS[0];

  return (
    <div style={toneStyle(project.id)} className={cn('min-h-[85vh] pt-36 pb-20', toneBg)}>
      <div className="container mx-auto px-4 md:px-6 flex flex-col items-start gap-6">
        <h1 className="text-5xl md:text-8xl font-bold leading-[0.95] tracking-[-0.04em]">
          This page is <span className={toneText}>not here.</span>
        </h1>
        <p className="max-w-xl text-lg md:text-xl leading-relaxed text-slate-800 dark:text-slate-200">
          Nothing lives at <code className="break-all font-mono text-base">{pathname}</code>. The link may be old or have a typo.
        </p>
        <Link to="/projects" className="px-6 py-3 rounded-full bg-slate-950 text-white font-semibold flex items-center gap-2 hover:bg-slate-800 transition-colors dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200">
          See all projects <ArrowRight className="w-5 h-5" />
        </Link>
        <p className="text-slate-800 dark:text-slate-200">
          Or go to the <Link to="/" className="font-bold underline underline-offset-4">home page</Link>.
        </p>
      </div>
    </div>
  );
}
