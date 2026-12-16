import data from '../data/wp/pages.json';

export type Mod = { t: string; [k: string]: any };
export type Col = { type: string; mods: Mod[] };
export type Row = { cols: Col[]; bg?: string };
export type Section = { fullwidth?: boolean; bg?: string; bgimg?: string; id?: string; cls?: string; rows: Row[] };
export type WpPage = {
  id: number;
  type: 'page' | 'post';
  url: string;
  title: string;
  seoTitle: string;
  description: string;
  noindex: boolean;
  date: string;
  modified: string;
  categories: string[];
  thumb: string | null;
  divi: boolean;
  summary?: string;
  sections: Section[];
};

export const pages = data as unknown as WpPage[];
export const posts = pages.filter((p) => p.type === 'post').sort((a, b) => b.date.localeCompare(a.date));
export const byUrl = new Map(pages.map((p) => [p.url, p]));

/** "/wp-content/uploads/2012/05/x.jpg" -> "2012/05/x.jpg" */
export const uploadPath = (u?: string | null) => (u ? (u.match(/\/wp-content\/uploads\/(.+)$/)?.[1] ?? null) : null);

const colW: Record<string, string> = {
  '4_4': 'lg:basis-full',
  '1_2': 'lg:basis-[calc(50%-1.5rem)]',
  '1_3': 'lg:basis-[calc(33.333%-2rem)]',
  '2_3': 'lg:basis-[calc(66.666%-1rem)]',
  '1_4': 'lg:basis-[calc(25%-2.25rem)]',
  '3_4': 'lg:basis-[calc(75%-0.75rem)]',
  '1_5': 'lg:basis-[calc(20%-2.4rem)]',
  '2_5': 'lg:basis-[calc(40%-1.8rem)]',
  '3_5': 'lg:basis-[calc(60%-1.2rem)]',
  '1_6': 'lg:basis-[calc(16.666%-2.5rem)]',
};
export const colClass = (t: string) => colW[t] ?? 'lg:flex-1';

export const fmtDate = (d: string) =>
  new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
