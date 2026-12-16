"""Turn export/content.json into the data files the Astro site reads."""
import json, re, os, html
from autop import wpautop
from db import q

OUT = '/home/claude/adld-site/src/data/wp'
os.makedirs(OUT, exist_ok=True)
content = json.load(open('export/content.json'))
footer = json.load(open('export/footer.json'))
have = set(l.strip() for l in open('export/images-needed.txt') if l.strip())

HOSTS = r'(?:https?:)?//(?:www\.)?(?:austindrainagespecialist\.com|cvalue\.wpengine\.com)'
UP = re.compile(HOSTS + r'/+wp-content/uploads/')
missing_imgs = set()
internal_links = set()


def up_path(u):
    """Return uploads-relative path for an upload URL, else None."""
    if not u:
        return None
    m = re.search(r'wp-content/uploads/([^"\'\s?#]+)', u)
    if not m:
        return None
    p = m.group(1)
    if p not in have:
        missing_imgs.add(p)
    return p


def fix_url(u):
    if not u:
        return u
    u = u.strip()
    u = re.sub(UP, '/wp-content/uploads/', u)
    u = re.sub(HOSTS + r'/*', '/', u)
    if u.startswith('/') and not u.startswith('/wp-content') and not u.startswith('//'):
        path = u.split('#')[0].split('?')[0]
        if path and not re.search(r'\.[a-z0-9]{2,4}$', path) and not path.endswith('/'):
            u = u.replace(path, path + '/', 1)
        internal_links.add(u.split('#')[0].split('?')[0])
    return u


def fix_html(h):
    h = re.sub(UP, '/wp-content/uploads/', h)
    h = re.sub(r'(href|src)=(["\'])' + HOSTS + r'/*([^"\']*)\2', lambda m: f'{m.group(1)}={m.group(2)}{fix_url("/" + m.group(3))}{m.group(2)}', h)
    h = re.sub(r'href=(["\'])(/[^"\']*)\1', lambda m: f'href={m.group(1)}{fix_url(m.group(2))}{m.group(1)}', h)
    for p in re.findall(r'/wp-content/uploads/([^"\'\s?#)]+)', h):
        up_path('wp-content/uploads/' + p)
    # strip srcset/sizes: the renderer builds its own
    h = re.sub(r'\s(srcset|sizes)="[^"]*"', '', h)
    return h


FORM_RE = re.compile(r'\[formidable id=(\d+)[^\]]*\]|\[contact-form-7[^\]]*\]')
FORMS = {'10': 'estimate', '2': 'contact', '13': 'feedback', '14': 'estimate', '11': 'estimate', '12': 'estimate'}


def split_forms(m):
    """A module whose html contains a form shortcode becomes html + form blocks."""
    h = m['html']
    if not FORM_RE.search(h):
        return [m]
    out, pos = [], 0
    for f in FORM_RE.finditer(h):
        before = h[pos:f.start()]
        lead = None
        lm = re.search(r'<div class="side-form-text">(.*?)</div>', before, re.S)
        if lm:
            lead = html.unescape(re.sub(r'<[^>]+>', '', lm.group(1))).strip()
            before = before.replace(lm.group(0), '')
        if re.sub(r'<!--.*?-->|\s|&nbsp;', '', before):
            out.append({**m, 'html': before})
        fid = f.group(1)
        out.append({'t': 'form', 'form': FORMS.get(fid, 'estimate'), 'wpForm': fid or 'cf7', 'lead': lead})
        pos = f.end()
    rest = h[pos:]
    if re.sub(r'<!--.*?-->|\s|&nbsp;', '', rest):
        out.append({**m, 'html': rest})
    return out


def is_comment_only(h):
    return not re.sub(r'<!--.*?-->|<!––.*?––>|\s', '', h, flags=re.S)


def norm_mods(mods, autop):
    res = []
    for m in mods:
        t = m['t']
        if t == 'row':
            res.append({'t': 'row', 'cols': [{'type': c['type'], 'mods': norm_mods(c['mods'], autop)} for c in m['cols']]})
            continue
        if t in ('html', 'code'):
            h = m['html']
            if t == 'code':
                h = h.replace('&lt;', '<').replace('&gt;', '>') if h.lstrip().startswith('&lt;') else h
                # bogus "<!–– ... ––>" notes (en-dash comments) are invisible in browsers
                h = re.sub(r'<!––.*?(––>|-->)', '', h, flags=re.S)
                if is_comment_only(h):
                    continue
            elif autop:
                h = wpautop(h)
            m = {**m, 'html': fix_html(h)}
            for x in split_forms(m):
                if x['t'] == 'code' and '<script type="application/ld+json">' in x.get('html', ''):
                    x = {'t': 'jsonld', 'html': x['html']}
                res.append(x)
            continue
        m = dict(m)
        for k in ('src', 'bg', 'image', 'portrait', 'logo', 'img'):
            if m.get(k):
                if m[k].startswith('data:'):
                    m[k] = ''
                    continue
                p = up_path(m[k])
                m[k] = ('/wp-content/uploads/' + p) if p else fix_url(m[k])
        for k in ('url',):
            if m.get(k):
                m[k] = fix_url(m[k])
        for k in ('b1', 'b2'):
            if m.get(k) and m[k][1]:
                m[k] = [m[k][0], fix_url(m[k][1])]
        if m.get('html'):
            m['html'] = fix_html(wpautop(m['html']) if autop else m['html'])
        if t == 'accordion':
            m['items'] = [{'title': i['title'], 'html': fix_html(wpautop(i['html']))} for i in m['items']]
        if t == 'gallery':
            files = []
            for i in m['ids']:
                r = q("select meta_value f from {P}postmeta where post_id=%s and meta_key='_wp_attached_file'", (i,))
                alt = q("select meta_value a from {P}postmeta where post_id=%s and meta_key='_wp_attachment_image_alt'", (i,))
                if r:
                    files.append({'file': r[0]['f'], 'alt': alt[0]['a'] if alt else ''})
            m['files'] = files
        if t == 'social':
            m['links'] = [l for l in m['links'] if l and l != '#']
        res.append(m)
    return res


