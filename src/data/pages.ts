import { PROJECTS } from './projects';

export interface PageInfo {
  /** Path in the address bar, without a trailing slash. */
  path: string;
  title: string;
  description: string;
  /** Name of the share image in public/og/, without .jpg. */
  image: string;
}

const OWNER = 'Anil Chauhan';

export const NOT_FOUND_TITLE = `Page not found | ${OWNER}`;

/** Every page of the site. The build writes an HTML file for each one (see plugins/pages.ts). */
export const PAGES: PageInfo[] = [
  {
    path: '/',
    title: `${OWNER} | Full-stack developer`,
    description: `${OWNER} is a full-stack developer with 6 years of experience in web apps, mobile apps and AI tools. See the projects and try the demos.`,
    image: 'home',
  },
  {
    path: '/projects',
    title: `Projects | ${OWNER}`,
    description: `Web apps, mobile apps and AI tools built by ${OWNER}.`,
    image: 'home',
  },
  {
    path: '/contact',
    title: `Contact | ${OWNER}`,
    description: `Send ${OWNER} a message about a project, a job or a question.`,
    image: 'home',
  },
  ...PROJECTS.map(project => ({
    path: `/projects/${project.id}`,
    title: `${project.title} | ${OWNER}`,
    description: project.shortDescription,
    image: project.id,
  })),
];

export const titleOf = (pathname: string) => {
  const path = pathname.replace(/\/+$/, '') || '/';
  return PAGES.find(page => page.path === path)?.title ?? NOT_FOUND_TITLE;
};
