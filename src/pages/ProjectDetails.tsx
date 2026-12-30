import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink, GitFork, Github, Star } from 'lucide-react';
import Gallery from '../components/Gallery';
import LoopVideo from '../components/LoopVideo';
import PhoneScreens from '../components/PhoneScreens';
import { DEMOS, DemoPanel } from '../components/demos';
import { SIGNATURES } from '../components/signatures';
import { PROJECTS } from '../data/projects';
import { toneBg, toneStyle, toneText } from '../data/tones';
import { cn } from '../lib/utils';
import { fetchGitHubStats, type GitHubStats } from '../services/githubService';
import type { Project } from '../types';
import NotFound from './NotFound';

const wrap = 'container mx-auto px-4 md:px-6';
const heading = 'text-4xl md:text-5xl font-bold leading-none tracking-[-0.03em]';
const solidButton = 'px-6 py-3 rounded-full bg-slate-950 text-white font-semibold flex items-center gap-2 hover:bg-slate-800 transition-colors dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200';
const lineButton = 'px-6 py-3 rounded-full border-2 border-slate-950/80 font-semibold hover:bg-slate-950 hover:text-white transition-colors dark:border-white/70 dark:hover:bg-white dark:hover:text-slate-950';

export default function ProjectDetails() {
  const { id } = useParams();
  const project = PROJECTS.find(p => p.id === id);
  return project ? <Details key={project.id} project={project} /> : <NotFound />;
}

