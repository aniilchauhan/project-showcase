import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import type { Plugin } from 'vite';
import { NOT_FOUND_TITLE, PAGES, type PageInfo } from '../src/data/pages';

const SITE_URL = (process.env.URL || 'https://anilchauhan.netlify.app').replace(/\/$/, '');
const HEAD = /<!-- page:start -->[\s\S]*<!-- page:end -->/;
const FORM = /\s*<!-- Netlify finds forms[\s\S]*?<\/form>/;

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Apps such as WhatsApp and LinkedIn read a page's HTML without running its JavaScript.
 * So the build writes one HTML file per page, each with its own title and share image,
 * plus a 404 page, sitemap.xml and robots.txt.
 */
export function pages(): Plugin {
  return {
    name: 'site-pages',
    apply: 'build',
    async writeBundle(options) {
      const out = options.dir!;
      const template = await readFile(join(out, 'index.html'), 'utf8');
      if (!HEAD.test(template) || !FORM.test(template)) {
        throw new Error('index.html is missing its page:start/page:end markers or the contact form.');
      }

      const head = (page: PageInfo) => {
        const image = existsSync(join(out, 'og', `${page.image}.jpg`)) ? page.image : 'home';
        const url = SITE_URL + page.path;
        return [
          `<title>${escape(page.title)}</title>`,
          `<meta name="description" content="${escape(page.description)}" />`,
          `<link rel="canonical" href="${url}" />`,
          `<meta property="og:type" content="website" />`,
          `<meta property="og:url" content="${url}" />`,
          `<meta property="og:title" content="${escape(page.title)}" />`,
          `<meta property="og:description" content="${escape(page.description)}" />`,
          `<meta property="og:image" content="${SITE_URL}/og/${image}.jpg" />`,
          `<meta property="og:image:width" content="1200" />`,
          `<meta property="og:image:height" content="630" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
        ].join('\n    ');
      };

      for (const page of PAGES) {
        const file = join(out, page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`);
        await mkdir(dirname(file), { recursive: true });
        const html = template.replace(HEAD, () => head(page));
        // One copy of the form is enough for Netlify to find it.
        await writeFile(file, page.path === '/' ? html : html.replace(FORM, ''));
      }

      await writeFile(
        join(out, '404.html'),
        template
          .replace(HEAD, () => `<title>${NOT_FOUND_TITLE}</title>\n    <meta name="robots" content="noindex" />`)
          .replace(FORM, ''),
      );
      await writeFile(
        join(out, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
          PAGES.map(page => `  <url><loc>${SITE_URL}${page.path}</loc></url>`).join('\n')
        }\n</urlset>\n`,
      );
      await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
    },
  };
}
