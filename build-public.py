from pathlib import Path
from collections import defaultdict,deque
import json,re
root=Path(__file__).resolve().parent
t=(root/'public-flow-source.md').read_text()
out=[]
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
 out.append({'title':title,'description':'From the published Hapa Flowcharts. Arrows show documented relationships, not verified live routes.',
 'nodes':list(nodes.values()),'edges':edges})
assert len(out)==4
(root/'public-maps.js').write_text('window.PUBLIC_MAPS = '+json.dumps(out,ensure_ascii=False,indent=2)+';\n')

