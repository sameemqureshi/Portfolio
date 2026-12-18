import { articles, projects } from './data';
import { site } from './site';

export const dynamic = 'force-static';
export default function sitemap() {
  return [
    '/',
    '/articles/',
    ...articles.map((a) => '/articles/' + a.slug + '/'),
    ...projects.map((p) => p.link + '/'),
  ].map((path) => ({ url: site + path }));
}
