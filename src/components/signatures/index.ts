import type { ComponentType } from 'react';
import AssistantReview from './AssistantReview';
import FormatPicker from './FormatPicker';
import ReviewCalendar from './ReviewCalendar';

/** A section made for one project, showing the idea that sets it apart. */
export const SIGNATURES: Record<string, ComponentType> = {
  storyloom: AssistantReview,
  'edu-pulse': ReviewCalendar,
  pauseframe: FormatPicker,
};
