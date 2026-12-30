declare module '@theme-init/MDXComponents' {
  const components: Record<string, unknown>;
  export default components;
}
declare module '@docusaurus/BrowserOnly' {
  import type { ReactNode } from 'react';
  export default function BrowserOnly(props: { children: () => ReactNode; fallback?: ReactNode }): ReactNode;
}
