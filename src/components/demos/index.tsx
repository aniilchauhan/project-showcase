import React, { lazy, Suspense } from 'react';

export interface Demo {
  /** The project this demo belongs to. */
  id: string;
  title: string;
  description: string;
  Component: React.ComponentType;
}

export const DEMOS: Demo[] = [
  {
    id: 'shopvoice',
    title: 'Read a grocery order',
    description: 'Type an order the way people say it. Anything unclear is marked, never guessed.',
    Component: lazy(() => import('./OrderDemo')),
  },
  {
    id: 'invoice-chaser',
    title: 'Write a payment reminder',
    description: 'Move the slider and the message changes with how late the bill is.',
    Component: lazy(() => import('./ReminderDemo')),
  },
  {
    id: 'our-little-world',
    title: 'Send a private message',
    description: 'Type on one phone and read it on the other. The text is encrypted in between.',
    Component: lazy(() => import('./ChatDemo')),
  },
];

export function DemoPanel({ demo }: { demo: Demo }) {
  return (
    <div className="p-6 md:p-10 rounded-[2rem] bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800">
      <Suspense fallback={<p className="min-h-72 text-slate-500 dark:text-slate-400">Loading demo…</p>}>
        <demo.Component />
      </Suspense>
      <p className="mt-8 pt-5 border-t border-slate-200 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        This is a small sample, not the full app. It runs in your browser and sends nothing.
      </p>
    </div>
  );
}
