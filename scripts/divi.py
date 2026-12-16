"""Parse Divi shortcode content into a tree, keep only what desktop visitors see,
and normalise modules into simple blocks for the Astro renderer."""
import re, html
from db import q

TOKEN = re.compile(r'\[(/?)(et_pb_[a-z_]+)((?:[^\]"]|"[^"]*")*)\]')
ATTR = re.compile(r'([a-zA-Z0-9_]+)="([^"]*)"')


def attrs(s):
    return {k: v for k, v in ATTR.findall(s)}


def is_hidden_desktop(a):
    if a.get('disabled') == 'on':
        return True
    d = a.get('disabled_on', '')
    return bool(d) and d.split('|')[-1] == 'on'


def parse(src):
    root = {'tag': 'root', 'a': {}, 'children': [], 'text': ''}
    stack = [root]
    pos = 0
    for m in TOKEN.finditer(src):
        txt = src[pos:m.start()]
        if txt:
            stack[-1]['text'] += txt
        pos = m.end()
        closing, tag, a = m.group(1), m.group(2), m.group(3)
        if tag == 'et_pb_line_break_holder':
            stack[-1]['text'] += '\n'
            continue
        if closing:
            # pop to matching open tag
            for i in range(len(stack) - 1, 0, -1):
                if stack[i]['tag'] == tag:
                    del stack[i:]
                    break
            continue
        node = {'tag': tag, 'a': attrs(a), 'children': [], 'text': ''}
        stack[-1]['children'].append(node)
        stack.append(node)
    stack[-1]['text'] += src[pos:]
    return root


_global_cache = {}


def resolve_global(node):
    gid = node['a'].get('global_module')
    if gid and not node['children'] and not node['text'].strip():
        if gid not in _global_cache:
            r = q("select post_content from {P}posts where ID=%s", (gid,))
            _global_cache[gid] = parse(r[0]['post_content'])['children'] if r else []
        g = _global_cache[gid]
        if g:
            return g[0]
    return node


def clean_html(s):
    s = s.replace('<!-- \n -->', '\n').replace('<!--  -->', '')
    s = re.sub(r'<!--\s*-->', '', s)
    return s.strip()


def mod(node, out):
    node = resolve_global(node)
    a, t = node['a'], node['tag']
    if is_hidden_desktop(a):
        out.setdefault('_hidden', []).append(t)
        return None
    txt = clean_html(node['text'])
    if t == 'et_pb_text':
        return {'t': 'html', 'html': txt, 'cls': a.get('module_class', ''), 'id': a.get('module_id', '')} if txt else None
    if t == 'et_pb_code':
        return {'t': 'code', 'html': txt, 'cls': a.get('module_class', '')} if txt else None
    if t == 'et_pb_fullwidth_header':
        return {'t': 'hero', 'title': html.unescape(a.get('title', '')), 'subhead': html.unescape(a.get('subhead', '')),
                'html': txt, 'bg': a.get('background_image', ''), 'logo': a.get('logo_image_url', ''),
                'b1': [a.get('button_one_text', ''), a.get('button_one_url', '')],
                'b2': [a.get('button_two_text', ''), a.get('button_two_url', '')], 'align': a.get('text_orientation', '')}
    if t == 'et_pb_image':
        return {'t': 'image', 'src': a.get('src', ''), 'alt': html.unescape(a.get('alt', '')), 'title': html.unescape(a.get('title_text', '')),
                'url': a.get('url', ''), 'align': a.get('align', '')}
    if t == 'et_pb_button':
        return {'t': 'button', 'text': html.unescape(a.get('button_text', '')), 'url': a.get('button_url', ''), 'align': a.get('button_alignment', '')}
    if t == 'et_pb_blurb':
        return {'t': 'blurb', 'title': html.unescape(a.get('title', '')), 'image': a.get('image', ''), 'alt': a.get('alt', ''),
                'url': a.get('url', ''), 'html': txt}
    if t == 'et_pb_testimonial':
        return {'t': 'testimonial', 'author': html.unescape(a.get('author', '')), 'job': html.unescape(a.get('job_title', '')),
                'company': html.unescape(a.get('company_name', '')), 'portrait': a.get('portrait_url', ''), 'html': txt}
    if t == 'et_pb_accordion' or t == 'et_pb_toggle':
        items = []
        kids = node['children'] if t == 'et_pb_accordion' else [node]
        for k in kids:
            if is_hidden_desktop(k['a']):
                continue
            items.append({'title': html.unescape(k['a'].get('title', '')), 'html': clean_html(k['text'])})
        return {'t': 'accordion', 'items': items}
    if t == 'et_pb_divider':
        return {'t': 'divider', 'show': a.get('show_divider', 'on') != 'off'}
    if t == 'et_pb_blog':
        return {'t': 'blog', 'n': a.get('posts_number', '10'), 'cats': a.get('include_categories', ''), 'fullwidth': a.get('fullwidth', 'on'),
                'excerpt': a.get('show_content', 'off'), 'thumb': a.get('show_thumbnail', 'on')}
    if t == 'et_pb_gallery':
        return {'t': 'gallery', 'ids': [i for i in a.get('gallery_ids', '').split(',') if i], 'cols': a.get('posts_number', '')}
    if t == 'et_pb_video':
        return {'t': 'video', 'src': a.get('src', ''), 'img': a.get('image_src', '')}
    if t == 'et_pb_social_media_follow':
        return {'t': 'social', 'links': [k['a'].get('url', '') for k in node['children'] if k['a'].get('url')]}
    if t in ('et_pb_icon', 'et_pb_menu'):
        out.setdefault('_skipped', []).append(t)
        return None
    out.setdefault('_unknown', []).append(t)
    return {'t': 'unknown', 'tag': t, 'html': txt}


