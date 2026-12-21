export interface Img {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** What the user is doing / what the screen shows. Shown under the image. */
  caption?: string;
}

export type WorkKind = 'professional' | 'concept';
export type WorkStatus = 'Live' | 'Shipped' | 'Concept';
export type WorkTag = 'CRM & dashboards' | 'Mobile apps' | 'Websites' | 'Concepts';

export interface WorkLink {
  label: string;
  href: string;
  kind: 'web' | 'android' | 'ios' | 'figma' | 'behance';
}

export interface CaseStudy {
  slug: string;
  kind: WorkKind;
  /** Real product name, e.g. "ESSAR Healthcare HR". */
  title: string;
  /** Client or owner of the product. */
  client: string;
  /** What it is, in five words or fewer. */
  what: string;
  /** Who it is for + the problem, one sentence. */
  summary: string;
  /** What I personally designed, one sentence. */
  contribution: string;
  /** Real result or live status, one sentence. Never invented. */
  result: string;
  year: string;
  platforms: string[];
  role: string;
  team: string;
  users?: string;
  status: WorkStatus;
  tags: WorkTag[];
  cover: Img;
  gallery: Img[];
  problem: string;
  audience: { name: string; need: string }[];
  myRole: string;
  process: { title: string; text: string }[];
  decisions: { title: string; reason: string }[];
  system: string;
  testing: string;
  outcome: string;
  improve: string;
  links: WorkLink[];
  /** Optional blocks used by the BillerQ flagship case study. */
  verticals?: { name: string; text: string }[];
  features?: { name: string; text: string }[];
  apps?: { name: string; text: string }[];
  /** A highlighted part of the product with its own screens, e.g. BillerQ Lite or a website. */
  spotlight?: { eyebrow: string; title: string; text: string; image: Img; more?: Img[] };
}

export interface Experience {
  role: string;
  company: string;
  location?: string;
  period: string;
  note?: string;
  points: string[];
}
