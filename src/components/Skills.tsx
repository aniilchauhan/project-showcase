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
    <section className="container mx-auto px-4 md:px-6 flex flex-col gap-12">
      <div className="max-w-2xl flex flex-col gap-4">
        <h2 className="text-4xl font-bold tracking-tight">Skills, and where I used them</h2>
        <p className="text-slate-500 text-lg dark:text-slate-400">Pick a skill to filter the projects.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {GROUPS.map(group => (
          <div key={group.title}>
            <h3 className="pb-3 border-b border-slate-300 font-bold dark:border-slate-700">{group.title}</h3>
            <ul>
              {group.skills.map(skill => (
                <li key={skill} className="py-4 border-b border-slate-200 dark:border-slate-800">
                  <Link to={`/projects?tech=${encodeURIComponent(skill)}`} className="font-semibold text-primary-600 hover:underline underline-offset-4 dark:text-primary-400">
                    {skill}
                  </Link>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{projectsWith(skill).map(p => p.title).join(', ')}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
