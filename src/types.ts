export type Category = 'Mobile App' | 'Web App' | 'AI';

export interface Screen {
  src: string;
  caption: string;
}

/** The longer write-up on a project page. Only write what the code really does. */
export interface Story {
  problem: string;
  steps: string[];
  decisions: { title: string; text: string }[];
  /** What is unfinished or limited, said plainly. */
  status?: string;
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  story: Story;
  /** Paths under public/. The first image is the cover. */
  images: string[];
  /** Short MP4 under public/. Its poster is a .webp with the same name. */
  video?: string;
  /** Phone screenshots, shown in a row. */
  screens?: Screen[];
  /** Only set this when the page is public and opens. */
  liveUrl?: string;
  /** "owner/repo". Only set this for public repositories. */
  githubRepo?: string;
  category: Category;
  tags: string[];
  techStack: string[];
  isFeatured: boolean;
  /** YYYY-MM-DD */
  updatedAt: string;
}
