// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';
import { existsSync } from 'node:fs';
import mapconductorRemark from '@mapconductor/docusaurus-sdk/remark';

// The providers' API keys (PUBLIC_GOOGLE_MAPS_API_KEY, …; see .env.example) for the
// blocks' map views. .env is not committed.
const envFile = new URL('.env', import.meta.url);
if (existsSync(envFile)) process.loadEnvFile(envFile);

/** @type {import('@docusaurus/types').Config} */
// The site in six languages: Japanese at /, the others at /<locale>/ (i18n/<locale>/).
const TAGLINES = {
  ja: 'Markdown のコードブロックに地図を書く',
  en: 'Write maps in Markdown code blocks',
  de: 'Karten in Markdown-Codeblöcke schreiben',
  'es-419': 'Escriban mapas en bloques de código Markdown',
  th: 'เขียนแผนที่ลงในโค้ดบล็อกของ Markdown',
  hi: 'Markdown के code block में मैप लिखें',
};
const locale = process.env.DOCUSAURUS_CURRENT_LOCALE ?? 'ja';

const config = {
  title: 'MapConductor for Docusaurus',
  tagline: TAGLINES[locale] ?? TAGLINES.ja,
  favicon: 'img/favicon.ico',
  url: 'https://demo-docusaurus.mapconductor.com',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  i18n: {
    defaultLocale: 'ja',
    locales: ['ja', 'en', 'de', 'es-419', 'th', 'hi'],
    localeConfigs: {
      ja: { label: '日本語' },
      en: { label: 'English' },
      de: { label: 'Deutsch' },
      'es-419': { label: 'Español (Latinoamérica)', htmlLang: 'es-419' },
      th: { label: 'ไทย' },
      hi: { label: 'हिन्दी' },
    },
  },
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
      navbar: {
        title: 'MapConductor for Docusaurus',
        logo: { alt: 'MapConductor', src: 'img/logo.svg' },
        items: [{ type: 'localeDropdown', position: 'right' }],
      },
      prism: { theme: prismThemes.github, darkTheme: prismThemes.dracula },
    }),
};

export default config;
