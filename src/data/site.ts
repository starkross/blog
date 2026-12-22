/** A link shown in the hero and footer.
 *  `icon` is any name from src/components/Icon.astro */
export interface SocialLink {
  url: string;
  label: string;
  icon?:
    | 'github'
    | 'linkedin'
    | 'instagram'
    | 'email'
    | 'rss'
    | 'download'
    | 'arrow-right'
    | 'arrow-left'
    | 'sun'
    | 'moon';
}

/**
 * ─────────────────────────────────────────────────────────────
 *  Site identity — the one file you must edit first.
 *  Everything on the site (titles, meta tags, footer, hero
 *  social links) reads from here.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  /** Your full name — used for <title> and meta tags */
  title: 'Rost Khaniukov',
  /** Short handle used after the dot in page titles ("About · rostkhaniukov") */
  shortTitle: 'rostkhaniukov',
  /** Default meta description for pages that don't set their own */
  description:
    'Software engineer writing about backend, infrastructure and observability.',
  /** Your production URL — no trailing slash. Used for canonical URLs, OG tags, RSS and sitemap */
  url: 'https://starkross.github.io',
  author: {
    name: 'Rost Khaniukov',
    location: 'Warsaw, Poland',
    /** Optional: PDF résumé served from /public, e.g. resume: '/resume/Resume.pdf'.
     *  Nothing reads it yet, and the file doesn't exist, so it is left unset. */
  },
  /** Shown in the hero and footer. Delete a line to remove it from both places.
   *  `icon` is any name from src/components/Icon.astro */
  socials: {
    github: { url: 'https://github.com/starkross', label: 'GitHub', icon: 'github' },
    linkedin: { url: 'https://www.linkedin.com/in/rostkhaniukov/', label: 'LinkedIn', icon: 'linkedin' },
    rss: { url: '/rss.xml', label: 'RSS', icon: 'rss' },
  } satisfies Record<string, SocialLink>,
};

export type SocialKey = keyof typeof site.socials;

/**
 * Prefix a root-relative path ("/img/x.jpg") with the configured base
 * path (`base` in astro.config.mjs). Anything else — external URLs,
 * mailto:/tel: links — passes through untouched. Pass paths without
 * the base: with base '/blog', '/blog/x/' is a route, not a prefix. Use it for every internal link and public/ asset so the
 * site works at a subpath (e.g. GitHub Pages project sites) as well as
 * at the domain root.
 */
export const withBase = (path: string): string => {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  if (!path.startsWith('/')) return path;
  return `${base}${path}`;
};
