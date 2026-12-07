from pathlib import Path
from collections import defaultdict,deque
from urllib.parse import urlsplit
import json,re
root=Path(__file__).resolve().parent
t=(root/'public-flow-source.md').read_text()
out=[]
repos=json.loads((root/'verified-public-repos.json').read_text())
details={}
for line in (root/'node-details.tsv').read_text().splitlines():
 title,id,kind,description,context,repo=line.split('|')
 assert (title,id) not in details and (not repo or repo in repos)
 details[title,id]={'kind':kind,'description':description,'context':context,'repo':repos.get(repo)}
anchors={'Ecosystem overview':'ecosystem-overview','Onboarding path':'onboarding-path','Card/media loop':'cardmedia-loop','Operations loop':'operations-loop'}
upstream='https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#'
covered=set()
for title,block in re.findall(r'## ([^\n]+)\n\n\x60\x60\x60mermaid\n(.*?)\x60\x60\x60',t,re.S):
 nodes={}; edges=[]; alt={'data':{'wiki','canon','names','systems','cards','raw','search','registry'},'ops':{'overwatch','tasks','agents','agent','telemetry','keys','crypto','verify','commit','report'},'media':{'media','avatar','songs','comic','cymatica','assets'}}
 for line in block.splitlines()[1:]:
  if not line.strip():continue
  m=re.fullmatch(r'\s*(\w+)(?:[\[\{](.*?)[\]\}])?\s+-->(?:\|([^|]+)\|)?\s*(\w+)(?:[\[\{](.*?)[\]\}])?\s*',line)
  if not m:raise ValueError(line)
  a,an,l,b,bn=m.groups()
  for id,name in [(a,an),(b,bn)]:
   if id not in nodes:
    nodes[id]={'id':id,'label':name or id,'type':next((k for k,ls in alt.items() if id in ls),'normal')}
   elif name:nodes[id]['label']=name
  edges.append({'from':a,'to':b,'label':l or 'Published relationship','dashed':True})
 children=defaultdict(list)
 for e in edges:children[e['from']].append(e['to'])
 depth={}
 q=deque([(next(iter(nodes)),0)])
 while q:
  a,i=q.popleft()
  if a in depth:continue
  depth[a]=i
  q.extend((b,i+1) for b in children[a])
 if len(depth)!=len(nodes):raise ValueError('Disconnected public source')
 if title=='Ecosystem overview':
  # Compact tiered overview; align source domains before the handoff.
  bands=[['master'],['wiki','overwatch','app'],['canon','names','systems','cards','raw','forge'],
   ['media','llm','search','tasks','telemetry','keys'],['agents','crypto','world','spaceship','avatar','songs'],['comic','cymatica']]
  assert set(sum(bands,[]))==set(nodes)
 else:
  tiers=defaultdict(list)
  for n,i in depth.items():tiers[i].append(n)
  bands=list(tiers.values())
  # Fold long linear routes into two columns while preserving left-to-right progression within a row.
  if all(len(b)==1 for b in bands):bands=[list(nodes)[i:i+2] for i in range(0,len(nodes),2)]
 for row,items in enumerate(bands):
  for col,n in enumerate(items):
   nodes[n].update({'x':(col-(len(items)-1)/2)*205,'y':row*130,'w':177,'h':60})
 for n in nodes.values():
  key=(title,n['id']); covered.add(key)
  n['info']={**details[key],'source':upstream+anchors[title]}
 out.append({'title':title,'description':'From the published Hapa Flowcharts. Arrows show documented relationships, not verified live routes.',
 'nodes':list(nodes.values()),'edges':edges})
assert len(out)==4 and covered==set(details)
inventory=json.loads((root/'public-inventory.json').read_text())
ids={n['id'] for n in inventory}
assert len(inventory)==len(ids)
alias={
 'master':'hapa','wiki':'hapa-worldbuilding-wiki','overwatch':'overwatch','app':'hapa-dev-proto',
 'media':'hapa-mlx-station','llm':'hapa-llada-node','search':'hapa-lance-node','tasks':'hapa-open-tasks-node',
 'telemetry':'hapa-telemetry-node','keys':'hapa-keys-node','agents':'hapa-agent-registry-node',
 'crypto':'hapa-crypto-node','world':'hapa-janus-world-node','avatar':'hapa-avatar-node',
 'songs':'hapa-song-registry','comic':'hapa-living-comic','cymatica':'cymatica',
 'forge':'hapa-anvil-node','spaceship':'hapa-spaceship-desktop-hijack'}
