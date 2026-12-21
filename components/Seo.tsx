import { useEffect } from 'react';
import routes from '../content/routes.json';

type Route = (typeof routes.routes)[number];

const setMeta = (selector: string, attr: 'content' | 'href', value: string) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

/**
 * Keeps <title>, description, canonical and Open Graph tags in sync with the
 * current route. The build step (scripts/postbuild.mjs) writes the same values
 * into static HTML per route so crawlers and link previews see them too.
 */
export const usePageMeta = (path: string, opts: { noindex?: boolean } = {}) => {
  useEffect(() => {
    const route: Route | undefined = routes.routes.find((r) => r.path === path);
    const home = routes.routes[0];
    const r = route ?? home;
    const url = routes.site + (route ? path : '/');
    const image = routes.site + r.image;
    const title = route ? r.title : `Page not found — ${home.title}`;

    document.title = title;
    setMeta('meta[name="description"]', 'content', r.description);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', r.description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[property="og:image"]', 'content', image);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', r.description);
    setMeta('meta[name="twitter:image"]', 'content', image);
    setMeta('meta[name="robots"]', 'content', opts.noindex ? 'noindex' : 'index, follow');
  }, [path, opts.noindex]);
};

/** Fire a Vercel Analytics custom event if analytics is loaded. */
export const track = (name: string, data?: Record<string, string>) => {
  try {
    (window as unknown as { va?: (...a: unknown[]) => void }).va?.('event', { name, data });
  } catch {
    /* analytics is optional */
  }
};
