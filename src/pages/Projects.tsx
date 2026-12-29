import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORIES, PROJECTS } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import { cn } from '../lib/utils';
import { Category } from '../types';

// Technologies used in more than one project, most used first.
const TECH = [...new Set(PROJECTS.flatMap(p => p.techStack))]
  .map(name => ({ name, count: PROJECTS.filter(p => p.techStack.includes(name)).length }))
  .filter(t => t.count > 1)
  .sort((a, b) => b.count - a.count);

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const activeCategory = CATEGORIES.find(c => c === searchParams.get('category')) ?? 'All';
  const activeTech = PROJECTS.flatMap(p => p.techStack).find(t => t === searchParams.get('tech'));
  const setParam = (name: 'category' | 'tech', value: string | null) =>
    setSearchParams(prev => {
      const params = new URLSearchParams(prev);
      if (value) params.set(name, value);
      else params.delete(name);
      return params;
    }, { replace: true });
  const setActiveCategory = (category: Category | 'All') =>
    setParam('category', category === 'All' ? null : category);
  // A link from a project page can pick a technology that only one project uses.
  const techOptions = activeTech && !TECH.some(t => t.name === activeTech)
    ? [...TECH, { name: activeTech, count: 1 }]
    : TECH;

  const filteredProjects = PROJECTS.filter(project => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch = 
      [project.title, ...project.tags, ...project.techStack].some(text => text.toLowerCase().includes(query));
    
    const matchesCategory = activeCategory === 'All' || project.category === activeCategory;

    const matchesTech = !activeTech || project.techStack.includes(activeTech);

    return matchesSearch && matchesCategory && matchesTech;
  });

  return (
    <div className="min-h-screen pt-28 pb-20 container mx-auto px-4 md:px-6">
      {/* Header */}
      <div className="flex flex-col gap-6 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Projects</h1>
        <p className="text-slate-500 text-lg max-w-2xl dark:text-slate-400">
          Web apps, mobile apps and AI tools I have built.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col lg:flex-row gap-6 mb-6">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary-600 transition-colors" />
          <input
            type="text"
            aria-label="Search projects"
            placeholder="Search by name or technology..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all shadow-sm dark:bg-slate-900 dark:border-slate-700"
          />
        </div>

        <div className="flex bg-white p-1.5 border border-slate-200 rounded-2xl overflow-x-auto no-scrollbar shadow-sm dark:bg-slate-900 dark:border-slate-700">
          <button
            onClick={() => setActiveCategory('All')}
            className={cn(
              "px-6 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all",
              activeCategory === 'All' ? "bg-primary-600 text-white shadow-lg shadow-primary-200 dark:shadow-none" : "text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800"
            )}
          >
            All Projects
          </button>
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-6 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all",
                activeCategory === category ? "bg-primary-600 text-white shadow-lg shadow-primary-200 dark:shadow-none" : "text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div role="group" aria-label="Filter by technology" className="flex flex-wrap gap-2 mb-6">
        {techOptions.map(({ name, count }) => (
          <button
            key={name}
            onClick={() => setParam('tech', activeTech === name ? null : name)}
            aria-pressed={activeTech === name}
            className={cn(
              'px-4 py-2 rounded-full border text-sm font-medium transition-colors',
              activeTech === name
                ? 'bg-primary-600 border-primary-600 text-white'
                : 'bg-white border-slate-200 text-slate-600 hover:border-primary-400 hover:text-primary-600 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:text-primary-300'
            )}
          >
            {name} <span className="opacity-70">{count}</span>
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mb-8 text-sm text-slate-500 dark:text-slate-400">
        {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
      </p>

      {/* Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProjects.map((project) => (
              <motion.div key={project.id} layout exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.25 }}>
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="py-20 text-center flex flex-col items-center gap-6">
          <div className="p-6 bg-slate-100 rounded-full dark:bg-slate-800">
            <Search className="w-10 h-10 text-slate-300" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">No projects found</h3>
            <p className="text-slate-500 mt-2 dark:text-slate-400">Try adjusting your filters or search query.</p>
          </div>
          <button
            onClick={() => { setSearchQuery(''); setSearchParams({}, { replace: true }); }}
            className="text-primary-600 font-bold underline underline-offset-4"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
