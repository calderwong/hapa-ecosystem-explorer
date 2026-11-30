'use strict';
const $=id=>document.getElementById(id), COLORS={red:'#dd4a50',blue:'#417dce',green:'#46a779',orange:'#ee8c37',yellow:'#f3c451',purple:'#9754c8',black:'#9394a9',white:'#eadfc8'};
let cards=[],deck='rainbow',db=null;
const make=(tag,value='',className='')=>{const x=document.createElement(tag);x.textContent=value;if(className)x.className=className;return x;};
const names=c=>[c.tarot,c.title,c.dao,c.tarot_alignment,c.reversed_shadow,c.teaching].join(' ').toLowerCase();
function sprite(card,idx,width,height){
 const el=make('div','','sprite');const col=idx%8,row=Math.floor(idx/8);
 el.style.width=width+'px';el.style.height=height+'px';
 el.style.backgroundImage="url('art/"+card.deck+"-thumb-sheet.webp')";
 el.style.backgroundSize=(8*width)+'px '+(10*height)+'px';
 el.style.backgroundPosition=(-col*width)+'px '+(-row*height)+'px';
 el.role='img';el.setAttribute('aria-label',card.tarot+' — '+card.title);return el;
}
function detail(c){
 const shell=$('detail');shell.replaceChildren();
 const idx=cards.filter(x=>x.deck===c.deck).findIndex(x=>x.id===c.id);
 shell.append(sprite(c,idx,280,420));const t=make('div','','longtext');
 t.append(make('p',c.tarot+' · '+c.dao.toUpperCase(),'status'),make('h2',c.title),make('p',c.flavor));
 const fields=[['Tarot meaning',c.tarot_alignment],['Shadow / reversal',c.reversed_shadow],['Lesson',c.teaching],['Original proposed mechanic',c.mechanic.rule],['Operation family',c.mechanic.engine_op],['Mechanic status','Original design proposal. A separately versioned V1 playable effect is available through the complete 156-card EMBER Original Hapa Versus bundle; the exact live rule may differ from this source proposal.']];
 for(const [label,value] of fields){t.append(make('h3',label),make('p',value||''));}
 shell.append(t);$('card-dialog').showModal();
}
function render(){
 for(const b of document.querySelectorAll('[data-deck]'))b.setAttribute('aria-pressed',String(b.dataset.deck===deck));
 const q=$('search').value.trim().toLowerCase(),kind=$('kind').value,color=$('color').value;
 const full=cards.filter(c=>c.deck===deck);
 const results=full.filter(c=>(!kind||c.arcana===kind||c.tarot_suit===kind)&&(!color||c.color===color)&&(!q||names(c).includes(q)));
 $('count').textContent=results.length+' of 78 '+(deck==='rainbow'?'Rainbow':'EMBER')+' cards';
 const out=document.createDocumentFragment();
 for(const c of results){const i=full.indexOf(c),tile=make('button','','card-tile');tile.type='button';tile.style.setProperty('--accent',COLORS[c.color]);
 tile.append(sprite(c,i,160,240),make('h3',c.title),make('p',c.tarot+' · '+c.dao));
 tile.onclick=()=>detail(c);out.append(tile);}
 $('gallery').replaceChildren(out);
}
for(const b of document.querySelectorAll('[data-deck]'))b.onclick=()=>{deck=b.dataset.deck;render();};
for(const id of ['kind','color','search'])$(id).oninput=render;$('close').onclick=()=>$('card-dialog').close();
fetch('cardbook.json').then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json();}).then(data=>{
 db=data;cards=data.cards;if(cards.length!==156)throw Error('Incomplete cardbook');
 for(const [color,dao] of Object.entries(data.daos)){const o=make('option',color.toUpperCase()+' · '+dao.name);o.value=color;$('color').append(o);}
 render();
}).catch(e=>{$('count').textContent='Cardbook could not be loaded: '+e.message;});
