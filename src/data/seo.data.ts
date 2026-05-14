export type Locale = 'tr_TR' | 'en_US';

export interface SeoOrganization {
  name: string;
  logo: string;
  description?: string;
  sameAs?: string[];
  contact?: {
    email?: string;
    telephone?: string;
    address?: string;
  };
}

export interface SeoData {
  siteName: string;
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  siteUrl: string;
  locale: Locale;
  author: string;
  themeColor: string;
  twitter?: {
    handle?: string;
    card?: 'summary' | 'summary_large_image';
  };
  organization?: SeoOrganization;
  routes?: string[];
}

export const seoData: SeoData = {
  siteName: 'Velvet & Smoke',
  title: 'Velvet & Smoke — Beyoğlu Speakeasy Kokteyl Barı',
  titleTemplate: '%s · Velvet & Smoke',
  description:
    'Asmalı Mescit\'in gizli speakeasy\'si. Sinematik düşük ışık, kadife dokular ve özenle damıtılmış imza kokteyller. Salı-Pazar 19:00 - 02:00.',
  keywords: [
    'beyoğlu kokteyl bar',
    'speakeasy istanbul',
    'asmalı mescit bar',
    'imza kokteyl',
    'velvet and smoke',
    'gece bar beyoğlu',
  ],
  siteUrl: 'https://velvet-smoke.tapy.dev',
  locale: 'tr_TR',
  author: 'Velvet & Smoke',
  themeColor: '#c9a961',
  twitter: {
    card: 'summary_large_image',
    handle: 'velvetandsmoke',
  },
  organization: {
    name: 'Velvet & Smoke',
    logo: '/icon',
    description: 'Asmalı Mescit\'te gizli bir speakeasy kokteyl barı.',
    sameAs: ['https://instagram.com/velvetandsmoke'],
    contact: {
      email: 'hello@velvetandsmoke.com',
      telephone: '+905558889900',
      address: 'Asmalı Mescit, Minare Sokak No:7, Beyoğlu / İstanbul',
    },
  },
  routes: ['/', '/hakkimizda', '/iletisim'],
};