function Details({ project }: { project: Project }) {
  const index = PROJECTS.indexOf(project);
  const previous = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const demo = DEMOS.find(d => d.id === project.id);
  const Signature = SIGNATURES[project.id];
  const gallery = <Gallery images={project.images} title={project.title} />;

  return (
    <article style={toneStyle(project.id)}>
      <header className={cn('pt-28', toneBg)}>
        <div className={wrap}>
          <Link to="/projects" className="w-fit py-2 flex items-center gap-2 font-medium hover:underline underline-offset-4">
            <ArrowLeft className="w-5 h-5" /> All projects
          </Link>
          <div className="pt-6 pb-10 md:pb-14 grid lg:grid-cols-[1fr_24rem] gap-x-14 gap-y-6 items-end">
            <h1 className={cn('min-w-0 text-[clamp(3.25rem,10vw,9.5rem)] font-bold leading-[0.9] tracking-[-0.05em] text-balance', toneText)}>
              {project.title}
            </h1>
            <div className="flex flex-col gap-6">
              <p className="text-xl leading-snug text-slate-800 dark:text-slate-200">{project.shortDescription}</p>
              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={solidButton}>
                    Open the app <ExternalLink className="w-5 h-5" />
                  </a>
                )}
                {project.githubRepo && <GitHubLink repo={project.githubRepo} />}
                <Link to="/contact" className={lineButton}>Ask about this</Link>
              </div>
            </div>
          </div>
        </div>
        {/* The page colour starts halfway up the picture. */}
        <div className="bg-[linear-gradient(transparent_50%,var(--bg-main)_50%)]">
          <div className={wrap}>
            {project.video
              ? <LoopVideo src={project.video} title={project.title} controls className="overflow-hidden rounded-2xl md:rounded-[2rem] shadow-2xl" />
              : gallery}
          </div>
        </div>
      </header>

      <div className={cn(wrap, 'pt-6 flex flex-wrap items-center gap-x-8 gap-y-2 text-slate-600 dark:text-slate-300')}>
        <span>{project.category}</span>
        <span>
          Updated {new Date(project.updatedAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })}
        </span>
        <CopyLink />
      </div>

      <section className={cn(wrap, 'py-20 md:py-28 grid lg:grid-cols-2 gap-12 lg:gap-20')}>
        <div className="flex flex-col gap-5">
          <h2 className={heading}>The problem</h2>
          <p className="text-2xl md:text-3xl leading-snug font-display">{project.story.problem}</p>
        </div>
        <div className="flex flex-col gap-5">
          <h2 className={heading}>What I built</h2>
          <p className="text-lg md:text-xl leading-relaxed text-slate-700 dark:text-slate-300">{project.fullDescription}</p>
          <ul className="flex flex-col gap-3">
            {project.highlights.map(item => (
              <li key={item} className="flex gap-3 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                <Check className={cn('w-5 h-5 mt-1.5 shrink-0', toneText)} /> {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {Signature && <Signature />}

      {demo && (
        <section className={cn('py-20 md:py-28', toneBg)}>
          <div className={cn(wrap, 'flex flex-col gap-8')}>
            <div className="flex flex-col gap-3">
              <h2 className={heading}>Try it: {demo.title.toLowerCase()}</h2>
              <p className="text-lg md:text-xl text-slate-800 dark:text-slate-200">{demo.description}</p>
            </div>
            <DemoPanel demo={demo} />
          </div>
        </section>
      )}

      <section className={cn(wrap, 'py-20 md:py-28 flex flex-col gap-10')}>
        <h2 className={heading}>How it works</h2>
        <ol className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {project.story.steps.map((step, i) => (
            <li key={step} className="flex md:flex-col gap-5">
              <span aria-hidden="true" className={cn('w-10 md:w-auto shrink-0 font-display text-6xl md:text-8xl font-bold leading-none tracking-[-0.05em]', toneText)}>{i + 1}</span>
              <span className="text-lg md:text-xl leading-relaxed text-slate-700 dark:text-slate-300">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {project.screens && (
        <section className={cn(wrap, 'pb-20 md:pb-28 min-w-0 flex flex-col gap-10')}>
          <h2 className={heading}>Screens</h2>
          <PhoneScreens screens={project.screens} title={project.title} />
        </section>
      )}

      {project.video && (
        <section className={cn(wrap, 'pb-20 md:pb-28 flex flex-col gap-10')}>
          <h2 className={heading}>Screenshots</h2>
          {gallery}
        </section>
      )}

      <section className={cn(wrap, 'pb-20 md:pb-28 grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-20')}>
        <h2 className={cn(heading, 'lg:sticky lg:top-28 self-start')}>Design decisions</h2>
        <dl>
          {project.story.decisions.map(d => (
            <div key={d.title} className="py-7 border-t border-slate-300 dark:border-slate-700">
              <dt className="text-2xl md:text-3xl font-display font-bold tracking-[-0.02em]">{d.title}</dt>
              <dd className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">{d.text}</dd>
            </div>
          ))}
          {project.story.status && (
            <div className="mt-3 p-6 rounded-2xl bg-amber-100 text-amber-950 dark:bg-amber-900/30 dark:text-amber-100">
              <dt className="text-xl font-display font-bold">Current status</dt>
              <dd className="mt-2 text-lg leading-relaxed">{project.story.status}</dd>
            </div>
          )}
        </dl>
      </section>

      <section className={cn(wrap, 'pb-20 md:pb-28 grid lg:grid-cols-[1fr_2fr] gap-6 lg:gap-20')}>
        <h2 className={heading}>Built with</h2>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {project.techStack.map(tech => (
            <li key={tech}>
              <Link
                to={`/projects?tech=${encodeURIComponent(tech)}`}
                title={`Projects using ${tech}`}
                className="text-2xl md:text-4xl font-display font-bold tracking-[-0.02em] hover:text-[var(--accent)] dark:hover:text-[var(--accent-dark)] transition-colors"
              >
                {tech}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="More projects" style={toneStyle(next.id)} className={toneBg}>
        <Link to={`/projects/${next.id}`} className="group block">
          <span className={cn(wrap, 'py-14 md:py-20 flex items-end justify-between gap-6')}>
            <span className="min-w-0 flex flex-col gap-2">
              <span className="text-lg">Next project</span>
              <span className={cn('font-display text-5xl md:text-8xl font-bold leading-[0.95] tracking-[-0.04em]', toneText)}>{next.title}</span>
            </span>
            <ArrowRight className="shrink-0 w-10 h-10 md:w-16 md:h-16 transition-transform duration-300 group-hover:translate-x-3" />
          </span>
        </Link>
        <div className={cn(wrap, 'pb-8')}>
          <Link to={`/projects/${previous.id}`} className="w-fit py-2 flex items-center gap-2 font-medium hover:underline underline-offset-4">
            <ArrowLeft className="w-5 h-5" /> Previous: {previous.title}
          </Link>
        </div>
      </nav>
    </article>
  );
}

function GitHubLink({ repo }: { repo: string }) {
  const [stats, setStats] = useState<GitHubStats | null>(null);

  useEffect(() => {
    let current = true;
    fetchGitHubStats(repo).then(result => {
      if (current) setStats(result);
    });
    return () => { current = false; };
  }, [repo]);

  return (
    <a href={`https://github.com/${repo}`} target="_blank" rel="noopener noreferrer" className={cn(lineButton, 'flex items-center gap-2')}>
      <Github className="w-5 h-5" /> View on GitHub
      {stats && stats.stars > 0 && (
        <span className="flex items-center gap-1 text-sm">
          <Star className="w-4 h-4" /> {stats.stars} <span className="sr-only">stars</span>
          <GitFork className="ml-1 w-4 h-4" /> {stats.forks} <span className="sr-only">forks</span>
        </span>
      )}
    </a>
  );
}

function CopyLink() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button type="button" onClick={copy} className="py-2 flex items-center gap-2 font-medium hover:underline underline-offset-4">
      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? 'Link copied' : 'Copy link'}
    </button>
  );
}
