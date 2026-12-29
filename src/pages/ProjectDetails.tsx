import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Calendar, Check, Code2, Copy, ExternalLink, GitFork, Github, Star, Tag,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS } from '../data/projects';
import DemoVideo from '../components/DemoVideo';
import Gallery from '../components/Gallery';
import PhoneScreens from '../components/PhoneScreens';
import { DEMOS, DemoPanel } from '../components/demos';
import { fetchGitHubStats, type GitHubStats } from '../services/githubService';

export default function ProjectDetails() {
  const { id } = useParams();
  const [gitStats, setGitStats] = useState<GitHubStats | null>(null);
  const [copied, setCopied] = useState(false);
  
  const project = PROJECTS.find(p => p.id === id);

  useEffect(() => {
    setGitStats(null);
    if (!project?.githubRepo) return;
    let current = true;
    fetchGitHubStats(project.githubRepo).then(stats => {
      if (current) setGitStats(stats);
    });
    return () => { current = false; };
  }, [project?.githubRepo]);

  if (!project) {
    return (
      <div className="min-h-screen pt-40 flex flex-col items-center gap-6">
        <h2 className="text-3xl font-bold">Project not found</h2>
        <Link to="/projects" className="text-primary-600 font-bold hover:underline">Back to projects</Link>
      </div>
    );
  }

  const index = PROJECTS.indexOf(project);
  const previous = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const demo = DEMOS.find(d => d.id === project.id);
  const nextClass = 'min-w-0 flex flex-col gap-1 p-5 rounded-2xl border border-slate-200 bg-white hover:border-primary-500 transition-colors dark:border-slate-800 dark:bg-slate-900';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Back Button */}
        <Link
          to="/projects"
          className="w-fit flex items-center gap-2 text-slate-500 hover:text-primary-600 font-medium transition-colors mb-12 dark:text-slate-400"
        >
          <ArrowLeft className="w-5 h-5" /> Back to projects
        </Link>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Main Content */}
          <div className="flex-[1.8] min-w-0 flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-1.5 bg-primary-50 text-primary-600 rounded-full text-xs font-bold uppercase tracking-wider dark:bg-primary-900/30">
                  {project.category}
                </span>
                {project.isFeatured && (
                  <span className="px-4 py-1.5 bg-amber-50 text-amber-600 rounded-full text-xs font-bold uppercase tracking-wider dark:bg-amber-900/30">
                    Featured
                  </span>
                )}
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white">
                {project.title}
              </h1>
              <p className="text-xl text-slate-500 leading-relaxed max-w-2xl dark:text-slate-400">
                {project.shortDescription}
              </p>
            </div>

            {/* Main Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Gallery key={project.id} images={project.images} title={project.title} />
            </motion.div>

            {project.video && <DemoVideo key={project.id} src={project.video} title={project.title} />}

            {demo && (
              <section className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <h2 className="text-3xl font-bold">Try it: {demo.title.toLowerCase()}</h2>
                  <p className="text-slate-600 text-lg dark:text-slate-300">{demo.description}</p>
                </div>
                <DemoPanel key={demo.id} demo={demo} />
              </section>
            )}

            {/* Full Description */}
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl font-bold">About the Project</h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 text-lg leading-relaxed whitespace-pre-wrap dark:text-slate-300">
                  {project.fullDescription}
                </p>
                <p className="mt-4 text-slate-600 text-lg leading-relaxed dark:text-slate-300">{project.story.problem}</p>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <h2 className="text-3xl font-bold">Highlights</h2>
              <ul className="flex flex-col gap-4">
                {project.highlights.map(item => (
                  <li key={item} className="flex gap-3 text-slate-600 text-lg leading-relaxed dark:text-slate-300">
                    <Check className="w-5 h-5 mt-1.5 shrink-0 text-primary-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {project.screens && (
              <section className="min-w-0 flex flex-col gap-6">
                <h2 className="text-3xl font-bold">Screens</h2>
                <PhoneScreens key={project.id} screens={project.screens} title={project.title} />
              </section>
            )}

            <section className="flex flex-col gap-6">
              <h2 className="text-3xl font-bold">How it works</h2>
              <ol className="flex flex-col gap-5">
                {project.story.steps.map((step, i) => (
                  <li key={step} className="flex gap-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                    <span aria-hidden="true" className="shrink-0 w-9 h-9 rounded-full bg-primary-600 text-white text-base font-bold flex items-center justify-center">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </section>

            <section className="flex flex-col gap-6">
              <h2 className="text-3xl font-bold">Design decisions</h2>
              <dl className="flex flex-col">
                {project.story.decisions.map(d => (
                  <div key={d.title} className="py-6 border-t border-slate-200 dark:border-slate-800">
                    <dt className="text-xl font-bold">{d.title}</dt>
                    <dd className="mt-2 text-lg leading-relaxed text-slate-600 dark:text-slate-300">{d.text}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {project.story.status && (
              <section className="flex flex-col gap-3 p-6 rounded-2xl bg-amber-50 text-amber-950 dark:bg-amber-900/20 dark:text-amber-100">
                <h2 className="text-xl font-bold text-inherit">Current status</h2>
                <p className="leading-relaxed">{project.story.status}</p>
              </section>
            )}

            {/* Previous and next project */}
            <nav aria-label="More projects" className="grid grid-cols-2 gap-4 pt-10 border-t border-slate-200 dark:border-slate-800">
              <Link to={`/projects/${previous.id}`} className={nextClass}>
                <span className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><ArrowLeft className="w-4 h-4" /> Previous</span>
                <span className="font-bold">{previous.title}</span>
              </Link>
              <Link to={`/projects/${next.id}`} className={`${nextClass} items-end text-right`}>
                <span className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">Next <ArrowRight className="w-4 h-4" /></span>
                <span className="font-bold">{next.title}</span>
              </Link>
            </nav>
          </div>

          {/* Sidebar */}
          <div className="flex-1 flex flex-col gap-8">
            {/* Actions Card */}
            <div className="p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-xl shadow-slate-200/40 flex flex-col gap-6 sticky top-32 dark:bg-slate-900 dark:border-slate-800 dark:shadow-none">
              <div className="flex flex-col gap-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-5 bg-primary-600 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-primary-700 transition-all active:scale-[0.98]"
                  >
                    Open project <ExternalLink className="w-5 h-5" />
                  </a>
                )}
                {project.githubRepo && (
                  <a
                    href={`https://github.com/${project.githubRepo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all active:scale-[0.98] dark:bg-primary-600 dark:hover:bg-primary-700"
                  >
                    View on GitHub <Github className="w-5 h-5" />
                  </a>
                )}
                <Link
                  to="/contact"
                  className="w-full py-5 bg-slate-50 text-slate-900 border border-slate-200 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-100 transition-all dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                >
                  Ask about this project <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              {/* GitHub Stats */}
              {gitStats && gitStats.stars > 0 && (
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-4">
                  <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <Github className="w-4 h-4" /> GitHub
                  </h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl flex items-center gap-3">
                      <Star className="w-4 h-4 text-amber-500" />
                      <span className="font-bold dark:text-white">{gitStats.stars}</span>
                    </div>
                    <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl flex items-center gap-3">
                      <GitFork className="w-4 h-4 text-blue-500" />
                      <span className="font-bold dark:text-white">{gitStats.forks}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="h-px bg-slate-100 dark:bg-slate-800 w-full" />

              {/* Project Stats */}
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center dark:bg-slate-800">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Last updated</p>
                    <p className="text-slate-900 font-semibold dark:text-white">{new Date(project.updatedAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-slate-400" />
                    <span className="text-sm font-bold text-slate-900 dark:text-white">Tech Stack</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map(tech => (
                      <Link
                        key={tech}
                        to={`/projects?tech=${encodeURIComponent(tech)}`}
                        title={`Projects using ${tech}`}
                        className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-600 hover:border-primary-500 hover:text-primary-600 transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:text-primary-300"
                      >
                        {tech}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <Tag className="w-5 h-5 text-slate-400" />
                    <span className="text-sm font-bold text-slate-900 dark:text-white">Tags</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs text-slate-500 font-medium dark:text-slate-400">#{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="h-px bg-slate-100 w-full dark:bg-slate-800" />

                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Share Project</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleCopy}
                      aria-label="Copy link"
                      className="p-3 bg-slate-50 text-slate-400 hover:text-primary-600 rounded-xl transition-all relative dark:bg-slate-800"
                    >
                      {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
