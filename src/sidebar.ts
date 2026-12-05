import type { StarlightUserConfig } from '@astrojs/starlight/types';

export const sidebar = [
  {
    label: 'Home',
    items: [{ label: 'ScribeWorks documentation', link: '/' }],
  },
  {
    label: 'Get started',
    items: [
      { label: 'What is ScribeWorks', link: '/start/overview/' },
      { label: 'Quick start: Docker', link: '/start/quickstart/' },
      { label: 'Configuration reference', link: '/start/configuration/' },
    ],
  },
] satisfies StarlightUserConfig['sidebar'];
