import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Calendar, Check, Code2, Copy, ExternalLink, GitFork, Github, Star, Tag,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS } from '../data/projects';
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
              className="rounded-[3rem] overflow-hidden border border-slate-100 shadow-2xl dark:border-slate-800"
            >
              <img
                src={project.images[0]}
                alt={project.title}
                className="w-full"
              />
            </motion.div>

            {/* Full Description */}
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl font-bold">About the Project</h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 text-lg leading-relaxed whitespace-pre-wrap dark:text-slate-300">
                  {project.fullDescription}
                </p>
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

            {/* More screenshots */}
            {project.images.slice(1).map((img, i) => (
              <div key={img} className="rounded-[2rem] overflow-hidden border border-slate-100 shadow-lg dark:border-slate-800">
                <img src={img} alt={`${project.title} screenshot ${i + 2}`} loading="lazy" className="w-full" />
              </div>
            ))}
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
                      <span key={tech} className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-medium text-slate-600 dark:bg-slate-800 dark:border-slate-800 dark:text-slate-300">
                        {tech}
                      </span>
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
