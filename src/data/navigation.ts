import type { NavItem, UseCaseItem, VersionOption, VisualVersion } from '../types';

const SITE = 'https://www.monetunes.com';

export const links = {
  home: SITE,
  signIn: 'https://app.monetunes.com/login',
  signUp: 'https://app.monetunes.com/signup',
  demo: 'https://cal.com/team/monetunes', // same Cal.com team the live demo dialog embeds
} as const;

export const nav: NavItem[] = [
  { label: 'Pricing', href: `${SITE}/pricing`, type: 'link' },
  { label: 'Partners', href: `${SITE}/partners`, type: 'link' },
  { label: 'How it works', href: `${SITE}/how-it-works`, type: 'link' },
  { label: 'Use Cases', href: '', type: 'dropdown' },
  { label: 'Blog', href: `${SITE}/blog`, type: 'link' },
  {
    label: 'Free Royalty Calculator',
    href: `${SITE}/free-royalty-calculator`,
    type: 'action',
  },
];

export const useCases: UseCaseItem[] = (
  [
    ['For Artists', 'artists'],
    ['For Songwriters', 'songwriters'],
    ['For Producers', 'producers'],
    ['For Record Labels', 'record-labels'],
    ['For Management Agencies', 'management-agencies'],
    ['For Booking Agencies', 'booking-agencies'],
  ] as const
).map(([label, slug]) => ({ label, href: `${SITE}/for/${slug}` }));

export const versionOptions: VersionOption[] = [
  { id: 'network', label: 'Original', short: 'Original', href: '?v=network' },
  { id: 'map', label: 'Map concept', short: 'Map', href: '?v=map' },
  { id: 'radar', label: 'Radar concept', short: 'Radar', href: '?v=b' },
];

export const variantMap: Record<string, VisualVersion> = {
  network: 'network',
  original: 'network',
  b: 'radar',
  radar: 'radar',
  d: 'map',
  map: 'map',
};
