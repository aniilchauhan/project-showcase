import type { Category, Project } from '../types';

// To add a project, copy an entry, put its images in public/projects/ and push.
export const PROJECTS: Project[] = [
  {
    id: 'storyloom',
    title: 'Storyloom',
    shortDescription: 'A studio for making vertical reels and long videos, from the first idea to the exported file.',
    fullDescription:
      'Storyloom (Reel Video Editor) brings scripting, editing, captions and planning into one workspace. You can start from an idea, your own script or a template, then edit scenes, text, audio and transitions on a timeline.',
    highlights: [
      'Short reels and long 16:9 videos up to 30 minutes, with MP4 and subtitle export',
      '180 ready-to-edit templates, all with Hindi versions',
      'Timeline editor with trimming, effects, overlays, masks and keyframes',
      'Works without API keys; Gemini or a local Ollama model can be added for AI writing',
    ],
    images: ['/projects/storyloom-1.webp', '/projects/storyloom-2.webp'],
    category: 'AI',
    tags: ['Video editing', 'Creator tools'],
    techStack: ['React', 'TypeScript', 'Python', 'Flask', 'FFmpeg', 'Zustand'],
    isFeatured: true,
    updatedAt: '2026-12-29',
  },
  {
    id: 'edu-pulse',
    title: 'Edu Pulse',
    shortDescription: 'Free school practice for Classes 1 to 12 in English, Hinglish, Hindi and Gujarati.',
    fullDescription:
      'Edu Pulse teaches CBSE/NCERT subjects through everyday examples and interactive diagrams. Students answer questions, take timed tests and review what they learned on days 1, 7 and 30. Progress stays in the student’s own browser.',
    highlights: [
      'Interactive periodic table covering all 118 elements',
      'Chapter tests, mock tests, science practical guides and printable revision sheets',
      'Lessons can be downloaded for offline use',
      'An Expo app for Android and iOS that uses the same lessons',
    ],
    images: ['/projects/edupulse-1.webp', '/projects/edupulse-2.webp'],
    category: 'Web App',
    tags: ['Education', 'Multilingual', 'Offline'],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'KaTeX', 'Expo'],
    isFeatured: true,
    updatedAt: '2026-12-28',
  },
  {
    id: 'pauseframe',
    title: 'Pauseframe',
    shortDescription: 'Turn your photos into finished Instagram carousels and Stories in the browser.',
    fullDescription:
      'Pick a template, drop in your photos, change the text and design, then download the slides. Photos stay on your device.',
    highlights: [
      'Templates for travel, festivals, business tips, food, fashion and more',
      'Slide editor with text, photos, stickers and shapes',
      '4:5, 1:1, 3:4 and 9:16 formats',
      'Installable as an app',
    ],
    images: ['/projects/pauseframe-1.webp', '/projects/pauseframe-2.webp', '/projects/pauseframe-3.webp'],
    githubRepo: 'aniilchauhan/pauseframe',
    category: 'Web App',
    tags: ['Design', 'Instagram', 'PWA'],
    techStack: ['React', 'JavaScript', 'PWA'],
    isFeatured: true,
    updatedAt: '2026-12-27',
  },
  {
    id: 'shortlist',
    title: 'Shortlist',
    shortDescription: 'An Android job-search workspace that ranks matches, drafts application kits and tracks progress.',
    fullDescription:
      'Shortlist syncs jobs from company boards and ranks them against facts from your resume. It drafts an application kit you can review, and a companion Chrome extension fills supported application forms. You always check the form and submit it yourself.',
    highlights: [
      'Every drafted claim can be traced back to your resume facts',
      'Shows visa sponsorship and right-to-work notes found in job posts',
      'Chrome extension for Greenhouse, Lever, Ashby and Workable forms',
      'Application tracker',
    ],
    images: ['/projects/shortlist-1.webp'],
    category: 'AI',
    tags: ['Jobs', 'Android', 'Chrome extension'],
    techStack: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Gemini', 'JavaScript'],
    isFeatured: false,
    updatedAt: '2026-12-25',
  },
  {
    id: 'shopvoice',
    title: 'ShopVoice',
    shortDescription: 'Turns the text of a WhatsApp grocery voice note into a checked order for small Indian shops.',
    fullDescription:
      'Shopkeepers paste or type an order such as “aadha kilo kaanda, dedh kilo batata”. ShopVoice reads the items and quantities, flags anything unclear, and prepares a WhatsApp message once every line is checked. The current version is a demo that works on the device, without speech recognition.',
    highlights: [
      'Understands Hindi quantity words and local item names',
      'Never guesses: unclear lines must be confirmed',
      'Editable catalog with prices, units and aliases',
      'Packing list and order status',
    ],
    images: ['/projects/shopvoice-1.webp'],
    category: 'Mobile App',
    tags: ['Small business', 'Hinglish', 'WhatsApp'],
    techStack: ['React Native', 'Expo', 'TypeScript', 'Expo Router'],
    isFeatured: false,
    updatedAt: '2026-12-29',
  },
  {
    id: 'invoice-chaser',
    title: 'Invoice Chaser',
    shortDescription: 'Helps small service businesses see unpaid bills and send polite payment reminders.',
    fullDescription:
      'Invoice Chaser lists open bills by how late they are, records partial payments and prepares a reminder in Hindi, Gujarati or English. The owner reviews each message and sends it on WhatsApp; the app never messages a customer by itself.',
    highlights: [
      'Reminder steps at 3, 7, 14 and 30 days',
      'Partial payments and remaining balance',
      'Do-not-remind switch for any bill',
      'Data is stored on the device',
    ],
    images: ['/projects/invoicechaser-1.webp'],
    category: 'Mobile App',
    tags: ['Small business', 'Payments', 'WhatsApp'],
    techStack: ['React Native', 'Expo', 'TypeScript', 'Expo Router'],
    isFeatured: false,
    updatedAt: '2026-12-29',
  },
  {
    id: 'expo-chat-app',
    title: 'Expo Chat App',
    shortDescription: 'A cross-platform messaging app with encrypted chats, groups, and voice and video calls.',
    fullDescription:
      'A React Native messaging app with real-time chat, voice messages and calling. It includes end-to-end encryption with per-device keys and security-code verification.',
    highlights: [
      'Voice and video calls over WebRTC',
      'Typing indicators, reactions, threads and message search',
      'Groups with member management and invites',
      'Biometric unlock and offline storage',
    ],
    images: ['/projects/chat-1.webp'],
    githubRepo: 'aniilchauhan/expo-chat-app',
    category: 'Mobile App',
    tags: ['Messaging', 'Encryption', 'Calls'],
    techStack: ['React Native', 'Expo', 'TypeScript', 'Socket.IO', 'WebRTC', 'SQLite'],
    isFeatured: false,
    updatedAt: '2026-11-11',
  },
];

export const CATEGORIES: Category[] = ['Mobile App', 'Web App', 'AI'];
