export interface SiteConfig {
  clientCode: string;
  wpSiteId: number;
  domains: {
    cn: string;
    global: string;
  };
  defaultLocale: string;
  locales: string[];
  themeVersion: string;
  name: string;
  description: string;
  origin: string;
}

export const siteConfig: SiteConfig = {
  clientCode: 'REPLACE_ME',
  wpSiteId: 0,
  domains: {
    cn: '',
    global: '',
  },
  defaultLocale: 'zh-CN',
  locales: ['zh-CN', 'en'],
  themeVersion: 'stub',
  name: 'REPLACE_ME',
  description: 'REPLACE_ME',
  origin: 'https://example.com',
};
