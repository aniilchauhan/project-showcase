import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import About from '../components/About';
import Hero from '../components/Hero';
import TryDemos from '../components/TryDemos';
import Skills from '../components/Skills';

export default function Home() {
  const featuredProjects = PROJECTS.filter(p => p.isFeatured);

  return (
    <div className="flex flex-col gap-20 pb-20">
      <Hero />

      <TryDemos />

      <About />

      {/* Featured Projects */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="max-w-2xl flex flex-col gap-4">
            <h2 className="text-4xl font-bold tracking-tight">Featured projects</h2>
            <p className="text-slate-500 text-lg dark:text-slate-400">
              A few projects to start with.
            </p>
          </div>
          <Link to="/projects" className="text-primary-600 font-bold flex items-center gap-2 hover:gap-3 transition-all underline underline-offset-8">
            View All Projects
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <Skills />
    </div>
  );
}
