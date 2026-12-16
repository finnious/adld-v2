/** Helpers for the v2 layouts: pull the hero, first image and readable body out of a Divi page. */
import { uploadPath, type Mod, type WpPage } from './wp';

export type Hero = { title: string; bg: string | null };

function flat(page: WpPage): Mod[] {
  const out: Mod[] = [];
  const walk = (mods: Mod[], col = '4_4') => {
    for (const m of mods) {
      if (m.t === 'row') {
        for (const c of m.cols) walk(c.mods, c.type);
      } else out.push({ ...m, _col: col });
    }
  };
  for (const s of page.sections) for (const r of s.rows) for (const c of r.cols) walk(c.mods, c.type);
  return out;
}

export function heroOf(page: WpPage): Hero {
  const h = flat(page).find((m) => m.t === 'hero');
  return { title: h?.title || page.title, bg: uploadPath(h?.bg) };
}

export function firstImage(page: WpPage): string | null {
  for (const m of flat(page)) {
    if (m.t === 'hero' && uploadPath(m.bg)) continue;
    if (m.t === 'image' && uploadPath(m.src)) return uploadPath(m.src);
    if (m.html) {
      const src = m.html.match(/<img[^>]*src=["']\/wp-content\/uploads\/([^"']+\.(?:jpe?g|png|webp))["']/i)?.[1];
      if (src) return decodeURIComponent(src);
    }
  }
  return page.thumb;
}

/**
 * The readable body of a page: everything except the hero, the lead forms (v2 has its own),
 * the old "Contact us today for" link lists' wrapper stays as copy.
 */
export function bodyOf(page: WpPage): Mod[] {
  return flat(page).filter((m) => {
    if (m.t === 'hero' || m.t === 'form') return false;
    if (m.t === 'divider') return false;
    if (m.t === 'button' && /contact|estimate/i.test(m.text ?? '')) return false;
    return true;
  });
}
