export const SITE = {
  name: 'Joshua Jablonowski',
  short: 'Josh Jablonowski',
  headline: 'Technical Lead, Electrical/Software Engineer in Aviation',
  location: 'Huntsville, AL',
  description:
    'Joshua Jablonowski: Technical Lead and Electrical/Software Engineer in Army Aviation, Huntsville, AL.',
};

// Home field for the "how far am I from you" card: Huntsville International (KHSV).
export const HOME_FIELD = { id: 'KHSV', lat: 34.6372, lon: -86.7751 };
// Cessna 182 cruise true airspeed used for the flight-time estimate, in knots.
export const C182_KTAS = 135;
export const FLIGHT_PLANNER_URL = 'https://github.com/joshjab/AIFlightPlanner';

// Icon links: resume, LinkedIn, GitHub, email.
export const LINKS: { label: string; href: string; icon: 'resume' | 'linkedin' | 'github' | 'email' }[] = [
  { label: 'Resume (PDF)', href: '/resume.pdf', icon: 'resume' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/joshua-jablonowski/', icon: 'linkedin' },
  { label: 'GitHub', href: 'https://github.com/joshjab', icon: 'github' },
  { label: 'Email', href: 'mailto:joshjab@gmail.com', icon: 'email' },
];
