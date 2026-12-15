import { cn } from './cn';

/** Converts clockwise degrees from 12 o'clock and radial percentage into a 100x100 SVG coordinate. */
export function polarToPercent(angleDeg: number, radiusPercent: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: 50 + radiusPercent * Math.sin(rad),
    y: 50 - radiusPercent * Math.cos(rad),
  };
}

/** Converts a coordinate value and axis total into a CSS percentage string. */
export function toPercent(value: number, total: number) {
  return `${(value / total) * 100}%`;
}

/** Formats a raw search input for clean display in UI status messages. */
export function formatSearchLabel(rawQuery: string) {
  const trimmed = rawQuery.trim();
  return trimmed.includes('spotify.com') ? 'your Spotify profile' : trimmed;
}

/** Formats the live scanning status label for a hero visual. */
export function statusFor(query: string, societyName: string) {
  const label = formatSearchLabel(query);
  return label ? `Ready to scan for “${label}”` : `Scanning ${societyName}`;
}

/** Appends the search query as `?q=` on the login URL when present. */
export function buildLoginUrl(baseUrl: string, query: string) {
  const trimmed = query.trim();
  if (!trimmed) return baseUrl;
  const url = new URL(baseUrl);
  url.searchParams.set('q', trimmed);
  return url.toString();
}

/** Returns border/glow utility classes for an active or idle society node. */
export function lit(on: boolean) {
  return cn(
    'transition-[border-color,box-shadow,opacity] duration-500',
    on
      ? 'border-brand opacity-100 shadow-[0_0_26px_-4px] shadow-brand/80'
      : 'border-line opacity-75',
  );
}
