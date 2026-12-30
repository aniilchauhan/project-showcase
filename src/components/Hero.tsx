import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { PROJECTS } from '../data/projects';
import { toneBg, toneStyle, toneText } from '../data/tones';
import { cn } from '../lib/utils';

const COUNT = PROJECTS.length;
const AUTO_DELAY = 2500;

/** Places from the front card, going whichever way round is shorter. */
const placeOf = (index: number, active: number) => {
  const half = Math.floor(COUNT / 2);
  return ((index - active + half + COUNT) % COUNT) - half;
};

export default function Hero() {
  const [active, setActive] = useState(0);
  const swiped = useRef(false);
  const deckRef = useRef<HTMLDivElement>(null);
  const inView = useInView(deckRef, { amount: 0.4 });
  // null until the visitor presses play or pause.
  const [choice, setChoice] = useState<boolean | null>(null);
  const reduceMotion = useReducedMotion();
  const playing = choice ?? !reduceMotion;
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const moving = playing && inView && !hovered && !focused;

  // Restarts whenever the front card changes, so a manual move gets its full time too.
  useEffect(() => {
    if (!moving) return;
    const timer = setTimeout(() => setActive(i => (i + 1) % COUNT), AUTO_DELAY);
    return () => clearTimeout(timer);
  }, [moving, active]);

  const project = PROJECTS[active];
  const step = (by: number) => setActive(i => (i + by + COUNT) % COUNT);

  return (
    <section
      style={toneStyle(project.id)}
      className={cn('relative overflow-hidden pt-28 pb-10 transition-colors duration-700', toneBg)}
    >
      <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-[1fr_auto] gap-x-12 gap-y-6 items-end">
        <h1 className="text-[clamp(2.6rem,6vw,7rem)] font-bold leading-[0.98] tracking-[-0.04em]">
          Hi, I'm Anil Chauhan.{' '}
          <span className={cn('block transition-colors duration-700', toneText)}>
            I build for the future.
          </span>
        </h1>
        <div className="flex flex-col gap-5 lg:w-72 lg:pb-2">
          <p className="text-lg leading-snug text-slate-800 dark:text-slate-200">
            Full-stack developer with 6 years of experience in web apps, mobile apps and AI tools.
          </p>
          <div className="flex gap-3">
            <Link to="/projects" className="px-5 py-3 rounded-full bg-slate-950 text-white font-semibold hover:bg-slate-800 transition-colors dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200">
              All projects
            </Link>
            <Link to="/contact" className="px-5 py-3 rounded-full border-2 border-slate-950/80 font-semibold hover:bg-slate-950 hover:text-white transition-colors dark:border-white/70 dark:hover:bg-white dark:hover:text-slate-950">
              Contact me
            </Link>
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="My projects"
        // Keyboard users get time to read. Mouse clicks do not count as focus here.
        onFocus={e => setFocused(e.target.matches(':focus-visible') && !e.target.hasAttribute('data-autoplay'))}
        onBlur={() => setFocused(false)}
        onKeyDown={e => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
      >
        <motion.div
          ref={deckRef}
          onPointerEnter={e => { if (e.pointerType === 'mouse') setHovered(true); }}
          onPointerLeave={() => setHovered(false)}
          onPointerDown={() => { swiped.current = false; }}
          onPanStart={() => { swiped.current = true; }}
          onPanEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 40 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) step(info.offset.x < 0 ? 1 : -1);
          }}
          className="relative mt-9 mx-auto w-[80vw] md:w-[min(52vw,calc((100svh-30rem)*1.6))] md:min-w-[26rem] max-w-[48rem] aspect-[16/10] touch-pan-y select-none cursor-grab active:cursor-grabbing [perspective:1400px]"
        >
          {PROJECTS.map((p, i) => {
            const place = placeOf(i, active);
            const far = Math.abs(place);
            const front = place === 0;
            return (
              <motion.div
                key={p.id}
                initial={{ x: '0%', rotateY: 0, scale: 0.7, opacity: 0 }}
                animate={{
                  x: `${place * 58}%`,
                  rotateY: Math.sign(place) * -32,
                  scale: 1 - Math.min(far, 3) * 0.14,
                  opacity: far > 2 ? 0 : 1,
                }}
                transition={{ type: 'spring', stiffness: 170, damping: 24 }}
                style={{ zIndex: 10 - far, pointerEvents: far > 2 ? 'none' : 'auto' }}
                className="absolute inset-0"
              >
                <Link
                  to={`/projects/${p.id}`}
                  draggable={false}
                  aria-hidden={!front}
                  aria-label={front ? `Open ${p.title}` : undefined}
                  tabIndex={front ? 0 : -1}
                  onClick={e => {
                    // A swipe is not a click, and a side card comes to the front first.
                    if (swiped.current || !front) e.preventDefault();
                    if (!swiped.current && !front) setActive(i);
                  }}
                  className="block h-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-900 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  <img
                    src={p.images[0]}
                    alt=""
                    draggable={false}
                    loading={i < 3 || i >= COUNT - 2 ? 'eager' : 'lazy'}
                    className="w-full h-full object-cover object-top"
                  />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="container mx-auto mt-6 px-4 md:px-6 flex items-center justify-center gap-4 md:gap-8">
          <button type="button" aria-label="Previous project" onClick={() => step(-1)} className={arrowClass}>
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div aria-live={moving ? 'off' : 'polite'} className="min-h-36 sm:min-h-22 flex-1 max-w-lg text-center">
            <div className="flex items-center justify-center gap-2">
              <Link to={`/projects/${project.id}`} className="text-xl md:text-2xl font-display font-bold hover:underline underline-offset-4">
                {project.title}
              </Link>
              <button
                type="button"
                data-autoplay
                aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
                onClick={() => setChoice(!playing)}
                className="p-2 rounded-full hover:bg-slate-950/10 transition-colors dark:hover:bg-white/15"
              >
                {playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
              </button>
            </div>
            <p className="mt-1 text-slate-800 dark:text-slate-200">{project.shortDescription}</p>
          </div>
          <button type="button" aria-label="Next project" onClick={() => step(1)} className={arrowClass}>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

const arrowClass =
  'shrink-0 p-3.5 rounded-full bg-slate-950 text-white hover:scale-110 active:scale-95 transition-transform dark:bg-white dark:text-slate-950';
