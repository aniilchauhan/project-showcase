import React, { useState } from 'react';
import { chipClass, inputClass } from './styles';

type Language = 'en' | 'hi' | 'gu';

const LANGUAGES: { id: Language; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'gu', label: 'ગુજરાતી' },
];

const STEPS = [3, 7, 14, 30] as const;

/** Sample messages written for this demo, one for each reminder step. */
const MESSAGES: Record<Language, Record<(typeof STEPS)[number], (name: string, amount: string) => string>> = {
  en: {
    3: (n, a) => `Hello ${n}, a small reminder that ${a} is due. Please have a look when you are free.`,
    7: (n, a) => `Hello ${n}, ${a} is now a week past its due date. Could you please pay it?`,
    14: (n, a) => `Hello ${n}, ${a} is two weeks late. Please try to clear it this week.`,
    30: (n, a) => `Hello ${n}, ${a} has been due for a month. Can we talk on the phone and settle it?`,
  },
  hi: {
    3: (n, a) => `नमस्ते ${n} जी, ${a} का भुगतान बाकी है। समय मिलने पर देख लीजिए।`,
    7: (n, a) => `नमस्ते ${n} जी, ${a} की तारीख एक हफ्ते पहले निकल गई है। कृपया भुगतान कर दें।`,
    14: (n, a) => `नमस्ते ${n} जी, ${a} दो हफ्ते से बाकी है। कृपया इस हफ्ते चुका दें।`,
    30: (n, a) => `नमस्ते ${n} जी, ${a} एक महीने से बाकी है। क्या हम फोन पर बात कर सकते हैं?`,
  },
  gu: {
    3: (n, a) => `નમસ્તે ${n}, ${a} ની ચુકવણી બાકી છે. સમય મળે ત્યારે જોઈ લેજો.`,
    7: (n, a) => `નમસ્તે ${n}, ${a} ની તારીખ એક અઠવાડિયા પહેલાં જતી રહી છે. કૃપા કરીને ચુકવણી કરશો.`,
    14: (n, a) => `નમસ્તે ${n}, ${a} બે અઠવાડિયાથી બાકી છે. કૃપા કરીને આ અઠવાડિયે ચૂકવી દેશો.`,
    30: (n, a) => `નમસ્તે ${n}, ${a} એક મહિનાથી બાકી છે. શું આપણે ફોન પર વાત કરી શકીએ?`,
  },
};

export default function ReminderDemo() {
  const [name, setName] = useState('Ravi');
  const [amount, setAmount] = useState('4500');
  const [days, setDays] = useState(7);
  const [language, setLanguage] = useState<Language>('en');

  const step = [...STEPS].reverse().find(s => days >= s);
  const value = Number(amount);
  const ready = name.trim() !== '' && value > 0;
  const rupees = value.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2, minimumFractionDigits: 0 });

  let message: string;
  if (!ready) message = 'Add a name and an amount to see the message.';
  else if (!step) message = 'No reminder yet. The first one is ready when the bill is 3 days late.';
  else message = MESSAGES[language][step](name.trim(), rupees);

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="min-w-0 flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-4">
          <label className="min-w-0 flex flex-col gap-2 text-sm font-semibold">
            Customer
            <input value={name} onChange={e => setName(e.target.value)} maxLength={40} autoComplete="off" className={inputClass} />
          </label>
          <label className="min-w-0 flex flex-col gap-2 text-sm font-semibold">
            Amount (₹)
            <input type="number" min={1} max={9999999} value={amount} onChange={e => setAmount(e.target.value)} className={inputClass} />
          </label>
        </div>
        <label className="flex flex-col gap-3 text-sm font-semibold">
          <span>{days === 0 ? 'Due today' : `${days} ${days === 1 ? 'day' : 'days'} late`}</span>
          <input
            type="range"
            min={0}
            max={40}
            value={days}
            aria-label="Days late"
            onChange={e => setDays(Number(e.target.value))}
            className="w-full accent-primary-600"
          />
        </label>
        <div role="group" aria-label="Language" className="flex flex-wrap gap-2">
          {LANGUAGES.map(l => (
            <button key={l.id} type="button" lang={l.id} onClick={() => setLanguage(l.id)} aria-pressed={language === l.id} className={chipClass(language === l.id)}>
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <div className="min-w-0 flex flex-col gap-4 justify-center">
        <div className="flex gap-2" aria-hidden="true">
          {STEPS.map(s => (
            <div key={s} className="flex-1 flex flex-col gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <div className={`h-1.5 rounded-full transition-colors ${days >= s ? 'bg-primary-600' : 'bg-slate-200 dark:bg-slate-700'}`} />
              Day {s}
            </div>
          ))}
        </div>
        <p
          aria-live="polite"
          lang={ready && step ? language : 'en'}
          className={ready && step
            ? 'p-5 rounded-2xl rounded-tl-md bg-green-100 text-green-950 leading-relaxed break-words dark:bg-green-900/50 dark:text-green-50'
            : 'p-5 rounded-2xl border border-dashed border-slate-300 text-slate-500 dark:border-slate-700 dark:text-slate-400'}
        >
          {message}
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">In the app, the owner checks each message and sends it on WhatsApp.</p>
      </div>
    </div>
  );
}
