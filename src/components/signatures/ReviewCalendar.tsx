import React, { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { cn } from '../../lib/utils';

const REVIEW_DAYS = [1, 7, 30];
const LAST_DAY = REVIEW_DAYS[REVIEW_DAYS.length - 1];
const DAYS = Array.from({ length: LAST_DAY + 1 }, (_, day) => day);
const OPTIONS = ['5 m', '7 m', '12 m'];
const ANSWER = '5 m';

interface Progress {
  today: number;
  /** Day the question should come back, or null once all reviews are done. */
  due: number | null;
  /** Days with a right answer that counted. */
  passed: number[];
  note: string;
}

const START: Progress = { today: 0, due: 0, passed: [], note: 'You have just met this question for the first time.' };

/** Edu Pulse's rule: a right answer moves on only on its review day, and a wrong one comes back today. */
const answer = (progress: Progress, right: boolean): Progress => {
  const { today, due, passed } = progress;
  if (!right) return { ...progress, due: today, note: 'Not quite. The question stays with you today.' };
  if (due === null) return progress;
  if (today < due) return { ...progress, note: `Right, but it is early. The review is still on day ${due}.` };
  const next = REVIEW_DAYS.find(day => day > today) ?? null;
  return {
    ...progress,
    due: next,
    passed: [...passed, today],
    note: next === null ? 'Right. That was the last review, so this question is done.' : `Right. The question comes back on day ${next}.`,
  };
};

export default function ReviewCalendar() {
  const [progress, setProgress] = useState(START);
  const { today, due, passed, note } = progress;
  const done = due === null;
  const goTo = (day: number) =>
    setProgress(p => ({ ...p, today: day, note: day === p.due ? `Day ${day}. The question is back.` : `Day ${day}. No review today.` }));

  return (
    <section className="py-20 md:py-28 bg-[#fbfaf1] bg-[linear-gradient(#14613f1a_1px,transparent_1px),linear-gradient(90deg,#14613f1a_1px,transparent_1px)] bg-[size:2rem_2rem] dark:bg-[#071a11] dark:bg-[linear-gradient(#7fd3a61a_1px,transparent_1px),linear-gradient(90deg,#7fd3a61a_1px,transparent_1px)]">
      <div className="container mx-auto px-4 md:px-6 flex flex-col gap-10 md:gap-14">
        <div className="max-w-3xl flex flex-col gap-4">
          <h2 className="text-4xl md:text-6xl font-bold leading-none tracking-[-0.03em]">One question, three more visits</h2>
          <p className="text-lg md:text-xl leading-relaxed text-slate-700 dark:text-slate-200">
            Edu Pulse brings a question back on days 1, 7 and 30. Answering early does not skip a visit. Live through
            the month here.
          </p>
        </div>

        <div className="p-5 md:p-10 rounded-3xl bg-white border-2 border-[#14613f] dark:bg-[#0b2419] dark:border-[#7fd3a6]">
          <ol aria-label="The month, day by day" className="grid grid-cols-[repeat(31,minmax(0,1fr))] gap-[2px] md:gap-1">
            {DAYS.map(day => (
              <li key={day} className="flex flex-col gap-2">
                <span
                  className={cn(
                    'block h-10 md:h-14 rounded-sm md:rounded-md transition-colors',
                    passed.includes(day) ? 'bg-[#14613f] dark:bg-[#7fd3a6]' : day === due ? 'bg-[#f0a43a]' : 'bg-[#d9ebd8] dark:bg-[#1d4632]',
                    day === today && 'outline-3 outline-offset-2 outline-slate-950 dark:outline-white',
                  )}
                />
                <span className={cn('text-sm font-bold flex justify-center whitespace-nowrap', day !== 0 && !REVIEW_DAYS.includes(day) && 'sr-only')}>{day}</span>
                <span className="sr-only">
                  {[day === today && 'today', passed.includes(day) && 'answered', day === due && 'review due'].filter(Boolean).join(', ')}
                </span>
              </li>
            ))}
          </ol>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700 dark:text-slate-200" aria-hidden="true">
            <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-sm outline-2 outline-slate-950 dark:outline-white" /> Today</li>
            <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-sm bg-[#14613f] dark:bg-[#7fd3a6]" /> Answered</li>
            <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-sm bg-[#f0a43a]" /> Next review</li>
          </ul>

          <div className="mt-8 pt-8 border-t-2 border-[#d9ebd8] dark:border-[#1d4632] grid lg:grid-cols-2 gap-8 lg:gap-14">
            <fieldset disabled={done} className="min-w-0">
              <legend className="text-xl md:text-2xl font-display font-bold leading-snug">
                A ladder's foot is 3 m from a wall and its top reaches 4 m up. How long is the ladder?
              </legend>
              <div className="mt-5 flex flex-wrap gap-3">
                {OPTIONS.map(option => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setProgress(p => answer(p, option === ANSWER))}
                    className="px-6 py-3 rounded-full border-2 border-[#14613f] font-bold text-[#14613f] hover:bg-[#14613f] hover:text-white transition-colors disabled:opacity-50 disabled:pointer-events-none dark:border-[#7fd3a6] dark:text-[#7fd3a6] dark:hover:bg-[#7fd3a6] dark:hover:text-[#071a11]"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-col items-start gap-5">
              <p role="status" className="text-xl md:text-2xl leading-snug lg:min-h-16">{note}</p>
              <div className="flex flex-wrap gap-3">
                {done ? (
                  <button type="button" onClick={() => setProgress(START)} className={goClass}><RotateCcw className="w-5 h-5" /> Start again</button>
                ) : due > today && (
                  <>
                    <button type="button" onClick={() => goTo(due)} className={goClass}>Go to day {due} <ArrowRight className="w-5 h-5" /></button>
                    {due > today + 1 && (
                      <button type="button" onClick={() => goTo(today + 1)} className="px-3 py-3 font-bold underline underline-offset-4">Only one day</button>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const goClass =
  'px-6 py-3 rounded-full bg-[#14613f] text-white font-bold flex items-center gap-2 hover:bg-[#0d4a2f] transition-colors dark:bg-[#7fd3a6] dark:text-[#071a11] dark:hover:bg-[#a5e6c3]';
