import { SHOWCASE_COMPONENTS } from './components';

export interface SearchItem {
  group: 'Pages' | 'Components' | 'Examples';
  title: string;
  description: string;
  href: string;
  keywords: string;
}

export function buildSearchIndex(base: string): SearchItem[] {
  const normalized = base.endsWith('/') ? base : `${base}/`;

  const pages: SearchItem[] = [
    {
      group: 'Pages',
      title: 'Home',
      description: 'FormaUI overview and interactive live workbench.',
      href: normalized,
      keywords: 'home overview workbench examples start',
    },
    {
      group: 'Pages',
      title: 'Components',
      description: 'Browse all React and Vue 3 components.',
      href: `${normalized}components/`,
      keywords: 'components gallery catalog react vue',
    },
    {
      group: 'Pages',
      title: 'Design Tokens',
      description: 'Semantic --fu-* colors, spacing, radii, and shadows.',
      href: `${normalized}tokens/`,
      keywords: 'tokens colors theme zinc spacing radius shadow css variables',
    },
    {
      group: 'Pages',
      title: 'Architecture',
      description: 'Monorepo boundaries, core package, and SCSS pipeline.',
      href: `${normalized}architecture/`,
      keywords: 'architecture monorepo packages core styles cli registry',
    },
  ];

  const components: SearchItem[] = SHOWCASE_COMPONENTS.map((comp) => ({
    group: 'Components',
    title: comp.name,
    description: comp.summary,
    href: `${normalized}components/${comp.slug}/`,
    keywords: `${comp.slug} ${comp.name} ${comp.classes.join(' ')} ${comp.props
      .map((p) => p.name)
      .join(' ')}`,
  }));

  const examples: SearchItem[] = SHOWCASE_COMPONENTS.flatMap((comp) =>
    comp.examples.map((ex) => ({
      group: 'Examples',
      title: `${comp.name} — ${ex.title}`,
      description: ex.description,
      href: `${normalized}components/${comp.slug}/#${ex.id}`,
      keywords: `${comp.slug} ${comp.name} ${ex.id} ${ex.title} ${ex.description}`,
    })),
  );

  return [...pages, ...components, ...examples];
}
