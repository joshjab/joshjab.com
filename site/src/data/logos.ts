// Employer and school logos, from each organization's own website (downloaded 2026-12-14),
// converted to one-color versions so they sit quietly on the dark panels.
// Company and school marks only: government program insignia are named in text instead.
import peopletec from '../assets/logos/peopletec.png';
import gtri from '../assets/logos/gtri.png';
import trideum from '../assets/logos/trideum.png';
import auburn from '../assets/logos/auburn.png';
import gatech from '../assets/logos/gatech.png';

export const LOGOS = {
  peopletec: { src: peopletec, alt: 'PeopleTec', scale: 1.3 }, // thin wordmark: set a little larger
  gtri: { src: gtri, alt: 'Georgia Tech Research Institute' },
  trideum: { src: trideum, alt: 'Trideum' },
  auburn: { src: auburn, alt: 'Auburn University' },
  gatech: { src: gatech, alt: 'Georgia Institute of Technology' },
};
export type LogoKey = keyof typeof LOGOS;
