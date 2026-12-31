/*
  All of the site's content lives here, so you can update text without
  touching layout code.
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

// A lineup of tomato varieties (from the old vine banner). Not shown right now,
// but handy for future tomato decorations.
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
  github: 'https://github.com/gracexu27',
  linkedin: 'https://www.linkedin.com/in/gracex7/',
};

// Newest first.
export const experience = [
  {
    name: 'Johns Hopkins Sports Analytics Research Group',
    area: 'Sports analytics',
    role: 'Data Analytics Undergraduate Research Assistant',
    dates: 'Aug 2026 – Present',
    summary:
      'Built an LLM pipeline that turns NHL broadcast commentary into structured, quote-backed data on 3,000+ shots, plus a dashboard for exploring an expected-goals model.',
  },
  {
    name: "Stein-O'Brien Lab, Johns Hopkins Medicine",
    area: 'Computational biology',
    role: 'Undergraduate Research Assistant',
    dates: 'Jan 2026 – Aug 2026',
    summary:
      'Built Docker and Nextflow pipelines to benchmark 14+ dimensionality-reduction and transfer-learning methods on realistic, noisy data.',
  },
  {
    name: 'OSU Bioinformatics and Mathematical Biosciences Lab',
    area: 'Bioinformatics',
    role: 'Research Intern',
    dates: 'Jun 2023 – Aug 2025',
    summary:
      'Integrated 15+ datasets into a single-cell atlas in R and designed a metabolomics pipeline to study microglia after spinal cord injury.',
  },
];

export const projects = [
  {
    title: 'xG augmented by commentary',
    pitch:
      'Can what broadcasters say make expected goals (xG) smarter? This links NHL commentary to 3,000+ shots, tags details like screens and cross-ice passes, and adjusts the xG model. It cut held-out log loss by 5% compared with MoneyPuck, a public benchmark.',
    stack: 'Python · TypeScript · PostgreSQL · LLMs',
    href: 'https://github.com/chjenniferhede/xG-augmented-by-commentary',
    tomato: { base: '#E0533A', deep: '#B8301E', filter: 'wc2' as const },
  },
];

// Add `href` to any group to turn its name into a link.
export const community: { name: string; role: string; href?: string }[] = [
  { name: 'HopHacks', role: 'Co-Director', href: 'https://hophacks.com/' },
  { name: 'The Be W.I.S.E. Initiative', role: 'Chief Operations Officer', href: 'https://www.thebewiseinitiative.com/' },
  { name: 'Women in Computer Science', role: 'Events Lead' },
  { name: 'Data Science Club', role: 'Head of Finance' },
  { name: 'JHU Center for Diversity & Inclusion', role: 'Student Engagement Intern' },
];

/*
  Personal tiles. To link a few words inside a tile, add `link` and put
  {link} in `detail` where the link should go.
*/
export type PersonalItem = {
  title: string;
  detail: string;
  link?: { text: string; href: string };
  tint: string;
};

export const personal: PersonalItem[] = [
  {
    title: 'Barista',
    detail:
      'I spent two summers as a barista! I love exploring new recipes and curating new dishes for friends and family to try.',
    tint: '#F6E6D3',
  },
  {
    title: 'Seoul',
    detail:
      'I studied abroad through {link} the summer before my senior year of high school, learning the language and culture and gaining a new, global perspective on life.',
    link: { text: 'NSLI-Y', href: 'https://www.nsliforyouth.org/' },
    tint: '#F3DCD3',
  },
  {
    title: 'Modern dance',
    detail:
      "I grew up dancing, and modern has always been my favorite. It's grounding and frees my mind. I take classes with the JHU Modern Dance Company when I can.",
    tint: '#E1E8D3',
  },
  {
    title: 'Crochet',
    detail: 'Current project: a tomato garland!',
    tint: '#F5EBC8',
  },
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
