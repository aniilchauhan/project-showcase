import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useMotionTemplate, useReducedMotion, useSpring } from 'motion/react';
import { Project } from '../types';
import { DEMOS } from './demos';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const tiltX = useSpring(0, { stiffness: 200, damping: 20 });
  const tiltY = useSpring(0, { stiffness: 200, damping: 20 });
  const transform = useMotionTemplate`perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  const hasDemo = DEMOS.some(d => d.id === project.id);

  // Lean towards the pointer. Touch and reduced-motion users get a still card.
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    tiltY.set(((e.clientX - box.left) / box.width - 0.5) * 8);
    tiltX.set(((e.clientY - box.top) / box.height - 0.5) * -8);
  };
  const onPointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <motion.div style={{ transform }}>
      <Link 
        to={`/projects/${project.id}`}
        className="block bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl hover:shadow-primary-100 dark:hover:shadow-none transition-all duration-500"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <img 
            src={project.images[0]}
            alt={project.title}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
            <span className="text-white font-bold flex items-center gap-2">
              View Project Details <ArrowRight className="w-5 h-5" />
            </span>
          </div>
          <div className="absolute top-6 right-6">
            <span className="px-4 py-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-800 dark:text-slate-200 shadow-lg">
              {project.category}
            </span>
          </div>
          {hasDemo && (
            <span className="absolute top-6 left-6 px-4 py-2 bg-primary-600 text-white rounded-full text-xs font-bold shadow-lg">
              Try the demo
            </span>
          )}
        </div>
        
        <div className="p-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.techStack.slice(0, 3).map(tech => (
              <span key={tech} className="px-3 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-lg text-[10px] font-bold uppercase tracking-wider">
                {tech}
              </span>
            ))}
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary-600 transition-colors">
            {project.title}
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2 leading-relaxed">
            {project.shortDescription}
          </p>
        </div>
      </Link>
      </motion.div>
    </motion.div>
  );
}
