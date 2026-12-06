import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import { sidebar } from './src/sidebar.ts';

export default defineConfig({
  site: 'https://docs.scribeworks.app',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'ScribeWorks',
      // A custom 404 page avoids duplicate routes and missing-entry warnings.
      disable404Route: true,
      description: 'Set up and run ScribeWorks on your own infrastructure.',
      logo: {
        light: './src/assets/brand/scribeworks-mark-light.svg',
        dark: './src/assets/brand/scribeworks-mark-dark.svg',
        replacesTitle: false,
      },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/brand.css'],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/scribeworksapp/scribeworks' }],
      sidebar,
      plugins: [starlightLinksValidator()],
    }),
  ],
});