palette={'Orientation':'normal','Apps':'normal','Media':'media','Operations':'ops','Data & protocols':'data','Worlds & games':'normal','Archives':'normal'}
by={k:[] for k in palette}
for n in inventory:
 assert n['category'] in by and n['description'].strip() and n['context'].strip()
 assert (isinstance(n['source'],str) and n['source'].startswith('https://github.com/calderwong/')) or (n['source'] is None and n['origin']=='atlas-summary' and not n['repo'])
 if n['repo']: assert n['repo']==n['id'] and repos.get(n['id'])==n['repo']
 for link in n.get('links', []):
  u=urlsplit(link['url'])
  assert link['label'].strip() and u.scheme=='https' and (
   (u.netloc=='calderwong.github.io' and u.path.startswith('/hapa-')) or
   (u.netloc=='github.com' and (u.path.startswith('/calderwong/') or u.path=='/calderwong')))
 by[n['category']].append(n)
directory=[]
rows=[]
for i in range(0,len(by),3):
 rows.append(max((len(items)+1)//2 for items in list(by.values())[i:i+3])*110+160)
for group,(cat,items) in enumerate(by.items()):
 for j,n in enumerate(items):
  directory.append({'id':n['id'],'label':n['label'],'x':(group%3)*690+(j%2)*235,'y':sum(rows[:group//3])+(j//2)*110,
   'w':207,'h':65,'type':palette[cat],'info':{'kind':cat,'description':n['description'],'context':n['context'],'repo':n['repo'],'source':n['source'],'origin':n.get('origin','public-reference'),**({'links':n['links']} if n.get('links') else {})}})
edges=[{**e,'from':alias[e['from']],'to':alias[e['to']]} for e in out[0]['edges'] if e['from'] in alias and e['to'] in alias]
edges.extend([
 {'from':'hapa-overwatch-kanban','to':'hapa-quest-keeper','label':'Project board projection · documented in Quest Keeper README','dashed':True},
 {'from':'hapa-overwatch-kanban','to':'hapa-space','label':'Work coordination for the fleet · documented in its README','dashed':True}])
edges.extend({'from':a,'to':b,'label':why,'dashed':True} for a,b,why in [
 ('hapa-overwind-node','overwind-postgres','Durable acknowledged Card history · documented in Overwind'),
 ('overwind-postgres','overwind-redis','Rebuildable hot projection · documented in Overwind'),
 ('overwind-postgres','overwind-elasticsearch','Rebuildable search projection · documented in Overwind'),
 ('hapa-verseUs-prototype','hypercore-dht','Hypercore-backed peer exchange · documented in VerseUs'),
 ('hapa-verseUs-prototype','hapa-mesh-avatar','Optional 2D player rendering · documented in VerseUs'),
 ('hapa-second-brain-node','hapa-overwind-node','Bounded Card records; private source evidence stays in Second Brain'),
 ('hapa-verseUs-prototype','hapa-harness','Competition agent runs; not the public browser guest route'),
 ('hapa-harness','hapa-second-brain-node','Bounded competition summaries only; browser guest events stay local')])
assert all(e['from'] in ids and e['to'] in ids for e in edges)
assert len({(e['from'],e['to']) for e in edges})==len(edges)
out.insert(0,{'title':'Public ecosystem map','description':'The full set of atlas entries plus four public-only entries. Arrows show published relationships, not a live check. Browse every description in the directory below.', 'nodes':directory,'edges':edges})
(root/'public-maps.js').write_text('window.PUBLIC_MAPS = '+json.dumps(out,ensure_ascii=False,indent=2)+';\nwindow.PUBLIC_REPOS = '+json.dumps(repos,ensure_ascii=False,sort_keys=True)+';\n')

