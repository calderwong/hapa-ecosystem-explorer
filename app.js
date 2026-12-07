'use strict';
const $=id=>document.getElementById(id);
const svg=$('graph'), ns='http://www.w3.org/2000/svg', maps=window.PUBLIC_MAPS, repos=window.PUBLIC_REPOS, deck=window.NODE_VISUALS||{};
let current, index, selected, byId=new Map(), poses=new Map(), nodeEl=new Map(), edgeEl=[], bounds, camera, rendered;
let contacts=new Map(), gesture=null, streak=0, clickBlock=0, cards=new Map();
const coreArt={
 master:'hapa',wiki:'hapa-worldbuilding-wiki',overwatch:'overwatch',app:'hapa-dev-proto',media:'hapa-mlx-station',
 llm:'hapa-llada-node',search:'hapa-lance-node',tasks:'hapa-open-tasks-node',telemetry:'hapa-telemetry-node',
 keys:'hapa-keys-node',agents:'hapa-agent-registry-node',agent:'hapa-agent-registry-node',crypto:'hapa-crypto-node',
 world:'hapa-janus-world-node',avatar:'hapa-avatar-node',songs:'hapa-song-registry',comic:'hapa-living-comic',
 cymatica:'cymatica',forge:'hapa-anvil-node',spaceship:'hapa-spaceship-desktop-hijack'
};
function nodeArt(n){
 if(index===null)return null;
 const k=index===0?n.id:coreArt[n.id];
 return k&&Object.hasOwn(deck,k)?deck[k]:null;
}
function nodeTitle(n){
 if(index!==0)return n.label;
 if(n.id==='hapa')return 'Hapa Node Space';
 if(n.label===n.id && /^hapa-[a-z0-9-]+$/.test(n.label)){
  const abbreviations={mlx:'MLX',llada:'LLaDA',app:'App'};
  return n.label.split('-').map(w=>abbreviations[w]||w[0].toUpperCase()+w.slice(1)).join(' ');
 }
 return n.label;
}
function artImg(art,kind,alt='',lazy=true){
 const im=el('img');im.src=art[kind];im.alt=alt;im.decoding='async';
 if(lazy)im.loading='lazy';
 im.width=kind==='art'?640:144;im.height=kind==='art'?960:216;
 return im;
}
const tag=(name,attrs={})=>{const e=document.createElementNS(ns,name);for(const [key,val] of Object.entries(attrs))e.setAttribute(key,val);return e;};
const el=(name,text='',cls)=>{const n=document.createElement(name);n.textContent=text;if(cls)n.className=cls;return n;};
function words(input,limit){
 const all=String(input).split(/\s+/).flatMap(w=>w.length>limit?w.match(new RegExp('.{1,'+limit+'}','gu')):[w]);
 const rows=[''];
 for(const w of all)if((rows.at(-1)+' '+w).trim().length>limit)rows.push(w);else rows[rows.length-1]=(rows.at(-1)+' '+w).trim();
 return rows.length>3?[...rows.slice(0,2),rows[2].slice(0,limit-1)+'…']:rows;
}
function center(n){return [n.x+n.w/2,n.y+n.h/2]}
function path(a,b){
 const [x,y]=center(a),[u,v]=center(b);
 if(a===b)return 'M '+(x+8)+' '+a.y+' C '+(x+75)+' '+(a.y-72)+', '+(x-75)+' '+(a.y-72)+', '+(x-8)+' '+a.y;
 if(Math.abs(u-x)*.75>Math.abs(v-y)){
  const sign=Math.sign(u-x), from=x+sign*a.w/2,to=u-sign*(b.w/2+5), mid=(from+to)/2;
  return ['M',from,y,'C',mid,y,mid,v,to,v].join(' ');
 }
 const sign=Math.sign(v-y)||1,from=y+sign*a.h/2,to=v-sign*(b.h/2+5),mid=(from+to)/2;
 return ['M',x,from,'C',x,mid,u,mid,u,to].join(' ');
}
function measure(){
 const coords=[...poses.values()];
 const x=Math.min(...coords.map(n=>n.x)), y=Math.min(...coords.map(n=>n.y));
 const right=Math.max(...coords.map(n=>n.x+n.w)),bottom=Math.max(...coords.map(n=>n.y+n.h));
 return {x,y,w:right-x,h:bottom-y};
}
function viewport(){const r=svg.getBoundingClientRect();return {width:Math.max(1,r.width),height:Math.max(1,r.height),left:r.left,top:r.top};}
function view(){
 const v=viewport(), scale=camera.scale, w=v.width/scale,h=v.height/scale;
 rendered={x:camera.x-w/2,y:camera.y-h/2,w,h};
 svg.setAttribute('viewBox',[rendered.x,rendered.y,w,h].join(' '));
}
function fit(){
 const v=viewport();
 camera={x:bounds.x+bounds.w/2,y:bounds.y+bounds.h/2,scale:Math.min(1.3,v.width/(bounds.w+100),v.height/(bounds.h+105))};
 view();
}
function zoom(factor,point){
 const next=Math.max(.035,Math.min(5,camera.scale*factor));
 if(point){
  const dx=point.x-camera.x,dy=point.y-camera.y;
  camera.x=point.x-dx*camera.scale/next;camera.y=point.y-dy*camera.scale/next;
 }
 camera.scale=next;view();
}
function graphPoint(p){
 const v=viewport();return{x:rendered.x+(p.x-v.left)*rendered.w/v.width,y:rendered.y+(p.y-v.top)*rendered.h/v.height};
}
function draw(chart,id){
 contacts.clear();gesture=null; selected=null;current=chart;index=id;
 $('diagramTitle').textContent=chart.title;
 $('description').textContent=chart.description;
 $('mode').textContent=id===null?'LOCAL FILE · NOT UPLOADED':'PUBLIC SOURCE';
 const scope=$('scope');
 scope.replaceChildren(document.createTextNode(id===null?'Local file · nothing is uploaded. Switching maps clears it. ':'Public inventory includes Hapa atlas summaries. For the fuller connection map, choose Open Flowcraft JSON. '));
 const jump=el('a','Browse Node Cards ↓');jump.href='#directory';scope.append(jump);
 $('search').value='';
 for(const b of $('maps').children)b.setAttribute('aria-pressed',String(Number(b.dataset.map)===index));
 byId=new Map(chart.nodes.map(n=>[n.id,n]));
 poses=new Map(chart.nodes.map(n=>[n.id,{...n,h:Math.max(n.h,55),w:Math.max(n.w,85)}]));
 nodeEl=new Map();edgeEl=[];
 const a=document.createDocumentFragment();
 for(const e of chart.edges){
  const p=tag('path',{d:path(poses.get(e.from),poses.get(e.to)),class:'wire'+(e.dashed?' dash':'')});
  const t=tag('title');t.textContent=byId.get(e.from).label+' → '+byId.get(e.to).label+': '+e.label;p.append(t);
  a.append(p);edgeEl.push([e,p]);
 }
 $('links').replaceChildren(a);
 const b=document.createDocumentFragment();
 for(const n of poses.values()){
  const g=tag('g',{class:'node '+(['data','ops','media'].includes(n.type)?n.type:''),'data-id':n.id,tabindex:'0',role:'button','aria-label':nodeTitle(n)});
  const box=tag('rect',{x:n.x,y:n.y,width:n.w,height:n.h,rx:11});g.append(box);
  const art=nodeArt(n),shift=art?19:0;
  if(art)g.append(tag('image',{x:n.x+6,y:n.y+5,width:32,height:Math.min(54,n.h-10),href:art.thumb,'aria-hidden':'true'}));
  const lines=words(nodeTitle(n),Math.max(10,Math.floor((n.w-22-shift*2)/8)));
  lines.forEach((r,i)=>{const t=tag('text',{x:n.x+n.w/2+shift,y:n.y+n.h/2+(i-(lines.length-1)/2)*16+4,'text-anchor':'middle'});t.textContent=r;g.append(t)});
  g.addEventListener('click',()=>{if(Date.now()>clickBlock){pick(n.id);if(matchMedia('(max-width:760px)').matches)$('diagramTitle').scrollIntoView({block:'nearest'});}});
  g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(n.id);}});
  b.append(g);nodeEl.set(n.id,g);
 }
 $('nodes').replaceChildren(b); bounds=measure(); fit(); buildDirectory();
 if(index!==null)pick(chart.nodes[0].id);else{filter();show();}
 if(index===0){const s=chart.nodes[0];camera.scale=Math.max(.48,camera.scale);camera.x=s.x+315;camera.y=s.y+Math.min(520,viewport().height/(2*camera.scale)-30);view();}
}
function filter(){
 const q=$('search').value.trim().toLowerCase(), hits=new Set();
 for(const n of byId.values())if(!q||[n.label,n.id,n.info?.description,n.info?.kind,n.info?.context,nodeArt(n)?.cue,...(index===null?[]:(n.info?.links??[]).map(x=>x.label))].join(' ').toLowerCase().includes(q))hits.add(n.id);
 for(const [id,g] of nodeEl){g.classList.toggle('dim',!hits.has(id));g.classList.toggle('hit',!!q&&hits.has(id));}
 for(const [e,p] of edgeEl){p.classList.toggle('hot',e.from===selected||e.to===selected);p.classList.toggle('dim',!!q&&!hits.has(e.from)&&!hits.has(e.to));}
 $('status').textContent=q?hits.size+' matching nodes · Enter to jump to the first match':byId.size+' nodes · '+edgeEl.length+' links · drag to pan';
 for(const [id,c] of cards)c.hidden=!hits.has(id);
 $('directoryCount').textContent=(q?hits.size+' of ':'')+byId.size+' nodes';
 return [...hits];
}
function nodeRepo(n){
 const repo=index===null?(Object.hasOwn(repos,n.id)?repos[n.id]:null):n.info?.repo;
 return typeof repo==='string'&&/^[A-Za-z0-9_.-]+$/.test(repo)?repo:null;
}
function buildDirectory(){
 cards=new Map();
 const list=document.createDocumentFragment();
 for(const n of current.nodes){
  const c=el('article','','directory-card'), info=index===null?null:n.info;
  const art=nodeArt(n); const heading=el('h3');const name=el('button',nodeTitle(n),'directory-name');
  name.addEventListener('click',()=>{pick(n.id);locate(n.id);$('diagramTitle').scrollIntoView({block:'nearest'});});
  heading.append(name);
  const top=el('div','','deck-card-top'), titles=el('div');
  titles.append(el('p',info?.kind||'LOCAL CHART','eyebrow'),heading,el('p',info?.description||n.notes||'No description supplied.','note'));
  if(art){
   c.classList.add('has-node-card');
   const inspect=el('button','','gallery-art');inspect.type='button';
   inspect.setAttribute('aria-label','View illustrated card: '+nodeTitle(n));inspect.append(artImg(art,'thumb'));
   inspect.addEventListener('click',()=>openCard(n));top.append(inspect);
  }
  top.append(titles);c.append(top);
  if(info?.context)c.append(el('p',info.context,'directory-context'));
  if(art)c.append(el('p',art.cue,'image-cue'));
  if(info?.origin==='atlas-summary'&&!info?.links?.length)c.append(el('p','Hapa atlas summary · no public repo linked.','directory-context'));
  const repo=nodeRepo(n);
  if(repo)c.append(link('Open repository ↗','https://github.com/calderwong/'+repo));
  else if(info?.source)c.append(link('Read published source ↗',info.source));
  appendNodeLinks(c,info);
  cards.set(n.id,c);list.append(c);
 }
 $('directoryList').replaceChildren(list);
}
function section(title,body){
 const box=el('section','','node-detail');
 box.append(el('h4',title),el('p',body,'note'));
 return box;
}
function link(title,href){
 const a=el('a',title,'detail-link');
 a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a;
}
function appendNodeLinks(container,info){
 for(const entry of info?.links??[])container.append(link(entry.label+' ↗',entry.url));
}
const dialog=$('card-dialog');
$('close-card').addEventListener('click',()=>dialog.close());
function openCard(n){
 const art=nodeArt(n);if(!art)return;
 const img=artImg(art,'art',art.cue,false);
 const details=el('div','','full-card-text'),t=el('h2',nodeTitle(n));t.id='full-card-title';
 details.append(el('p','HAPA · NODE CARD','eyebrow'),t,section('What it does',n.info?.description||n.notes),section('Read the image',art.cue));
 if(n.info?.context)details.append(section('How it fits',n.info.context));
 const arcana=index===0?tarotLinks(n.id):null;if(arcana)details.append(arcana);
 const connections=current.edges.filter(e=>e.from===n.id||e.to===n.id);
 if(connections.length){
  const l=el('ul');
  for(const e of connections){const other=byId.get(e.from===n.id?e.to:e.from);l.append(el('li',(e.from===n.id?'To ':'From ')+other.label+': '+e.label));}
  details.append(el('h3','Mapped connections'),l);
 }
 const repo=nodeRepo(n);
 if(repo)details.append(link('Open repository ↗','https://github.com/calderwong/'+repo));
 appendNodeLinks(details,n.info);
 details.append(link('Open card artwork ↗',art.art));
 $('full-card').replaceChildren(img,details);
 dialog.showModal();
}
const teaches=new Map();
for(const d of window.LOOM_TAROT?.decks??[]){
 for(const c of d.cards){
  for(const id of new Set([c.node,...c.secondary])){
   if(!teaches.has(id))teaches.set(id,[]);
   teaches.get(id).push({card:c,deck:d});
  }
 }
}
function tarotLinks(id){
 const matches=teaches.get(id);if(!matches?.length)return null;
 const e=el('section','','node-detail tarot-teaches');
 e.append(el('h4','Play this node · VerseUs Tarot'));
 for(const {card,deck} of matches){
  e.append(link(card.title+' · '+deck.title,'tarot/index.html?deck='+encodeURIComponent(deck.id)+'&card='+encodeURIComponent(card.id)));
 }
 return e;
}
function show(){
 const p=$('selection');p.replaceChildren();
 if(selected===null){p.append(el('h3','Pick a node'),el('p','Select any shape or use Tab and Enter to inspect it.'));return;}
 const n=byId.get(selected);
 const info=index===null?null:n.info;
 p.append(el('p',info?.kind||'LOCAL CHART NODE','eyebrow'),el('h3',nodeTitle(n)));
 if(info)p.append(section('What it does',info.description));
 const art=nodeArt(n);
 if(art){
  const inspect=el('button','','inspector-art');inspect.type='button';
  inspect.setAttribute('aria-label','View full Node Card: '+nodeTitle(n));
  inspect.append(artImg(art,'art'),el('span','View full card ↗'));
  inspect.addEventListener('click',()=>openCard(n));p.append(inspect,section('Read the image',art.cue));
 }
 if(info){
  p.append(section('How it fits',info.context));
 }else{
  p.append(section('Chart notes',n.notes||'This chart does not supply a description for this node.'));
 }
 const sources=el('section','','node-detail references');
 sources.append(el('h4','Links'));
 // Imported charts contribute text only. Repo URLs are from a verified public allowlist.
 const repo=nodeRepo(n);
 if(repo)sources.append(link('Open '+repo+' on GitHub ↗','https://github.com/calderwong/'+repo));
 else sources.append(el('p','No verified public repository linked.'));
 if(info?.source)sources.append(link('Read published source ↗',info.source));
 appendNodeLinks(sources,info);
 if(info?.origin==='atlas-summary'&&!info?.links?.length)sources.append(el('p','Hapa atlas summary.'));
 p.append(sources);
 const arcana=index===0?tarotLinks(n.id):null;if(arcana)p.append(arcana);
 for(const [label,matching,to] of [
  ['Outgoing',current.edges.filter(e=>e.from===selected),'to'],
  ['Incoming',current.edges.filter(e=>e.to===selected),'from']]){
  if(!matching.length)continue;
  p.append(el('p',label+' · '+matching.length,'eyebrow'));const ul=el('ul');
  for(const e of matching.slice(0,100)){
   const li=el('li'), b=el('button',byId.get(e[to]).label);
   b.addEventListener('click',()=>{pick(e[to]);locate(e[to]);});li.append(b,el('small',e.label+(e.dashed?' · dashed':'')));ul.append(li);
  }
  p.append(ul);
 }
 if(!current.edges.some(e=>e.from===selected||e.to===selected))p.append(el('p','No connection is asserted for this node.'));
}
function pick(id){selected=id;for(const [key,g] of nodeEl){g.classList.toggle('selected',key===id);g.setAttribute('aria-pressed',String(key===id));}filter();show();}
function locate(id){const [x,y]=center(poses.get(id));camera={x,y,scale:Math.max(.65,camera.scale)};view();}
function normalized(d){
 if(!d||d.format!=='flowcraft'||!Number.isInteger(d.version)||d.version<1||d.version>6)throw Error('Choose an exported Flowcraft JSON chart.');
 if(!Array.isArray(d.nodes)||d.nodes.length<1||d.nodes.length>1000||!Array.isArray(d.edges)||d.edges.length>3000)throw Error('Expected 1–1,000 nodes and up to 3,000 links.');
 const seen=new Set(), text=(v,n)=>typeof v==='string'?v.slice(0,n):'';
 const nodes=d.nodes.map(n=>{
  if(!n||typeof n.id!=='string'||!n.id||n.id.length>80||seen.has(n.id)||!Number.isFinite(n.x)||!Number.isFinite(n.y)||Math.abs(n.x)>1e6||Math.abs(n.y)>1e6)throw Error('One or more node IDs or coordinates are invalid.');
  seen.add(n.id);
  const size=(v,alt)=>Number.isFinite(v)?Math.min(1600,Math.max(32,v)):alt;
  return{id:n.id,label:text(n.label,2000)||n.id,notes:text(n.notes,16000),x:n.x,y:n.y,w:size(n.w,215),h:size(n.h,70),
   type:['database','data'].includes(n.type)?'data':n.color==='rose'?'media':n.color==='amber'?'ops':'normal'};
 });
 const edges=d.edges.map(e=>{
  if(!e||!seen.has(e.from)||!seen.has(e.to))throw Error('A link points to an unknown node.');
  return {from:e.from,to:e.to,label:text(e.label,600)||'Unlabeled connection',dashed:e.dashed===true};
 });
 return {title:text(d.title,240)||'Local Flowcraft chart',description:text(d.description,16000)||'Opened from a file on this device.',nodes,edges};
}
$('file').addEventListener('change',async e=>{
 const f=e.target.files[0]; e.target.value='';
 if(!f)return;
 try{if(f.size>15*1024*1024)throw Error('This viewer supports text charts up to 15 MB. Use Flowcraft itself for media-heavy projects.');
  draw(normalized(JSON.parse(await f.text())),null);
 }catch(error){$('status').textContent='Could not open chart. '+error.message;}
});
maps.forEach((m,i)=>{const b=el('button',m.title+' ('+m.nodes.length+')');b.dataset.map=i;b.addEventListener('click',()=>draw(m,i));$('maps').append(b);});
$('fit').addEventListener('click',fit);$('in').addEventListener('click',()=>zoom(1.25));$('out').addEventListener('click',()=>zoom(.8));
$('search').addEventListener('input',filter);
$('search').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const h=filter()[0];if(h){pick(h);locate(h);nodeEl.get(h).focus();}}});
svg.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-Math.max(-125,Math.min(e.deltaY,125))*.0025),graphPoint({x:e.clientX,y:e.clientY}));},{passive:false});
const metric=()=>{const p=[...contacts.values()];return p.length>1?{x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2,d:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)}:p[0];};
svg.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;contacts.set(e.pointerId,{x:e.clientX,y:e.clientY});gesture=metric();streak=0;});
window.addEventListener('pointermove',e=>{
 if(!contacts.has(e.pointerId))return;
 contacts.set(e.pointerId,{x:e.clientX,y:e.clientY});
 const now=metric();if(!gesture)return;
 const dx=now.x-gesture.x,dy=now.y-gesture.y;streak+=Math.abs(dx)+Math.abs(dy);
 if(streak>5||now.d){
  svg.classList.add('dragging'); clickBlock=Date.now()+220;
  if(now.d&&gesture.d>1)zoom(now.d/gesture.d,graphPoint(now));
  camera.x-=dx/camera.scale;camera.y-=dy/camera.scale;view();
 }
 gesture=now;
});
for(const event of ['pointerup','pointercancel'])window.addEventListener(event,e=>{
 if(!contacts.has(e.pointerId))return;contacts.delete(e.pointerId);gesture=metric();
 if(!contacts.size)svg.classList.remove('dragging');
});
new ResizeObserver(()=>{if(camera)view()}).observe(svg);
draw(maps[0],0);
const requested=new URLSearchParams(location.search).get('node');
if(requested&&byId.has(requested)){ pick(requested); locate(requested); }

