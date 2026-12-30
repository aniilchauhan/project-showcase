import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';

// Names must match the techStack entries in data/projects.ts.
const GROUPS: { title: string; skills: string[] }[] = [
  { title: 'Web', skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { title: 'Mobile', skills: ['React Native', 'Expo', 'Kotlin', 'Jetpack Compose'] },
  { title: 'Backend and real time', skills: ['Node.js', 'Python', 'MongoDB', 'Socket.IO', 'WebRTC'] },
  { title: 'AI and media', skills: ['Gemini', 'FFmpeg'] },
];

const projectsWith = (skill: string) => PROJECTS.filter(p => p.techStack.includes(skill));

export default function Skills() {
  return (
    <section className="container mx-auto px-4 md:px-6">
      <h2 className="text-4xl md:text-6xl font-bold tracking-[-0.03em]">Skills, and where I used them</h2>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">Pick a skill to see its projects. The number shows how many there are.</p>
      <dl className="mt-10 border-t border-slate-300 dark:border-slate-700">
        {GROUPS.map(group => (
          <div key={group.title} className="py-6 md:py-8 grid md:grid-cols-[14rem_1fr] gap-x-10 gap-y-3 border-b border-slate-300 dark:border-slate-700">
            <dt className="pt-1.5 font-bold text-slate-600 dark:text-slate-300">{group.title}</dt>
            <dd className="flex flex-wrap gap-x-7 md:gap-x-10 gap-y-2">
              {group.skills.map(skill => {
                const used = projectsWith(skill);
                return (
                  <Link
                    key={skill}
                    to={`/projects?tech=${encodeURIComponent(skill)}`}
                    title={used.map(p => p.title).join(', ')}
                    aria-label={`${skill}, ${used.length} ${used.length === 1 ? 'project' : 'projects'}`}
                    className="text-2xl md:text-4xl font-display font-bold tracking-[-0.02em] hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    {skill}<sup className="ml-1 text-sm md:text-base font-medium tracking-normal text-primary-600 dark:text-primary-400">{used.length}</sup>
                  </Link>
                );
              })}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
