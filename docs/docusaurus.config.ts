import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { themes as prismThemes } from 'prism-react-renderer';

const repo = 'https://github.com/care-giver-app/caregiver';

const config: Config = {
  title: 'CareToSher',
  tagline: 'How the app works, and what it should do',
  url: 'https://docs.caretosher.com',
  baseUrl: '/',
  organizationName: 'care-giver-app',
  projectName: 'caregiver',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  i18n: { defaultLocale: 'en', locales: ['en'] },

  markdown: {
    // .md files are plain Markdown, so text like `{` or `<` in a decision record can't break MDX.
    format: 'detect',
    mermaid: true,
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },
  themes: ['@docusaurus/theme-mermaid'],
  plugins: ['./src/plugins/server-debug-stub.js', './src/plugins/screens.js'],

  presets: [
    [
      'classic',
      {
        docs: {
          // The site is built straight from docs/. The product spec lives in product/ (ADR 0014).
          // Setting `exclude` replaces Docusaurus's default skip of _-prefixed files, so the
          // unpublished workspace is listed below by name.
          path: '.',
          routeBasePath: '/',
          include: [
            'index.md',
            'product/**/*.{md,mdx}',
            'architecture/**/*.{md,mdx}',
            'api/**/*.{md,mdx}',
            'support/**/*.{md,mdx}',
            'decisions/**/*.{md,mdx}',
          ],
          exclude: ['decisions/_template.md', 'product/_workspace.md', '**/node_modules/**'],
          // Keep ADR numbers in their URLs (/decisions/0014-...).
          numberPrefixParser: false,
          sidebarPath: './sidebars.ts',
          editUrl: `${repo}/edit/main/docs/`,
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      } satisfies Preset.Options,
    ],
    [
      'redocusaurus',
      {
        // The API reference, drawn from the contract on every build, so it cannot drift.
        specs: [{ id: 'api', spec: '../shared/openapi/openapi.yaml', route: '/api/reference' }],
        theme: { primaryColor: '#2f6f73' },
      },
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'CareToSher',
      items: [
        { type: 'docSidebar', sidebarId: 'product', label: 'Product', position: 'left' },
        { type: 'docSidebar', sidebarId: 'architecture', label: 'Architecture', position: 'left' },
        { type: 'docSidebar', sidebarId: 'api', label: 'API', position: 'left' },
        { type: 'docSidebar', sidebarId: 'support', label: 'Support', position: 'left' },
        { type: 'docSidebar', sidebarId: 'decisions', label: 'Decisions', position: 'left' },
        { href: repo, label: 'GitHub', position: 'right' },
      ],
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['go', 'swift', 'bash', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
