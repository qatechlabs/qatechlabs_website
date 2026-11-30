import { site } from '../config/site';

/** schema.org BreadcrumbList from [name, path] pairs, e.g. [['Courses','/courses'],['Playwright','/courses/x']]. */
export function breadcrumbs(items: [string, string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'] as [string, string], ...items].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: new URL(path, site.url).href,
    })),
  };
}

export const orgRef = { '@id': `${site.url}/#organization` };
