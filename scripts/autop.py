"""Small port of WordPress wpautop() (enough for classic-editor posts)."""
import re

ALLBLOCKS = r'(?:table|thead|tfoot|caption|col|colgroup|tbody|tr|td|th|div|dl|dd|dt|ul|ol|li|pre|form|map|area|blockquote|address|style|p|h[1-6]|hr|fieldset|legend|section|article|aside|hgroup|header|footer|nav|figure|figcaption|details|menu|summary|iframe|script|noscript)'


def wpautop(pee, br=True):
    if not pee.strip():
        return ''
    pre_tags = {}
    if '<pre' in pee:
        parts = pee.split('</pre>')
        last = parts.pop()
        pee = ''
        for i, part in enumerate(parts):
            start = part.find('<pre')
            if start == -1:
                pee += part
                continue
            name = f'<pre wp-pre-tag-{i}></pre>'
            pre_tags[name] = part[start:] + '</pre>'
            pee += part[:start] + name
        pee += last
    # Like WordPress: newlines inside a tag (e.g. a multi-line <img ...>) must not become <br />
    pee = re.sub(r'<[^<>]+>', lambda m: re.sub(r'\s*\n\s*', ' ', m.group(0)), pee)
    pee = pee + '\n'
    pee = re.sub(r'<br\s*/?>\s*<br\s*/?>', '\n\n', pee)
    pee = re.sub(r'(<' + ALLBLOCKS + r'[\s/>])', r'\n\n\1', pee)
    pee = re.sub(r'(</' + ALLBLOCKS + r'>)', r'\1\n\n', pee)
    pee = re.sub(r'<hr\s*?/?>', '<hr />\n\n', pee)
    pee = pee.replace('\r\n', '\n').replace('\r', '\n')
    pee = re.sub(r'\n\n+', '\n\n', pee)
    pees = re.split(r'\n\s*\n', pee)
    pee = ''
    for t in pees:
        t = t.strip('\n')
        if t.strip():
            pee += '<p>' + t + '</p>\n'
    pee = re.sub(r'<p>\s*</p>', '', pee)
    pee = re.sub(r'<p>([^<]+)</(div|address|form)>', r'<p>\1</p></\2>', pee)
    pee = re.sub(r'<p>\s*(</?' + ALLBLOCKS + r'[^>]*>)\s*</p>', r'\1', pee)
    pee = re.sub(r'<p>(<li.+?)</p>', r'\1', pee)
    pee = re.sub(r'<p><blockquote([^>]*)>', r'<blockquote\1><p>', pee, flags=re.I)
    pee = pee.replace('</blockquote></p>', '</p></blockquote>')
    pee = re.sub(r'<p>\s*(</?' + ALLBLOCKS + r'[^>]*>)', r'\1', pee)
    pee = re.sub(r'(</?' + ALLBLOCKS + r'[^>]*>)\s*</p>', r'\1', pee)
    if br:
        pee = re.sub(r'(?<!<br />)\s*\n', '<br />\n', pee)
    pee = re.sub(r'(</?' + ALLBLOCKS + r'[^>]*>)\s*<br />', r'\1', pee)
    pee = re.sub(r'<br />(\s*</?(?:p|li|div|dl|dd|dt|th|pre|td|ul|ol)[^>]*>)', r'\1', pee)
    pee = re.sub(r'\n</p>$', '</p>', pee)
    for k, v in pre_tags.items():
        pee = pee.replace(k, v)
    return pee
