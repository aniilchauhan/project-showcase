import React, { useState } from 'react';
import { Check, CircleAlert } from 'lucide-react';
import { ITEMS, readOrder } from './orderParser';
import { chipClass, inputClass } from './styles';

const EXAMPLES = [
  'aadha kilo kaanda, dedh kilo batata, tamatar',
  'do kilo chawal aur 500 gram cheeni',
  'dhai litre doodh, ek kilo paneer',
];

const rupees = (n: number) => n.toLocaleString('en-IN', { style: 'currency', currency: 'INR' });

export default function OrderDemo() {
  const [text, setText] = useState(EXAMPLES[0]);
  const lines = readOrder(text);
  const total = lines.reduce((sum, line) => sum + (line.amount ?? 0), 0);
  const toCheck = lines.filter(line => line.problem).length;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="min-w-0 flex flex-col gap-4">
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Type a grocery order in Hinglish
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            rows={3}
            maxLength={300}
            className={inputClass}
          />
        </label>
        <div className="flex flex-col gap-2">
          <span className="text-sm text-slate-500 dark:text-slate-400">Or try one of these</span>
          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map(example => (
              <button key={example} type="button" onClick={() => setText(example)} aria-pressed={text === example} className={chipClass(text === example)}>
                {example}
              </button>
            ))}
          </div>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Knows {ITEMS.map(item => item.name.toLowerCase()).join(', ')}. Prices are samples.
        </p>
      </div>

      <div className="min-w-0 flex flex-col gap-3" aria-live="polite">
        {lines.length === 0 && <p className="text-slate-500 dark:text-slate-400">The order will show up here.</p>}
        <ul className="flex flex-col gap-3">
          {lines.map((line, i) => (
            <li key={i} className="flex items-start gap-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
              {line.problem
                ? <CircleAlert className="w-5 h-5 mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
                : <Check className="w-5 h-5 mt-0.5 shrink-0 text-green-600 dark:text-green-400" />}
              <div className="min-w-0 flex-1">
                <p className="font-semibold break-words">
                  {line.item ?? line.text}
                  {line.qty !== null && line.item && ` · ${line.qty} ${line.unit}`}
                </p>
                {line.problem && <p className="text-sm text-amber-700 dark:text-amber-400">{line.problem}</p>}
              </div>
              {line.amount !== null && <span className="font-semibold tabular-nums">{rupees(line.amount)}</span>}
            </li>
          ))}
        </ul>
        {lines.length > 0 && (
          <p className="flex justify-between gap-4 pt-2 font-bold">
            <span>{toCheck ? `${toCheck} to check before sending` : 'Ready to send'}</span>
            <span className="tabular-nums">{rupees(total)}</span>
          </p>
        )}
      </div>
    </div>
  );
}
