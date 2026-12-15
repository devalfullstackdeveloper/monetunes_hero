import mark from '../assets/monetunes-icon.png';
import logo from '../assets/monetunes-logo.png';
import aacimh from '../assets/societies/aacimh.png';
import abramus from '../assets/societies/abramus.png';
import acam from '../assets/societies/acam.png';
import acdam from '../assets/societies/acdam.png';
import acum from '../assets/societies/acum.png';
import addaf from '../assets/societies/addaf.png';
import aei from '../assets/societies/aei.png';
import agadu from '../assets/societies/agadu.png';
import akkaLaa from '../assets/societies/akka-laa.png';
import akm from '../assets/societies/akm.png';
import albautor from '../assets/societies/albautor.png';
import amar from '../assets/societies/amar.png';
import ascap from '../assets/societies/ascap.png';
import gema from '../assets/societies/gema.png';
import jasrac from '../assets/societies/jasrac.png';
import prs from '../assets/societies/prs.png';
import sacem from '../assets/societies/sacem.png';
import type { OrbitSociety, RadarBlipConfig, Society } from '../types';

export { logo, mark };

export const orbit: OrbitSociety[] = [
  { name: 'PRS for Music', src: prs },
  { name: 'ASCAP', src: ascap },
  { name: 'JASRAC', src: jasrac },
  { name: '200+ more societies', src: null },
  { name: 'SACEM', src: sacem },
  { name: 'GEMA', src: gema },
];

export const societies: Society[] = [
  { name: 'AACIMH', src: aacimh },
  { name: 'ABRAMUS', src: abramus },
  { name: 'ACAM', src: acam },
  { name: 'ACDAM', src: acdam },
  { name: 'ACUM', src: acum },
  { name: 'ADDAF', src: addaf },
  { name: 'AEI Guatemala', src: aei },
  { name: 'AGADU', src: agadu },
  { name: 'AKKA-LAA', src: akkaLaa },
  { name: 'AKM', src: akm },
  { name: 'ALBAUTOR', src: albautor },
  { name: 'AMAR', src: amar },
];

const abramusSociety: Society = societies.find((s) => s.name === 'ABRAMUS') ?? societies[0];

/** Six real society logos used by the Radar visual. */
export const featuredSocieties: Society[] = orbit.map((s) =>
  s.src ? { name: s.name, src: s.src } : abramusSociety,
);

export const DEFAULT_VISUAL_CAPTION = `Monetunes collects royalties from ${featuredSocieties.map((f) => f.name).join(', ')} and 200+ collection societies.`;

export const NETWORK_CAPTION =
  'Monetunes collects royalties from PRS for Music, ASCAP, JASRAC, SACEM, GEMA and 200+ collection societies.';

// angle: degrees clockwise from 12 o'clock. radius: % of the radar. Ordered by angle.
export const radarBlipConfigs: RadarBlipConfig[] = [
  { angle: 25, radius: 36 },
  { angle: 80, radius: 28 },
  { angle: 145, radius: 39 },
  { angle: 205, radius: 27 },
  { angle: 268, radius: 38 },
  { angle: 325, radius: 30 },
];
