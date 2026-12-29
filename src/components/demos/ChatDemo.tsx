import React, { useEffect, useRef, useState } from 'react';
import { Lock, Send } from 'lucide-react';
import { cn } from '../../lib/utils';

type Person = 'Asha' | 'Dev';

interface Message {
  from: Person;
  text: string;
  sealed: string;
}

const PEOPLE: Person[] = ['Asha', 'Dev'];

const toBase64 = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes));

/** Encrypts the text, then reads it back the way the other phone would. */
async function sendThrough(key: CryptoKey, text: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const sealed = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(text));
  const opened = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, sealed);
  return { text: new TextDecoder().decode(opened), sealed: toBase64(new Uint8Array(sealed)) };
}

function Phone({ me, messages, onSend }: { me: Person; messages: Message[]; onSend: (text: string) => void }) {
  const [draft, setDraft] = useState('');
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  return (
    <div className="min-w-0 flex flex-col rounded-[2rem] border-4 border-slate-900 overflow-hidden bg-rose-50 dark:border-slate-600 dark:bg-slate-950">
      <p className="px-5 py-3 font-semibold bg-white border-b border-rose-100 dark:bg-slate-900 dark:border-slate-800">{me}’s phone</p>
      <div ref={listRef} role="log" aria-label={`Messages on ${me}'s phone`} tabIndex={0} className="h-52 overflow-y-auto p-4 flex flex-col gap-2">
        {messages.length === 0 && <p className="m-auto text-sm text-slate-500 dark:text-slate-400">No messages yet. Say hello!</p>}
        {messages.map((m, i) => (
          <p
            key={i}
            className={cn(
              'animate-in max-w-[80%] px-4 py-2 rounded-2xl text-sm break-words',
              m.from === me
                ? 'self-end rounded-br-md bg-rose-600 text-white'
                : 'self-start rounded-bl-md bg-white text-slate-800 dark:bg-slate-800 dark:text-slate-100',
            )}
          >
            {m.text}
          </p>
        ))}
      </div>
      <form
        onSubmit={e => {
          e.preventDefault();
          if (!draft.trim()) return;
          onSend(draft.trim());
          setDraft('');
        }}
        className="flex gap-2 p-3 bg-white dark:bg-slate-900"
      >
        <input
          value={draft}
          onChange={e => setDraft(e.target.value)}
          maxLength={120}
          autoComplete="off"
          aria-label={`Message from ${me}`}
          placeholder="Write a message"
          className="min-w-0 flex-1 px-4 py-2.5 rounded-full bg-slate-100 text-base outline-none focus:ring-2 focus:ring-rose-500/50 dark:bg-slate-800"
        />
        <button type="submit" aria-label={`Send as ${me}`} className="p-3 rounded-full bg-rose-600 text-white hover:bg-rose-700 transition-colors">
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

export default function ChatDemo() {
  const [messages, setMessages] = useState<Message[]>([]);
  const keyRef = useRef<Promise<CryptoKey> | null>(null);

  const send = async (from: Person, text: string) => {
    keyRef.current ??= crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    const result = await sendThrough(await keyRef.current, text);
    setMessages(prev => [...prev, { from, ...result }]);
  };

  const last = messages.at(-1);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid sm:grid-cols-2 gap-6">
        {PEOPLE.map(person => (
          <Phone key={person} me={person} messages={messages} onSend={text => send(person, text)} />
        ))}
      </div>
      <div className="p-5 rounded-2xl bg-slate-900 text-slate-300 dark:bg-slate-950 dark:border dark:border-slate-800">
        <p className="flex items-center gap-2 text-sm font-semibold text-white">
          <Lock className="w-4 h-4" /> What a server in between would see
        </p>
        <p className={cn('mt-2 text-sm', last && 'font-mono break-all')}>
          {last ? last.sealed : 'Send a message from either phone.'}
        </p>
      </div>
    </div>
  );
}
