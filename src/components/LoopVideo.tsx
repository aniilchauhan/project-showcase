import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useInView, useReducedMotion } from 'motion/react';
import { cn } from '../lib/utils';

interface LoopVideoProps {
  src: string;
  title: string;
  /** Show the browser's own controls, with full screen. Without them, clicks pass through to what is behind. */
  controls?: boolean;
  className?: string;
}

const savesData = () => (navigator as { connection?: { saveData?: boolean } }).connection?.saveData === true;

/**
 * A silent recording that plays while it is on screen. It waits for a press of play
 * when the visitor prefers reduced motion or is saving data.
 */
export default function LoopVideo({ src, title, controls = false, className }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const near = useInView(ref, { once: true, margin: '600px' });
  const inView = useInView(ref, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const resume = useRef(!reduceMotion && !savesData());
  const [playing, setPlaying] = useState(false);

  // Leaving the screen pauses the video. Coming back resumes it, unless the visitor paused it.
  useEffect(() => {
    const video = ref.current;
    if (!video || !inView) return;
    if (resume.current) video.play().catch(() => {});
    return () => {
      resume.current = !video.paused;
      video.pause();
    };
  }, [inView]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className={cn('relative', !controls && 'pointer-events-none', className)}>
      <video
        ref={ref}
        src={src}
        poster={near ? src.replace(/\.mp4$/, '.webp') : undefined}
        controls={controls}
        muted
        loop
        playsInline
        preload="none"
        width={1280}
        height={800}
        aria-label={`Screen recording of ${title}`}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block w-full h-auto aspect-[16/10] object-cover"
      />
      {!controls && (
        <button
          type="button"
          onClick={toggle}
          aria-label={`${playing ? 'Pause' : 'Play'} the ${title} video`}
          className="pointer-events-auto absolute left-4 bottom-4 p-3 rounded-full bg-slate-950/85 text-white hover:bg-slate-950 transition-colors"
        >
          {playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
        </button>
      )}
    </div>
  );
}
