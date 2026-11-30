'use strict';
const $=id=>document.getElementById(id), data=window.LOOM_TAROT, nodeArt=window.NODE_VISUALS;
const div=(tag,text='',cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e;};
const anchor=(t,href)=>{const e=div('a',t);e.href=href;return e;};
const upper=s=>s.charAt(0).toUpperCase()+s.slice(1);
const pic=(c,full=false)=>{
 const p=div('img');p.src=c.art?(full?'art/':'art/thumb-')+c.art+'.webp':'../'+nodeArt[c.node][full?'art':'thumb'];
 p.width=full?640:144;p.height=full?960:216;p.loading=full?'eager':'lazy';p.decoding='async';p.alt=full?c.title:'';
 return p;
};
const url=new URLSearchParams(location.search), needle=url.get('card');
let active=data.decks.find(d=>d.id===url.get('deck'))?.id??data.decks.find(d=>d.cards.some(c=>c.id===needle))?.id??data.decks[0].id;
const deckBox=$('deck-select'), dialog=$('arcana-dialog');
for(const d of data.decks){
 const e=div('article','','tarot-cover '+d.palette);
 const im=div('img');im.src=d.coverArt||(d.coverNode&&nodeArt[d.coverNode]?'../'+nodeArt[d.coverNode].art:'art/'+d.id+'-cover.webp');im.alt='';im.width=640;im.height=960;im.decoding='async';
 const inner=div('div','','cover-ink');
 inner.append(div('p','22 MAJORS · 56 MINORS','eyebrow'),div('h2',d.title),div('p',d.theme));
 const select=div('button','Browse '+d.title);select.type='button';select.dataset.deck=d.id;select.onclick=()=>{active=d.id;render();$('cards').scrollIntoView({block:'start'});};
 const link=anchor('Download deck bundle ↗',d.id+'.verseus-bundle.json');link.download='';
 const plans=div('details','','setup-description');
 plans.append(div('summary','See the two starter setups'));
 const cards=new Map(d.cards.map(c=>[c.id,c.title]));
 for(const p of d.formations){
  const heading=div('h3',p.name), list=div('ol','','plan-list');
  for(const [col,id] of Object.entries(p.bindings)){
   const item=div('li','Minor: '+cards.get(id));
   if(p.majors[col])item.append(div('span',' · Major: '+cards.get(p.majors[col])));
   list.append(item);
  }
  plans.append(heading,list);
 }
 inner.append(select,link,plans);
 e.append(im,inner);deckBox.append(e);
}
function open(c){
 const block=$('arcana-detail'), copy=div('div','','arcana-copy'), title=div('h2',c.title);title.id='arcana-title';
 copy.append(div('p',(c.arcana==='major'?'MAJOR ARCANA · '+String(c.rank).padStart(2,'0'):'MINOR ARCANA · '+upper(c.suit))+' · '+upper(c.color),'eyebrow'),title,div('p',c.flavor,'flavor'),div('h3','Rules'),div('p',c.words),div('h3','Learn through play'),div('p',c.lesson));
 const nodes=div('div','','teaches-links');nodes.append(anchor('Open teaching node in flowchart ↗','../index.html?node='+encodeURIComponent(c.node)));
 for(const id of c.secondary)nodes.append(anchor('Related node: '+id+' ↗','../index.html?node='+encodeURIComponent(id)));
 const hash=anchor('Link to this card','?deck='+encodeURIComponent(active)+'&card='+encodeURIComponent(c.id));
 if(c.proposal){copy.append(div('h3','Future mechanic lab — not active'),div('p',c.proposal),div('h3','Research prompt'),div('p',c.research));}copy.append(nodes,hash,div('p',c.mark,'loom-signature'));
 block.replaceChildren(pic(c,true),copy);
 dialog.showModal();
}
$('arcana-close').onclick=()=>dialog.close();
function render(){
 for(const e of deckBox.querySelectorAll('button'))e.setAttribute('aria-pressed',String(e.dataset.deck===active));
 const d=data.decks.find(d=>d.id===active);
 const q=$('card-search').value.trim().toLowerCase(), f=$('arcana-filter').value;
 const list=d.cards.filter(c=>(!f||c.arcana===f||c.suit===f)&&[c.title,c.lesson,c.words,c.flavor,c.node,c.color,...c.secondary].join(' ').toLowerCase().includes(q));
 const frag=document.createDocumentFragment();
 for(const c of list){
  const tile=div('button','','arcana-tile hue-'+c.color);tile.type='button';
  const text=div('div','','tile-ink');
  text.append(div('p',c.arcana==='major'?'MAJOR · '+String(c.rank).padStart(2,'0'):upper(c.suit)+' · '+c.rank,'eyebrow'),div('h3',c.title),div('p',c.flavor,'flavor'),div('p',c.mark==='EMBER 🔥'?'🔥 EMBER':'🧵 Loom','loom-signature'));
  tile.append(pic(c),text);tile.addEventListener('click',()=>open(c));frag.append(tile);
 }
 $('card-count').textContent=d.title+' · '+list.length+' of '+d.cards.length+' cards';
 $('tarot-grid').replaceChildren(frag);
}
$('card-search').addEventListener('input',render);$('arcana-filter').addEventListener('change',render);
render();
if(needle){ const c=data.decks.find(d=>d.id===active).cards.find(c=>c.id===needle);if(c)open(c); }
