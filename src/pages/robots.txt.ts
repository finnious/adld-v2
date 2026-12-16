import type { APIRoute } from 'astro';

// Demo/preview builds block all crawlers. Set PUBLIC_SITE_LIVE=true when the site goes live on austindrainagespecialist.com.
const live = import.meta.env.PUBLIC_SITE_LIVE === 'true';

export const GET: APIRoute = () =>
  new Response(
    live
      ? 'User-agent: *\nDisallow: /lp/\n\nSitemap: https://austindrainagespecialist.com/sitemap-index.xml\n'
      : 'User-agent: *\nDisallow: /\n',
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
