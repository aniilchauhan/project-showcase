import React from 'react';

/** A short, silent recording of the real app. It plays only when the visitor presses play. */
export default function DemoVideo({ src, title }: { src: string; title: string }) {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold">See it in use</h2>
        <p className="text-slate-600 text-lg dark:text-slate-300">A short screen recording. There is no sound.</p>
      </div>
      <video
        controls
        muted
        playsInline
        preload="none"
        poster={src.replace(/\.mp4$/, '.webp')}
        width={1280}
        height={800}
        aria-label={`Screen recording of ${title}`}
        className="w-full h-auto rounded-2xl border border-slate-200 bg-slate-900 dark:border-slate-800"
      >
        <source src={src} type="video/mp4" />
      </video>
    </section>
  );
}
