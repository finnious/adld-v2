from db import *
from divi import page_tree
import json, re, html
SITE='Austin Drainage + Landscape Development'; DESC='Premier Landscape Service in Austin, Tx'
def yoast(tpl, title):
    s=tpl.replace('%%title%%',title).replace('%%page%%','').replace('%%sep%%','-').replace('%%sitename%%',SITE).replace('%%sitedesc%%',DESC)
    s=re.sub(r'%%[a-z_]+%%','',s)
    return re.sub(r'\s+',' ',s).strip()
def meta(pid):
    return {m['meta_key']:m['meta_value'] for m in q("select meta_key,meta_value from {P}postmeta where post_id=%s",(pid,))}
# page urls
urls={}
pages=q("select * from {P}posts where post_type='page'")
byid={p['ID']:p for p in pages}
def path(p):
    parts=[]
    while p:
        parts.append(p['post_name']); p=byid.get(p['post_parent'])
    return '/'+'/'.join(reversed(parts))+'/'
out=[]
targets=[p for p in pages if p['post_status']=='publish']+q("select * from {P}posts where post_type='post' and post_status='publish'")
for p in targets:
    m=meta(p['ID'])
    url='/' if p['ID']==1426 else (path(p) if p['post_type']=='page' else f"/blog/{p['post_name']}/")
    title=html.unescape(p['post_title'])
    seo=m.get('_yoast_wpseo_title') or ('%%sitename%% %%page%% %%sep%% %%sitedesc%%' if p['ID']==1426 else '%%title%% %%page%% %%sep%% %%sitename%%')
    secs,rep=page_tree(p['post_content'])
    cats=[r['name'] for r in q("select t.name from {P}term_relationships tr join {P}term_taxonomy tt using(term_taxonomy_id) join {P}terms t using(term_id) where tr.object_id=%s and tt.taxonomy='category'",(p['ID'],))]
    thumb=None
    if m.get('_thumbnail_id'):
        a=q("select guid from {P}posts where ID=%s",(m['_thumbnail_id'],))
        f=meta(int(m['_thumbnail_id'])).get('_wp_attached_file')
        thumb=f
    out.append({'id':p['ID'],'type':p['post_type'],'url':url,'title':title,'seoTitle':yoast(seo,title),
      'description':html.unescape(m.get('_yoast_wpseo_metadesc','') or '').replace('%%sitename%%',SITE),
      'noindex':m.get('_yoast_wpseo_meta-robots-noindex')=='1','date':str(p['post_date'])[:10],'modified':str(p['post_modified'])[:10],
      'template':m.get('_wp_page_template',''),'excerpt':p['post_excerpt'],'categories':cats,'thumb':thumb,
      'divi': '[et_pb_section' in p['post_content'],'hidden':rep.get('_hidden',[]),'sections':secs})
out.sort(key=lambda x:x['url'])
json.dump(out,open('export/content.json','w'),indent=1,ensure_ascii=False)
foot=q("select post_content from {P}posts where ID=2296")[0]['post_content']
json.dump(page_tree(foot)[0],open('export/footer.json','w'),indent=1,ensure_ascii=False)
print(len(out))
for o in out: print(o['id'],o['type'],o['url'],'|',o['seoTitle'][:70],'|',len(o['description']),'divi' if o['divi'] else 'html','noidx' if o['noindex'] else '', o['template'])
