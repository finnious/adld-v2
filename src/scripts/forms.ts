/**
 * Shared submit handler for every lead form (estimate, contact, feedback, landing pages).
 *
 * WHERE LEADS GO IS NOT DECIDED YET (pending the outside vendor). Set PUBLIC_FORM_ENDPOINT
 * at build time to any URL that accepts a normal form POST. Without it, forms run in DEMO MODE:
 * they validate and show the thank-you message, but nothing is sent.
 *
 * Every submission carries the ad attribution captured in Base.astro
 * (utm_*, gclid, gbraid, wbraid, fbclid, msclkid, landing page, referrer).
 */
const ATTR_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid', 'landing_page', 'referrer'];

function attribution(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem('adld_attr') || '{}');
  } catch {
    return {};
  }
}

const track = (name: string, custom = false) => (window as any).adldTrack?.(name, custom);

export function initForms() {
  document.querySelectorAll<HTMLFormElement>('form.adld-form:not([data-ready])').forEach((form) => {
    form.dataset.ready = '1';
    const status = form.querySelector<HTMLElement>('.adld-status')!;
    const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
    const label = button.textContent;
    let started = false;

    form.addEventListener('input', () => {
      if (started) return;
      started = true;
      if (form.dataset.lead === 'true') track('QuoteStarted', true);
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      if (data.get('company_website')) return; // spam trap
      const attr = attribution();
      data.set('attribution', JSON.stringify(attr));
      for (const k of ATTR_KEYS) if (attr[k]) data.set(k, attr[k]);
      data.set('submitted_at', new Date().toISOString());

      const endpoint = form.dataset.endpoint;
      const ok = (msg: string) => {
        status.className = 'adld-status mt-4 border-l-4 border-leaf-500 bg-leaf-50 p-4 text-sm font-semibold text-leaf-800';
        status.textContent = msg;
      };
      if (!endpoint) {
        if (form.dataset.lead === 'true') track('Lead');
        ok(form.dataset.thanks + ' (Demo site: this form is not connected yet, so nothing was sent.)');
        form.reset();
        return;
      }
      button.disabled = true;
      button.textContent = 'Sending…';
      try {
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        if (form.dataset.lead === 'true') track('Lead');
        if (form.dataset.redirect) {
          location.href = form.dataset.redirect;
          return;
        }
        ok(form.dataset.thanks!);
        form.reset();
      } catch {
        status.className = 'adld-status mt-4 border-l-4 border-red-600 bg-red-50 p-4 text-sm font-semibold text-red-800';
        status.textContent = 'Sorry, that did not go through. Please call (512) 453-4932 or email office@atxdrainage.com.';
      } finally {
        button.disabled = false;
        button.textContent = label;
      }
    });
  });
}
