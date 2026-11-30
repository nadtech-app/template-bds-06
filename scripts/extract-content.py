import json, glob, os, re, html
from bs4 import BeautifulSoup

ROOT='/Users/nad/Documents/GitHub/.wp-dump-backup-2026-11-30/template-bds-06/src/data/pages'
OUT='src/data/pages.json'
def clean_html(node):
    for bad in node.select('script,style,iframe,form,button,svg,nav,header,footer'):
        bad.decompose()
    for tag in node.find_all(True):
        for attr in list(tag.attrs):
            if attr not in ('href','src','alt','colspan','rowspan'):
                del tag[attr]
        if tag.name=='a': tag['href']=tag.get('href','#')
    return str(node)
pages=[]
for file in sorted(glob.glob(ROOT+'/*.json')):
    raw=json.load(open(file)); soup=BeautifulSoup(raw['html'],'html.parser')
    for bad in soup.select('header,footer,script,style,iframe,form,nav'): bad.decompose()
    slug=raw['slug'].strip('/')
    main=soup.find('main')
    # Snapshots use semantic sections for designed landing pages and article content wrappers.
    units=[]
    root=main or soup
    candidates=root.find_all(['section','article'],recursive=True)
    chosen=[]
    for el in candidates:
        if any(el in parent.descendants for parent in chosen): continue
        txt=el.get_text(' ',strip=True)
        if txt or el.find('img'): chosen.append(el)
    if not chosen:
        chosen=[root]
    for el in chosen:
        text=' '.join(el.stripped_strings)
        if len(text)<2 and not el.find('img'): continue
        headings=[h.get_text(' ',strip=True) for h in el.select('h1,h2,h3,h4') if h.get_text(strip=True)]
        images=[]
        for img in el.select('img[src]'):
            src=img.get('src','')
            if src.startswith('/images/') and src not in images: images.append(src)
        links=[]
        for a in el.select('a[href]'):
            label=a.get_text(' ',strip=True); href=a.get('href','')
            if label and href.startswith('/') and (label,href) not in links: links.append([label,href])
        # Article prose is retained as sanitized rich text; all landing page content is text/data.
        is_article=slug in {'vui-xuan-phu-quy-nghi-duong-nhu-y','tan-nien-hung-khoi-nam-moi-thinh-vuong','trua-nay-an-gi-giua-quay-line-rong-lon-tai-anyla-buffet','cham-vao-yeu-thuong-uu-dai-lang-man-tai-nha-hang-au','anyla-grand-hotels-chinh-sach-chup-hinh-quay-phim','anyla-grand-hotels-phuc-vu-buffet-sang-uu-dai-10'}
        item={'heading':headings[0] if headings else '', 'text':text[:4000], 'images':images[:12], 'links':links[:12]}
        if is_article and len(text)>100:
            body=el.find(['article','div']) or el
            item['body']=clean_html(body)
        units.append(item)
    pages.append({'slug':slug,'title':html.unescape(raw['title']),'description':html.unescape(raw.get('description','')),'sections':units})
json.dump(pages,open(OUT,'w'),ensure_ascii=False,indent=2)
print(f'Extracted {len(pages)} pages to {OUT}')
