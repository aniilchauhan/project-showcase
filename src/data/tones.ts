import type { CSSProperties } from 'react';

export interface Tone {
  bg: string;
  accent: string;
  darkBg: string;
  darkAccent: string;
}

/** Colours taken from each project's own design. Keep `accent` readable on `bg` (4.5:1). */
export const TONES: Record<string, Tone> = {
  storyloom: { bg: '#f6cdb8', accent: '#9a2f14', darkBg: '#2a1610', darkAccent: '#f3a287' },
  'edu-pulse': { bg: '#d9ebd8', accent: '#14613f', darkBg: '#0b2419', darkAccent: '#7fd3a6' },
  pauseframe: { bg: '#e6e2da', accent: '#7a4a10', darkBg: '#19150e', darkAccent: '#f5bd55' },
  'our-little-world': { bg: '#fad5de', accent: '#ad1f52', darkBg: '#2e0d1a', darkAccent: '#fb8fae' },
  shortlist: { bg: '#cde7e0', accent: '#0b5c50', darkBg: '#06231f', darkAccent: '#74d0c0' },
  shopvoice: { bg: '#f8dcae', accent: '#874605', darkBg: '#2a1a06', darkAccent: '#f2b765' },
  'invoice-chaser': { bg: '#cbe3f3', accent: '#0f5785', darkBg: '#081e2d', darkAccent: '#7cc3ee' },
  'expo-chat-app': { bg: '#dcd6fb', accent: '#4a33c2', darkBg: '#150f38', darkAccent: '#b3a5ff' },
};

const DEFAULT_TONE: Tone = { bg: '#e0e7ff', accent: '#4338ca', darkBg: '#141338', darkAccent: '#a5b4fc' };

export const toneOf = (projectId: string) => TONES[projectId] ?? DEFAULT_TONE;

/** Sets the colours for `toneBg` and `toneText` on an element and everything in it. */
export const toneStyle = (projectId: string) => {
  const tone = toneOf(projectId);
  return {
    '--tone': tone.bg,
    '--tone-dark': tone.darkBg,
    '--accent': tone.accent,
    '--accent-dark': tone.darkAccent,
  } as CSSProperties;
};

export const toneBg = 'bg-[var(--tone)] dark:bg-[var(--tone-dark)]';
export const toneText = 'text-[var(--accent)] dark:text-[var(--accent-dark)]';
