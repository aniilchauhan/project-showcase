import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Folder, Home, Moon, Rocket, Search, Send, type LucideIcon, User } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { useTheme } from '../hooks/useTheme';
import { cn } from '../lib/utils';

interface Command {
  id: string;
  label: string;
  hint: string;
  keywords: string;
  icon: LucideIcon;
  run: () => void;
}

/** Quick search, opened from the navbar or with Ctrl/Cmd + K. */
export default function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();
  const { toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!dialogRef.current?.open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onOpenChange]);

  // Runs before paint so that keys typed right after the shortcut reach the search box.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setQuery('');
      setActive(0);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const commands: Command[] = [
    ...PROJECTS.map(p => ({
      id: p.id,
      label: p.title,
      hint: p.category,
      keywords: [...p.tags, ...p.techStack].join(' '),
      icon: Folder,
      run: () => navigate(`/projects/${p.id}`),
    })),
    { id: 'home', label: 'Home', hint: 'Page', keywords: 'start', icon: Home, run: () => navigate('/') },
    { id: 'projects', label: 'All projects', hint: 'Page', keywords: 'work list', icon: Rocket, run: () => navigate('/projects') },
    { id: 'about', label: 'About me', hint: 'Page', keywords: 'experience anil', icon: User, run: () => navigate('/#about') },
    { id: 'contact', label: 'Contact', hint: 'Page', keywords: 'message email hire', icon: Send, run: () => navigate('/contact') },
    { id: 'theme', label: 'Switch theme', hint: 'Action', keywords: 'dark light mode', icon: Moon, run: toggleTheme },
  ];

  const q = query.trim().toLowerCase();
  const results = commands.filter(c => `${c.label} ${c.hint} ${c.keywords}`.toLowerCase().includes(q));

  const choose = (command: Command | undefined) => {
    if (!command) return;
    onOpenChange(false);
    command.run();
  };

  const move = (index: number) => {
    setActive(index);
    document.getElementById(`command-${results[index]?.id}`)?.scrollIntoView({ block: 'nearest' });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!results.length || e.nativeEvent.isComposing) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      move((active + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      move((active - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(results[active]);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Quick search"
      onCancel={() => onOpenChange(false)}
      // The close event arrives late: ignore it if the dialog has been opened again.
      onClose={e => { if (!e.currentTarget.open) onOpenChange(false); }}
      onClick={e => { if (e.target === e.currentTarget) onOpenChange(false); }}
      className="m-auto mt-[12vh] w-[calc(100%-2rem)] max-w-xl rounded-3xl bg-white text-slate-900 shadow-2xl backdrop:bg-slate-950/60 dark:bg-slate-900 dark:text-white"
    >
      <div className="flex items-center gap-3 px-5 border-b border-slate-200 dark:border-slate-800">
        <Search className="w-5 h-5 shrink-0 text-slate-400" />
        <input
          autoFocus
          role="combobox"
          aria-expanded="true"
          aria-controls="command-list"
          aria-activedescendant={results[active] ? `command-${results[active].id}` : undefined}
          aria-label="Find a project or page"
          placeholder="Search projects, technologies, pages"
          value={query}
          onChange={e => { setQuery(e.target.value); setActive(0); }}
          onKeyDown={onKeyDown}
          className="min-w-0 flex-1 py-5 bg-transparent text-base outline-none"
        />
        <button type="button" onClick={() => onOpenChange(false)} className="text-sm font-medium text-slate-500 hover:text-primary-600 dark:text-slate-400">
          Close
        </button>
      </div>
      <ul id="command-list" role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto p-2">
        {results.map((c, i) => (
          <li
            key={c.id}
            id={`command-${c.id}`}
            role="option"
            aria-selected={i === active}
            onClick={() => choose(c)}
            onPointerMove={() => setActive(i)}
            className={cn('flex items-center gap-3 px-4 py-3 rounded-2xl cursor-pointer', i === active && 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-200')}
          >
            <c.icon className="w-5 h-5 shrink-0 opacity-70" />
            <span className="flex-1 font-medium">{c.label}</span>
            <span className="text-sm text-slate-500 dark:text-slate-400">{c.hint}</span>
          </li>
        ))}
      </ul>
      {results.length === 0 && <p className="px-6 pb-8 pt-4 text-slate-500 dark:text-slate-400">Nothing found for “{query}”.</p>}
    </dialog>
  );
}
