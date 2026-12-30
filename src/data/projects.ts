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
    story: {
      problem: 'Making a video usually means moving between a script tool, an editor, a caption tool and a calendar. Storyloom keeps those steps in one place.',
      steps: [
        'Start from an idea, a finished script or one of the templates.',
        'Edit scenes, narration, captions and music on a timeline.',
        'Export an MP4 with subtitles, or turn a chapter of a long video into a vertical reel.',
      ],
      decisions: [
        { title: 'One renderer for preview and export', text: 'The preview, the browser export and the server export share the same TypeScript code for drawing frames, so the exported video follows the preview. FFmpeg then mixes the audio and encodes the file.' },
        { title: 'AI proposes, you approve', text: 'The studio assistant shows each change with its before and after values. Nothing changes until you apply it, and an applied edit can be undone.' },
        { title: 'Useful without an API key', text: 'Templates and offline writing work with no AI service. Gemini or a local Ollama model can be added later.' },
      ],
    },
    video: '/videos/storyloom.mp4',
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
    story: {
      problem: 'Many students find a formula easier once they have seen the idea in daily life and in their own language. Edu Pulse starts each lesson there, and introduces the technical terms afterwards.',
      steps: [
        'Pick a class, a chapter and a language.',
        'Read an everyday example, try the diagram and answer a question.',
        'Come back on days 1, 7 and 30, when the site brings the question up again.',
      ],
      decisions: [
        { title: 'Reviews that cannot be rushed', text: 'Answering a question again before its review date does not skip a step. A wrong answer brings it back the same day.' },
        { title: 'No account needed', text: 'Progress, notes and bookmarks are saved in the student’s browser, not on a server.' },
        { title: 'Static pages', text: 'Lessons are built ahead of time and maths is rendered during the build. Search and translations load only when they are needed.' },
      ],
    },
    video: '/videos/edu-pulse.mp4',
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
    story: {
      problem: 'A carousel needs several slides that look like one set. Pauseframe starts from a designed template, so you only change the photos and words.',
      steps: [
        'Choose a template by topic.',
        'Add your photos and edit the text, stickers and shapes.',
        'Pick a format and download the slides.',
      ],
      decisions: [
        { title: 'Photos stay on the device', text: 'The editor works in the browser, and saved work is kept in browser storage.' },
        { title: 'Opens without internet', text: 'A service worker stores the app files, so it can be installed and opened offline.' },
      ],
    },
    video: '/videos/pauseframe.mp4',
    images: ['/projects/pauseframe-1.webp', '/projects/pauseframe-2.webp', '/projects/pauseframe-3.webp'],
    liveUrl: 'https://aniilchauhan.github.io/pauseframe/',
    githubRepo: 'aniilchauhan/pauseframe',
    category: 'Web App',
    tags: ['Design', 'Instagram', 'PWA'],
    techStack: ['React', 'JavaScript', 'PWA'],
    isFeatured: true,
    updatedAt: '2026-12-27',
  },
  {
    id: 'our-little-world',
    title: 'Our Little World',
    shortDescription: 'A private, encrypted chat app made for just two people.',
    fullDescription:
      'One partner starts a space and invites the other with a link or QR code. After that, the space belongs to the two of them: chat, calls, shared memories, moods and small games in one place.',
    highlights: [
      'Messages are encrypted on the device before they are sent',
      'Real-time chat with voice notes, photos, reactions and scheduled messages',
      'Voice and video calls over WebRTC',
      'Shared memories, daily questions, and games such as Ludo and Connect 4',
    ],
    story: {
      problem: 'Most chat apps are built for everyone you know. This one is built for one relationship, so the space holds two people and nobody else can join.',
      steps: [
        'One partner creates a space and shares an invite link or QR code.',
        'The other joins, and the space is closed to anyone else.',
        'Both can compare a six-digit safety number to confirm they are connected to each other.',
      ],
      decisions: [
        { title: 'Keys come from both phones', text: 'Each device makes its own key pair. The message key is worked out from both devices with X25519, never from the invite link alone, and messages use authenticated AES encryption.' },
        { title: 'Messages survive a bad connection', text: 'Important actions are saved on the device before they are sent, then sent again when the connection returns.' },
      ],
    },
    images: ['/projects/littleworld-1.webp'],
    screens: [
      { src: '/projects/littleworld-screen-1.webp', caption: 'Start a space or join with an invite' },
      { src: '/projects/littleworld-screen-2.webp', caption: 'Chat' },
      { src: '/projects/littleworld-screen-3.webp', caption: 'The shared space, with moods and a daily question' },
      { src: '/projects/littleworld-screen-4.webp', caption: 'Games to play together' },
    ],
    category: 'Mobile App',
    tags: ['Couples', 'Messaging', 'Encryption', 'PWA'],
    techStack: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'Socket.IO', 'MongoDB', 'WebRTC'],
    isFeatured: false,
    updatedAt: '2026-12-29',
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
    story: {
      problem: 'AI can write a cover note in seconds, but it can also invent experience you do not have. Shortlist treats the resume as the only source of truth.',
      steps: [
        'Read a resume into short, numbered facts.',
        'Sync jobs from company boards and rank them against those facts.',
        'Review the drafted application kit, then use the Chrome extension to fill the form and submit it yourself.',
      ],
      decisions: [
        { title: 'Each claim points to a fact', text: 'The draft must cite the resume fact behind each claim. The app flags a claim with no fact, or with a number that is not in the fact it cites.' },
        { title: 'Reads visa wording by sentence', text: 'A line such as “we cannot sponsor visas” is not mistaken for an offer of sponsorship.' },
        { title: 'The extension never submits', text: 'It fills the text fields it is sure about and leaves visa and personal questions to you.' },
      ],
    },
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
    story: {
      problem: 'Regular customers send grocery orders as casual voice notes. One misheard quantity means a wrong bill, so ShopVoice makes the shopkeeper check what is unclear.',
      steps: [
        'Paste or type the order from the voice note.',
        'Check each line. Unclear quantities and unknown items are marked.',
        'Send the confirmed order on WhatsApp and pack from the list.',
      ],
      decisions: [
        { title: 'A missing quantity stays empty', text: '“Tamatar” with no amount is never read as 1 kg. The order cannot be confirmed until someone fills it in.' },
        { title: 'It learns shop words', text: 'The shopkeeper can add local names for an item, and the next order understands them.' },
        { title: 'Saved data is protected', text: 'Nothing is saved until the old data has loaded, and damaged data is copied to a backup first.' },
      ],
      status: 'This is a demo version. It reads text and does not listen to audio yet.',
    },
    images: ['/projects/shopvoice-1.webp'],
    screens: [
      { src: '/projects/shopvoice-screen-1.webp', caption: 'Paste the order' },
      { src: '/projects/shopvoice-screen-2.webp', caption: 'Check each line' },
      { src: '/projects/shopvoice-screen-3.webp', caption: 'A missing quantity blocks the order' },
    ],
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
    story: {
      problem: 'Asking a customer for money is awkward, so small businesses put it off. Invoice Chaser decides when to ask and prepares the words.',
      steps: [
        'Add a bill with the amount and due date.',
        'See the most overdue bills first.',
        'Review the prepared reminder, then send it on WhatsApp.',
      ],
      decisions: [
        { title: 'The owner always sends', text: 'The app asks whether the payment has already arrived before it prepares a reminder, and it never messages a customer by itself.' },
        { title: 'Exact money', text: 'Amounts are stored in whole paise, so partial payments do not cause rounding errors.' },
        { title: 'The tone follows the delay', text: 'The wording changes at 3, 7, 14 and 30 days, in Hindi, Gujarati and English.' },
      ],
      status: 'Bills stay on one device. There are no accounts or sync yet, and the app does not collect payments.',
    },
    images: ['/projects/invoicechaser-1.webp'],
    screens: [
      { src: '/projects/invoicechaser-screen-1.webp', caption: 'Bills, most overdue first' },
      { src: '/projects/invoicechaser-screen-2.webp', caption: 'One bill and its payments' },
      { src: '/projects/invoicechaser-screen-3.webp', caption: 'The reminder, ready to review' },
    ],
    category: 'Mobile App',
    tags: ['Small business', 'Payments', 'WhatsApp'],
    techStack: ['React Native', 'Expo', 'TypeScript', 'Expo Router'],
    isFeatured: false,
    updatedAt: '2026-12-29',
  },
  {
    id: 'expo-chat-app',
    title: 'Expo Chat App',
    shortDescription: 'A cross-platform messaging app with chats, groups, and voice and video calls.',
    fullDescription:
      'A React Native messaging app with real-time chat, voice messages, groups and calling.',
    highlights: [
      'Voice and video calls over WebRTC',
      'Typing indicators, reactions, threads and message search',
      'Groups with member management and invites',
      'Biometric unlock',
    ],
    story: {
      problem: 'A project to build the parts people expect from a modern messenger, on Android and iOS, from one codebase.',
      steps: [
        'Find a contact or create a group.',
        'Chat with text, voice messages, reactions and threads.',
        'Move to a voice or video call from the same app.',
      ],
      decisions: [
        { title: 'Calls between devices', text: 'Audio and video use WebRTC, and Socket.IO carries the messages that set up a call.' },
        { title: 'Biometric unlock', text: 'The app can ask for a fingerprint or face before it opens.' },
      ],
      status: 'Work in progress. End-to-end encryption is planned: the screens and structure exist, but messages are not encrypted yet. The app also needs its own chat server to run.',
    },
    images: ['/projects/chat-1.webp'],
    screens: [
      { src: '/projects/chat-screen-1.webp', caption: 'Log in or create an account' },
      { src: '/projects/chat-screen-2.webp', caption: 'Private and group chats' },
      { src: '/projects/chat-screen-3.webp', caption: 'Replies and reactions' },
    ],
    githubRepo: 'aniilchauhan/expo-chat-app',
    category: 'Mobile App',
    tags: ['Messaging', 'Groups', 'Calls'],
    techStack: ['React Native', 'Expo', 'TypeScript', 'Socket.IO', 'WebRTC'],
    isFeatured: false,
    updatedAt: '2026-11-11',
  },
];

export const CATEGORIES: Category[] = ['Mobile App', 'Web App', 'AI'];
