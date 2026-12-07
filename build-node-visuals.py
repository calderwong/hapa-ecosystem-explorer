"""Build pinned same-origin WebP derivatives and a portable Node Card index."""
import argparse, hashlib, json, re
from pathlib import Path
from PIL import Image, ImageOps

p=argparse.ArgumentParser()
p.add_argument('source_root',type=Path, help='Directory with reviewed source/ PNGs and receipts/ JSON')
p.add_argument('--preview', action='store_true', help='Build a partial local preview; never publish it')
a=p.parse_args()
root=Path(__file__).resolve().parent
inventory=json.loads((root/'public-inventory.json').read_text())
assert len(inventory)==len({n['id'] for n in inventory})
published=(root/'public-maps.js').read_text().split('window.PUBLIC_REPOS = ',1)[0]
overview=json.loads(published.removeprefix('window.PUBLIC_MAPS = ').strip().removesuffix(';'))[0]
assert {n['id'] for n in inventory}=={n['id'] for n in overview['nodes']}
staged={}
seen=set()
missing=[]
for n in inventory:
    key=n['id']
    assert re.fullmatch(r'[A-Za-z0-9_-]+',key)
    src=a.source_root/'source'/f'{key}.png'
    meta=a.source_root/'receipts'/f'{key}.json'
    if not src.is_file() or not meta.is_file():
        missing.append(key); continue
    receipt=json.loads(meta.read_text())
    assert receipt['id']==key and receipt['model']=='GPT Image (built-in)'
    assert receipt['prompt'].strip() and receipt['motif'].strip()
    h=hashlib.sha256(src.read_bytes()).hexdigest()
    assert h not in seen,f'Repeated source image for {key}'
    with Image.open(src) as im:
        assert im.format=='PNG' and min(im.size)>=768 and .53<=im.width/im.height<=.825, (key,im.size)
        im.verify()
    seen.add(h)
    staged[key]=(src,receipt,h,n)
if missing and not a.preview:
    p.error('Missing sources: '+', '.join(missing))
assets=root/'art'/'nodes'
assets.mkdir(exist_ok=True,parents=True)
deck={}; manifest=[]
for key,(src,receipt,sha,n) in staged.items():
    urls={}
    with Image.open(src) as im:
        picture=ImageOps.exif_transpose(im).convert('RGB')
        for kind,wh,q in [('art',(640,960),87),('thumb',(144,216),76)]:
            canvas=ImageOps.pad(picture,wh,method=Image.Resampling.LANCZOS,color='#080e19')
            output=assets/f'{key}-{sha[:10]}-{kind}.webp'
            canvas.save(output,format='WEBP',quality=q,method=5)
            urls[kind]=output.relative_to(root).as_posix()
    deck[key]={**urls,'cue':receipt['motif']}
    manifest.append({'id':key,'name':n['label'],'description':n['description'],'cue':receipt['motif'],
      'art':urls['art'],'thumbnail':urls['thumb'],'source_sha256':sha,
      'category':n['category'],'context':n['context'],'public_repo':n['repo'],'published_source':n['source'],
      **({'public_links':n['links']} if n.get('links') else {}),
      'relationships':[e for e in overview['edges'] if key in (e['from'],e['to'])],
      'attribution':'GPT Image illustration generated for the Hapa Node Deck.',
      'prompt':receipt['prompt']})
prefix='window.NODE_VISUALS = '
(root/'node-visuals.js').write_text(prefix+json.dumps(deck,ensure_ascii=False,indent=2)+';\n')
(root/'node-card-manifest.json').write_text(json.dumps({
    'title':'Hapa Node Deck', 'count':len(deck), 'scope':len(inventory),
    'generator':'GPT Image (built-in)', 'cards':manifest},ensure_ascii=False,indent=2)+'\n')
print(f'{len(deck)}/{len(inventory)} node cards; {sum((root/v[k]).stat().st_size for v in deck.values() for k in ("art","thumb")):,} asset bytes')
