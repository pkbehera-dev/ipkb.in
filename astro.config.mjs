// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import starlight from '@astrojs/starlight';
import { limitChangelogIntegration } from './src/plugins/limit-changelog.mjs';

export default defineConfig({
  site: 'https://ipkb.in',
  output: 'static',
  integrations: [
    react(),
    limitChangelogIntegration(30),
    starlight({
      title: 'IPKB.in',
      description:
        'IPKB.in — It’s Pure Kit, Built Together. A clean, open-source directory of free & FOSS resources, practical guides, and independent apps.',
      logo: {
        src: './src/assets/ipkb-logo.svg',
      },
      favicon: '/favicon.svg',
      head: [
        {
          tag: 'link',
          attrs: { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        },
        {
          tag: 'link',
          attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: 'https://ipkb.in/og-image.png' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:width', content: '1200' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:height', content: '630' },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content: 'IPKB.in — It’s Pure Kit, Built Together',
          },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:image', content: 'https://ipkb.in/og-image.png' },
        },
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          content: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'IPKB.in',
            alternateName: 'It’s Pure Kit, Built Together',
            url: 'https://ipkb.in/',
            description:
              'A clean, open-source directory of free & FOSS resources, practical guides, and independent apps.',
            author: {
              '@type': 'Person',
              name: 'Pradyumna Behera',
              url: 'https://pkbehera.in',
            },
          }),
        },
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'preconnect',
            href: 'https://fonts.gstatic.com',
            crossorigin: '',
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap',
          },
        },
        {
          tag: 'script',
          content: `(() => {
            try {
              const validThemes = ['light', 'dark', 'amoled'];
              const validAccents = ['blue', 'emerald', 'violet', 'amber', 'rose'];
              const savedTheme = localStorage.getItem('ipkb-theme');
              const theme = validThemes.includes(savedTheme) ? savedTheme : (localStorage.getItem('starlight-theme') === 'light' ? 'light' : 'dark');
              const savedAccent = localStorage.getItem('ipkb-accent');
              const accent = validAccents.includes(savedAccent) ? savedAccent : 'blue';
              const root = document.documentElement;
              root.dataset.theme = theme === 'light' ? 'light' : 'dark';
              root.dataset.mode = theme;
              root.dataset.accent = accent;
              root.style.colorScheme = theme === 'light' ? 'light' : 'dark';
              localStorage.setItem('starlight-theme', theme === 'light' ? 'light' : 'dark');
            } catch {}
          })();`,
        },
      ],
      pagefind: true,
      routeMiddleware: './src/routeData.ts',
      editLink: {
        baseUrl: 'https://github.com/pkbehera-dev/ipkb.in/edit/main/',
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/pkbehera-dev',
        },
      ],
      components: {
        SiteTitle: './src/components/SiteTitle.astro',
        PageTitle: './src/components/PageTitle.astro',
        Header: './src/components/Header.astro',
        Sidebar: './src/components/Sidebar.astro',
        Hero: './src/components/Hero.astro',
        Footer: './src/components/Footer.astro',
      },
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        {
          label: 'Start',
          items: [{ autogenerate: { directory: 'start' } }],
        },
        {
          label: 'Directory',
          items: [{ autogenerate: { directory: 'directory' } }],
        },
        {
          label: 'Guides',
          items: [{ autogenerate: { directory: 'guides' } }],
        },
        {
          label: 'Apps',
          items: [{ autogenerate: { directory: 'apps' } }],
        },
        {
          label: 'Contribute',
          items: [{ autogenerate: { directory: 'contribute' } }],
        },
      ],
    }),
  ],
});
