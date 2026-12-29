import React from 'react';
import { Smartphone, Sparkles, Monitor } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import Hero from '../components/Hero';
import TryDemos from '../components/TryDemos';
import Skills from '../components/Skills';

export default function Home() {
  const featuredProjects = PROJECTS.filter(p => p.isFeatured);

  return (
    <div className="flex flex-col gap-20 pb-20">
      <Hero />

      <TryDemos />

      {/* What I build */}
      <section className="bg-slate-900 py-20 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/10 blur-[100px] rounded-full" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: Monitor,
                title: 'Web apps',
                desc: 'Browser tools and learning sites built with React and Next.js.'
              },
              {
                icon: Smartphone,
                title: 'Mobile apps',
                desc: 'Android and cross-platform apps built with React Native, Expo and Kotlin.'
              },
              {
                icon: Sparkles,
                title: 'AI tools',
                desc: 'AI that drafts and suggests, while people make the final decision.'
              },
            ].map((feature, i) => (
              <div key={i} className="flex flex-col gap-4">
                <div className="w-12 h-12 bg-primary-600/20 text-primary-400 rounded-xl flex items-center justify-center">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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

      {/* CTA Section */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="bg-primary-600 rounded-[3rem] p-10 md:p-20 text-center flex flex-col items-center gap-8 relative overflow-hidden shadow-2xl shadow-primary-200 dark:shadow-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_40%)]" />
          <h2 className="text-4xl md:text-6xl font-bold text-white max-w-2xl leading-tight">
            Have something in mind?
          </h2>
          <p className="text-primary-100 text-lg max-w-xl">
            Tell me about your project and I’ll get back to you.
          </p>
          <Link
            to="/contact"
            className="px-10 py-5 bg-white text-primary-600 rounded-2xl font-bold text-lg shadow-xl hover:scale-105 active:scale-95 transition-all"
          >
            Send a message
          </Link>
        </div>
      </section>
    </div>
  );
}
