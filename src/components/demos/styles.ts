import { cn } from '../../lib/utils';

export const inputClass =
  'w-full px-4 py-3 bg-white border border-slate-300 rounded-2xl text-base font-normal focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 dark:bg-slate-950 dark:border-slate-700';

export const chipClass = (active: boolean) =>
  cn(
    'px-4 py-2 rounded-xl border text-sm text-left font-medium transition-colors',
    active
      ? 'bg-primary-600 border-primary-600 text-white'
      : 'bg-white border-slate-200 text-slate-600 hover:border-primary-400 hover:text-primary-600 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:text-primary-400',
  );
