import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { PROJECTS } from '../../data/projects';

const linkClass = 'inline-block py-1.5 hover:underline underline-offset-4';

export default function Footer() {
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();

  return (
    <footer className="bg-primary-600 text-white overflow-hidden dark:bg-primary-900">
      <div className="container mx-auto px-4 md:px-6 pt-16 md:pt-24">
        {pathname !== '/contact' && (
          <div className="pb-14 md:pb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h2 className="text-white text-5xl md:text-7xl font-bold leading-none tracking-[-0.03em] text-balance max-w-3xl">
              Have something in mind?
            </h2>
            <Link to="/contact" className="shrink-0 w-fit px-8 py-5 rounded-full bg-white text-primary-700 text-lg font-bold hover:bg-amber-300 hover:text-slate-950 transition-colors">
              Send me a message
            </Link>
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-10 border-t border-white/30 pt-10">
          <nav aria-label="Projects" className="col-span-2 lg:col-span-1">
            <h3 className="text-white mb-3 font-bold">Projects</h3>
            <ul className="grid grid-cols-2 gap-x-6 max-w-md">
              {PROJECTS.map(p => (
                <li key={p.id}><Link to={`/projects/${p.id}`} className={linkClass}>{p.title}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Pages">
            <h3 className="text-white mb-3 font-bold">Pages</h3>
            <ul>
              <li><Link to="/" className={linkClass}>Home</Link></li>
              <li><Link to="/#about" className={linkClass}>About me</Link></li>
              <li><Link to="/projects" className={linkClass}>All projects</Link></li>
              <li><Link to="/contact" className={linkClass}>Contact</Link></li>
            </ul>
          </nav>
          <div>
            <h3 className="text-white mb-3 font-bold">Elsewhere</h3>
            <a href="https://github.com/aniilchauhan" target="_blank" rel="noopener noreferrer" className={`${linkClass} !inline-flex items-center gap-1`}>
              GitHub <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Anil Chauhan</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })}
            className="flex items-center gap-2 py-2 font-semibold hover:underline underline-offset-4"
          >
            Back to top <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <p aria-hidden="true" className="mt-6 -mb-[0.2em] text-center whitespace-nowrap font-display font-bold leading-none tracking-[-0.05em] text-[14.5vw] text-white/15 select-none">
        Anil Chauhan
      </p>
    </footer>
  );
}
