/*
  All of the site's content lives here, so you can update text without
  touching layout code. Replace everything in [BRACKETS] with your own details.
*/

export type Variety = {
  name: string;
  base: string;
  deep: string;
  size: number;
  rx?: number;
  ry?: number;
  filter: 'wc1' | 'wc2' | 'wc3';
  stripes?: boolean;
  drop: number; // how far it hangs below the vine, in px
};

// The tomatoes hanging from the vine at the top of the page.
export const vineTomatoes: Variety[] = [
  { name: 'Heirloom', base: '#D8442E', deep: '#A92C1C', size: 118, rx: 42, ry: 34, filter: 'wc1', drop: 30 },
  { name: 'Cherry', base: '#E0533A', deep: '#B8301E', size: 64, rx: 34, ry: 34, filter: 'wc2', drop: 46 },
  { name: 'Orange', base: '#F09A3E', deep: '#D9682A', size: 96, filter: 'wc3', drop: 12 },
  { name: 'Golden', base: '#F2C94C', deep: '#E3A52B', size: 84, rx: 36, ry: 34, filter: 'wc1', drop: 40 },
  { name: 'Green zebra', base: '#8FA84A', deep: '#5F7D2E', size: 100, filter: 'wc2', stripes: true, drop: 8 },
  { name: 'Roma', base: '#D23C2A', deep: '#9E2717', size: 92, rx: 28, ry: 40, filter: 'wc3', drop: 36 },
  { name: 'Black krim', base: '#8C3B3B', deep: '#5A2230', size: 106, rx: 40, ry: 34, filter: 'wc1', drop: 20 },
];

export const links = {
  github: 'https://github.com/[YOUR-USERNAME]',
  linkedin: 'https://www.linkedin.com/in/[YOUR-HANDLE]',
  email: '[YOUR EMAIL]',
};

export const experience = [
  {
    name: 'Bioinformatics Lab',
    dimension: 'Biological',
    role: '[YOUR ROLE]',
    dates: '[DATES]',
    summary: '[One line on what you did, naming a tool or method.]',
  },
  {
    name: "Dr. Genevieve Stein-O'Brien's Lab",
    dimension: '[DIMENSION]',
    role: '[YOUR ROLE]',
    dates: '[DATES]',
    summary: '[One line on what you did, naming a tool or method.]',
  },
  {
    name: 'Sports Analytics Research Group',
    dimension: 'Performance',
    role: '[YOUR ROLE]',
    dates: '[DATES]',
    summary: '[One line on what you did, naming a tool or method.]',
  },
];

export const projects = [
  {
    title: 'This website',
    pitch: 'My corner of the internet, painted tomato by tomato.',
    stack: 'Astro · Tailwind · SVG filters',
    href: '#',
    tomato: { base: '#E0533A', deep: '#B8301E', filter: 'wc2' as const },
  },
  {
    title: '[PROJECT 2]',
    pitch: '[One-line pitch]',
    stack: '[Stack]',
    href: '#',
    tomato: { base: '#F09A3E', deep: '#D9682A', filter: 'wc1' as const },
  },
  {
    title: '[PROJECT 3]',
    pitch: '[One-line pitch]',
    stack: '[Stack]',
    href: '#',
    tomato: { base: '#8C3B3B', deep: '#5A2230', filter: 'wc3' as const },
  },
];

export const community = [
  { name: 'The Be W.I.S.E. Initiative', role: '[YOUR ROLE]' },
  { name: 'HopHacks', role: '[YOUR ROLE]' },
  { name: 'Women in Computer Science', role: '[YOUR ROLE]' },
  { name: 'Data Science Club', role: '[YOUR ROLE]' },
];

export const personal = [
  { title: 'Barista', detail: 'Two summers at Tous Les Jours. Go-to drink: [DRINK].', tint: '#F6E6D3' },
  { title: 'Seoul', detail: 'Studied abroad through NSLI-Y. Favorite spot: [PLACE].', tint: '#F3DCD3' },
  { title: 'Modern dance', detail: '[A piece or style you love].', tint: '#E1E8D3' },
  { title: 'Crochet', detail: 'On my hook right now: [PROJECT].', tint: '#F5EBC8' },
];

// Newest first. Add a line every time you ship something.
export const updates = [
  { date: 'Dec 2026', text: 'Started painting tomatoes and building this site.' },
];

// Put photos in public/images/ and point `src` at them, e.g. '/images/seoul.jpg'.
export const gallery = [
  { label: 'Places', src: '', alt: '', tint: '#EFE4D0' },
  { label: 'People', src: '', alt: '', tint: '#F3DCD3' },
  { label: 'Perspectives', src: '', alt: '', tint: '#E1E8D3' },
];
