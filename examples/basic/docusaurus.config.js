// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';
import { existsSync } from 'node:fs';
import mapconductorRemark from '@mapconductor/docusaurus-sdk/remark';

// The providers' API keys (PUBLIC_GOOGLE_MAPS_API_KEY, …; see .env.example) for the
// blocks' map views. .env is not committed.
const envFile = new URL('.env', import.meta.url);
if (existsSync(envFile)) process.loadEnvFile(envFile);

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'MapConductor for Docusaurus',
  tagline: 'Markdown のコードブロックに地図を書く',
  favicon: 'img/favicon.ico',
  url: 'https://example.com',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  i18n: { defaultLocale: 'ja', locales: ['ja'] },
  // The MDX components that ```mapconductor blocks become.
  plugins: ['@mapconductor/docusaurus-sdk'],
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          // ```mapconductor blocks -> maps.
          remarkPlugins: [mapconductorRemark],
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      }),
    ],
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: { title: 'MapConductor for Docusaurus', logo: { alt: 'MapConductor', src: 'img/logo.svg' } },
      prism: { theme: prismThemes.github, darkTheme: prismThemes.dracula },
    }),
};

export default config;