def column(node, out):
    mods = []
    for c in node['children']:
        if c['tag'] in ('et_pb_row_inner',):
            if is_hidden_desktop(c['a']):
                out.setdefault('_hidden', []).append(c['tag']); continue
            mods.append({'t': 'row', 'cols': [{'type': cc['a'].get('type', '4_4'), 'mods': column(cc, out)}
                                               for cc in c['children'] if cc['tag'] == 'et_pb_column_inner']})
            continue
        m = mod(c, out)
        if m:
            mods.append(m)
    return mods


def page_tree(src):
    """Return (sections, report). Non-Divi content returns one 'html' section."""
    out = {}
    if '[et_pb_section' not in src:
        return [{'fullwidth': False, 'rows': [{'cols': [{'type': '4_4', 'mods': [{'t': 'html', 'html': src.strip()}]}]}]}], out
    root = parse(src)
    sections = []
    for s in root['children']:
        s = resolve_global(s)
        if s['tag'] != 'et_pb_section':
            continue
        a = s['a']
        if is_hidden_desktop(a):
            out.setdefault('_hidden', []).append('section'); continue
        sec = {'fullwidth': a.get('fullwidth') == 'on' or a.get('specialty') == 'on' and False, 'bg': a.get('background_color', ''),
               'bgimg': a.get('background_image', ''), 'id': a.get('module_id', ''), 'cls': a.get('module_class', ''), 'rows': []}
        if a.get('fullwidth') == 'on':
            mods = [m for m in (mod(c, out) for c in s['children']) if m]
            sec['rows'].append({'cols': [{'type': '4_4', 'mods': mods}]})
        else:
            for r in s['children']:
                if r['tag'] == 'et_pb_column':  # specialty section: columns directly
                    sec['rows'].append({'cols': [{'type': c['a'].get('type', '4_4'), 'mods': column(c, out)} for c in s['children'] if c['tag'] == 'et_pb_column']})
                    break
                if r['tag'] not in ('et_pb_row',):
                    continue
                if is_hidden_desktop(r['a']):
                    out.setdefault('_hidden', []).append('row'); continue
                cols = [{'type': c['a'].get('type', '4_4'), 'mods': column(c, out)} for c in r['children'] if c['tag'] == 'et_pb_column']
                sec['rows'].append({'cols': cols, 'bg': r['a'].get('background_color', '')})
        sections.append(sec)
    return sections, out
