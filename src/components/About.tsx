import React from 'react';
import { Link } from 'react-router-dom';

const HABITS = [
  {
    title: 'In the language people speak',
    text: 'My apps for shops, schools and small businesses work in Hindi and Hinglish, and some in Gujarati too.',
    projects: [['Edu Pulse', 'edu-pulse'], ['ShopVoice', 'shopvoice'], ['Invoice Chaser', 'invoice-chaser']],
  },
  {
    title: 'AI suggests, a person decides',
    text: 'You see what will change or be sent before it happens, and the last tap is always yours.',
    projects: [['Storyloom', 'storyloom'], ['Shortlist', 'shortlist']],
  },
  {
    title: 'Private from the start',
    text: 'One app keeps your photos in your own browser. Another encrypts each message before it leaves the phone.',
    projects: [['Pauseframe', 'pauseframe'], ['Our Little World', 'our-little-world']],
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-slate-900 py-20 md:py-28 text-white">
      <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-14 lg:gap-20">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 self-start">
          <h2 className="text-white text-4xl md:text-5xl font-bold tracking-tight">About me</h2>
          <p className="text-2xl md:text-3xl leading-snug font-display text-balance">
            I'm a full-stack developer with <span className="text-amber-300">6 years of experience</span>.
          </p>
          <p className="text-lg text-slate-300 leading-relaxed max-w-lg">
            I build for the web and for phones: the screens people touch, the servers behind them, and AI where it
            saves someone real work. The projects here run from a video studio to a chat app for two.
          </p>
          <Link to="/contact" className="w-fit mt-2 px-6 py-3 rounded-full bg-white text-slate-950 font-semibold hover:bg-amber-300 transition-colors">
            Work with me
          </Link>
        </div>

        <div>
          <h3 className="pb-5 text-lg font-bold !text-slate-300">How I like to build</h3>
          {HABITS.map(habit => (
            <div key={habit.title} className="py-7 border-t border-slate-700">
              <h4 className="text-white text-2xl font-bold">{habit.title}</h4>
              <p className="mt-2 text-slate-300 leading-relaxed">{habit.text}</p>
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {habit.projects.map(([name, id]) => (
                  <Link key={id} to={`/projects/${id}`} className="font-semibold text-amber-300 underline underline-offset-4 decoration-amber-300/40 hover:decoration-amber-300">
                    {name}
                  </Link>
                ))}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
