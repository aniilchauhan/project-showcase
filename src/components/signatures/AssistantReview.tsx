import React, { useState } from 'react';
import { ArrowRight, Check, Undo2 } from 'lucide-react';
import { cn } from '../../lib/utils';

const CHANGES = [
  { field: 'Project name', before: 'Untitled video', after: 'Garden lessons' },
  {
    field: 'Chapter 1',
    before: 'Water the plants every morning and keep them near a window.',
    after: 'Water the seedlings every morning and keep them near a window.',
  },
  { field: 'Captions', before: 'Off', after: 'On' },
];

/** A sample of Storyloom's studio assistant: it proposes, and the person picks what to apply. */
export default function AssistantReview() {
  const [picked, setPicked] = useState(CHANGES.map(() => true));
  const [applied, setApplied] = useState(false);
  const count = picked.filter(Boolean).length;

  return (
    <section className="relative bg-[#1c1512] py-24 md:py-32 text-[#f7ebe2]">
      <FilmEdge className="top-4" />
      <div className="container mx-auto px-4 md:px-6 flex flex-col gap-10 md:gap-14">
        <div className="max-w-3xl flex flex-col gap-4">
          <h2 className="text-4xl md:text-6xl font-bold leading-none tracking-[-0.03em] text-[#f7ebe2]">
            Nothing changes until you say so
          </h2>
          <p className="text-lg md:text-xl leading-relaxed text-[#d9c4b6]">
            Storyloom's assistant shows every edit before it makes it. Untick the ones you do not want, then apply the
            rest. This is a small sample of that step.
          </p>
        </div>

        <div className="grid lg:grid-cols-[3fr_2fr] gap-6 items-start">
          <div className="min-w-0 rounded-3xl bg-[#2b211c] p-5 md:p-8">
            <h3 className="pb-4 text-xl font-bold text-[#f7ebe2]">Proposed changes</h3>
            <ul>
              {CHANGES.map((change, i) => (
                <li key={change.field} className="border-t border-[#54443a]">
                  <label className={cn('py-5 flex gap-4 transition-opacity', applied ? 'cursor-default' : 'cursor-pointer', !picked[i] && 'opacity-60')}>
                    <input
                      type="checkbox"
                      checked={picked[i]}
                      disabled={applied}
                      onChange={() => setPicked(all => all.map((on, j) => (j === i ? !on : on)))}
                      className="mt-1 w-5 h-5 shrink-0 accent-[#f3a287]"
                    />
                    <span className="min-w-0 flex flex-col gap-1.5">
                      <span className="font-bold">{change.field}</span>
                      <del className="text-[#d9c4b6] decoration-[#f3a287]"><span className="sr-only">Before: </span>{change.before}</del>
                      <ins className="no-underline"><span className="sr-only">After: </span>{change.after}</ins>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
            {applied ? (
              <button type="button" onClick={() => setApplied(false)} className="mt-3 px-6 py-3 rounded-full border-2 border-[#f3a287] font-bold flex items-center gap-2 hover:bg-[#f3a287] hover:text-[#1c1512] transition-colors">
                <Undo2 className="w-5 h-5" /> Undo these changes
              </button>
            ) : (
              <button type="button" disabled={count === 0} onClick={() => setApplied(true)} className="mt-3 px-6 py-3 rounded-full bg-[#f3a287] text-[#1c1512] font-bold flex items-center gap-2 hover:bg-[#ffc0aa] transition-colors disabled:opacity-50 disabled:pointer-events-none">
                Apply selected changes <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="min-w-0 rounded-3xl bg-[#f7ebe2] p-5 md:p-8 text-[#1c1512]">
            <h3 className="pb-4 text-xl font-bold text-[#1c1512]">Your project</h3>
            <dl>
              {CHANGES.map((change, i) => {
                const changed = applied && picked[i];
                return (
                  <div key={change.field} className="py-4 border-t border-[#d9c4b6]">
                    <dt className="flex items-center gap-2 text-sm font-medium text-[#6b5144]">
                      {change.field} {changed && <span className="flex items-center gap-1 text-[#9a2f14]"><Check className="w-4 h-4" /> Changed</span>}
                    </dt>
                    <dd className="mt-1 text-lg font-medium">{changed ? change.after : change.before}</dd>
                  </div>
                );
              })}
            </dl>
            <p role="status" className="pt-4 border-t border-[#d9c4b6] text-[#6b5144]">
              {applied ? `${count} of ${CHANGES.length} changes applied.` : 'No changes yet.'}
            </p>
          </div>
        </div>
      </div>
      <FilmEdge className="bottom-4" />
    </section>
  );
}

/** The row of holes along the edge of a film strip. */
function FilmEdge({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('absolute inset-x-0 h-5 bg-[repeating-linear-gradient(90deg,#4a3830_0_1.75rem,transparent_1.75rem_3.25rem)]', className)}
    />
  );
}
