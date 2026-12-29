import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Github } from 'lucide-react';
import { CATEGORIES } from '../../data/projects';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 md:py-20 transition-colors">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2 group w-fit">
              <div className="p-2 bg-primary-600 rounded-xl group-hover:rotate-12 transition-transform duration-300">
                <Code2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
                Anil Chauhan
              </span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              I build web apps, mobile apps and AI tools.
            </p>
            <a
              href="https://github.com/aniilchauhan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-fit p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/30 rounded-lg transition-all"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-6">Projects</h4>
            <ul className="flex flex-col gap-4">
              <li>
                <Link to="/projects" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors">All projects</Link>
              </li>
              {CATEGORIES.map(category => (
                <li key={category}>
                  <Link to={`/projects?category=${encodeURIComponent(category)}`} className="text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors">{category}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-6">Contact</h4>
            <Link to="/contact" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors">Send a message</Link>
          </div>
        </div>

        <p className="mt-16 pt-8 border-t border-slate-100 dark:border-slate-800 text-slate-400 text-sm">
          © {currentYear} Anil Chauhan
        </p>
      </div>
    </footer>
  );
}