def norm_sections(secs, autop):
    out = []
    for s in secs:
        s2 = dict(s)
        if s.get('bgimg'):
            p = up_path(s['bgimg'])
            s2['bgimg'] = '/wp-content/uploads/' + p if p else ''
        rows = []
        for r in s['rows']:
            cols = [{'type': c['type'], 'mods': norm_mods(c['mods'], autop)} for c in r['cols']]
            if any(c['mods'] for c in cols):
                rows.append({'cols': cols, 'bg': r.get('bg', '')})
        s2['rows'] = rows
        if rows:
            out.append(s2)
    return out


pages = []
for o in content:
    autop = not o['divi']
    secs = norm_sections(o['sections'], autop)
    o2 = {k: v for k, v in o.items() if k not in ('sections', 'hidden')}
    if o2.get('thumb'):
        up_path('wp-content/uploads/' + o2['thumb'])
    o2['sections'] = secs
    pages.append(o2)

# blog list (newest first) for the blog module + footer
posts = sorted([p for p in pages if p['type'] == 'post'], key=lambda p: p['date'], reverse=True)
for p in posts:
    txt = p['excerpt'] or ''
    if not txt:
        def first_text(secs):
            for s in secs:
                for r in s['rows']:
                    for c in r['cols']:
                        for m in c['mods']:
                            if m.get('html') and m['t'] == 'html':
                                return m['html']
            return ''
        t = re.sub(r'<!--.*?-->', '', first_text(p['sections']), flags=re.S)
        t = html.unescape(re.sub(r'<[^>]+>', ' ', t))
        t = re.sub(r'\s+', ' ', t).strip()
        words = t.split(' ')
        txt = ' '.join(words[:55]) + (' …' if len(words) > 55 else '')
    p['summary'] = txt

json.dump(pages, open(f'{OUT}/pages.json', 'w'), ensure_ascii=False)
json.dump(norm_sections(footer, False), open(f'{OUT}/footer.json', 'w'), ensure_ascii=False, indent=1)

# menus
def menu(term_id):
    tt = q("select term_taxonomy_id from {P}term_taxonomy where term_id=%s and taxonomy='nav_menu'", (term_id,))[0]['term_taxonomy_id']
    items = q("select p.ID,p.post_title,p.menu_order from {P}posts p join {P}term_relationships tr on tr.object_id=p.ID where tr.term_taxonomy_id=%s and p.post_status='publish' order by p.menu_order", (tt,))
    urlmap = {p['id']: p['url'] for p in pages}
    flat = []
    for it in items:
        m = {r['meta_key']: r['meta_value'] for r in q("select meta_key,meta_value from {P}postmeta where post_id=%s", (it['ID'],))}
        title = it['post_title']
        if m.get('_menu_item_type') == 'post_type':
            oid = int(m['_menu_item_object_id'])
            url = urlmap.get(oid)
            if not title:
                title = q("select post_title from {P}posts where ID=%s", (oid,))[0]['post_title']
            if url is None:
                continue  # draft target
        else:
            url = fix_url(m.get('_menu_item_url', ''))
        flat.append({'id': it['ID'], 'parent': int(m.get('_menu_item_menu_item_parent') or 0), 'label': html.unescape(title), 'href': url})
    byid = {f['id']: {**f, 'children': []} for f in flat}
    root = []
    for f in flat:
        node = byid[f['id']]
        (byid[f['parent']]['children'] if f['parent'] in byid else root).append(node)
    def clean(n):
        return {'label': n['label'], 'href': n['href'], **({'children': [clean(c) for c in n['children']]} if n['children'] else {})}
    return [clean(n) for n in root]

json.dump({'primary': menu(1), 'secondary': menu(4), 'footer': menu(3)}, open(f'{OUT}/menus.json', 'w'), ensure_ascii=False, indent=1)
print('pages', len(pages), 'posts', len(posts))
print('missing images', sorted(missing_imgs))
known = {p['url'] for p in pages}
print('internal links not matching a page:', sorted(l for l in internal_links if l not in known))
