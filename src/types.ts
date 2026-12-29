export type Category = 'Mobile App' | 'Web App' | 'AI';

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  /** Paths under public/. The first image is the cover. */
  images: string[];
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
