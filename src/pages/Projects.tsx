import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORIES, PROJECTS } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import { cn } from '../lib/utils';
import { Category } from '../types';

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const activeCategory = CATEGORIES.find(c => c === searchParams.get('category')) ?? 'All';
  const setActiveCategory = (category: Category | 'All') =>
    setSearchParams(category === 'All' ? {} : { category });

  const filteredProjects = PROJECTS.filter(project => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch = 
      [project.title, ...project.tags, ...project.techStack].some(text => text.toLowerCase().includes(query));
    
    const matchesCategory = activeCategory === 'All' || project.category === activeCategory;

    return matchesSearch && matchesCategory;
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
      <div className="flex flex-col lg:flex-row gap-6 mb-12">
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

      {/* Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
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
            onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
            className="text-primary-600 font-bold underline underline-offset-4"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
