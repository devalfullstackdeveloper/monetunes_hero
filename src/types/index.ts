export type NavItemType = 'link' | 'action' | 'dropdown';

export interface NavItem {
  label: string;
  href: string;
  type: NavItemType;
}

export interface UseCaseItem {
  label: string;
  href: string;
}

export type VisualVersion = 'network' | 'map' | 'radar';

export interface VersionOption {
  id: VisualVersion;
  label: string;
  short: string;
  href: string;
}

export interface Society {
  name: string;
  src: string;
}

export interface OrbitSociety {
  name: string;
  src: string | null;
}

export interface RadarBlipConfig {
  angle: number;
  radius: number;
}

export interface MapPin {
  territory: string;
  societies: string[];
  x: number;
  y: number;
}

export interface MapPulse {
  id: number;
  pin: number;
  duration: number;
  delay: number;
  society: string;
}
