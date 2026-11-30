import { readFileSync as read, writeFileSync as write, mkdirSync as mkdir } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const [repoArg,siteArg,folderArg='/tmp']=process.argv.slice(2);
assert(repoArg&&siteArg,'node build-decks.mjs <VerseUs checkout> <Explorer checkout> [authored data directory]');
const repo=resolve(repoArg), site=resolve(siteArg), out=join(site,'tarot');
const js=async p=>import(pathToFileURL(join(repo,p)));
const { CATALOG }=await js('fixtures/hapa/content.js');
const { DEFAULT_PROFILE_ID, profileById }=await js('fixtures/hapa/profiles.js');
const { validateContent, validateProfile }=await js('src/hapa/rules/validate.js');
const { clone, fingerprint }=await js('src/hapa/rules/encoding.js');
const { exportBundle, loadBundle, bundleText, definitionHash }=await js('src/hapa/adapters/content.js');
const { createSession, openTick, playMatch, verifyReplay }=await js('src/hapa/rules/session.js');
const { HeuristicBot }=await js('src/hapa/controllers/heuristic-bot.js');
const { individualProtection }=await js('src/hapa/rules/combat.js');
const readJson=p=>JSON.parse(read(p,'utf8'));
const source=(await import('node:child_process')).execFileSync('git',['-C',repo,'rev-parse','HEAD'],{encoding:'utf8'}).trim();
const expected='7af6147ab9a854134006d23875070c021bf1b6d6';
assert.equal(source,expected,'VerseUs source differs: audit before rebuilding');
const profile=profileById(DEFAULT_PROFILE_ID);
const inventory=readJson(join(site,'public-inventory.json'));
const nodeSet=new Set(inventory.map(n=>n.id));
const creators={ id:'hapa:loom', kind:'author_mark', label:'Loom 🧵' };
const names=['The Fool','The Magician','The High Priestess','The Empress','The Emperor','The Hierophant','The Lovers','The Chariot','Strength','The Hermit','Wheel of Fortune','Justice','The Hanged Man','Death','Temperance','The Devil','The Tower','The Star','The Moon','The Sun','Judgement','The World'];
const suits=['wands','cups','swords','pentacles'];
const ranks=['Ace',...Array.from({length:9},(_,i)=>String(i+2)),'Page','Knight','Queen','King'];
const colors=['red','blue','green','orange','yellow','purple','black','white'];
const family={damage:'fixture.ember_strike',counter:'fixture.blue_denial',formation:'fixture.wheel_formation',tide:'fixture.row_mana_double',resource:'fixture.resource_only'};
const decks=[
 {id:'tidemark',title:'Tidemark Concord',theme:'Know what is true. Choose what to hold.',palette:'blue-green',plan:['Evidence Line','Common Lantern']},
 {id:'sunwake',title:'Sunwake Expedition',theme:'Spend to move. Keep enough to return.',palette:'orange-purple',plan:['Dawn Run','Banked Ember']}
];
const titleCase=s=>s[0].toUpperCase()+s.slice(1);
const catalog=clone(CATALOG);
const many=new Set();
const arcArt={'tidemark:11':'tidemark-justice','sunwake:14':'sunwake-bank-ember'};
const fullDecks=decks.map((deck,j)=>{
 const records=readJson(join(folderArg,'hapa-tarot-'+deck.id+'.json'));
 assert.equal(records.length,78);
 const covered=new Set(),slots=new Set();
 const cards=records.map((m)=>{
   const major=m.arcana==='major';
   assert(major||m.arcana==='minor'); assert(nodeSet.has(m.node),m.node); covered.add(m.node); many.add(m.node);
   for(const extra of m.secondary??[])assert(nodeSet.has(extra),extra);
   assert(colors.includes(m.color)&&m.author==='Loom 🧵');
   assert(m.title.length>2&&m.flavor.length>10&&m.lesson.length>14);
   assert(major?(Number.isInteger(m.rank)&&m.rank>=0&&m.rank<=21&&m.suit===null):(suits.includes(m.suit)&&ranks.includes(String(m.rank))));
   const i=major?m.rank:ranks.indexOf(String(m.rank));
   const key=major?'major-'+String(i).padStart(2,'0'):m.suit+'-'+String(i+1).padStart(2,'0');
   assert(!slots.has(key)); slots.add(key);
   const name=major?names[i]:String(m.rank)+' of '+titleCase(m.suit);
   const label=major&&m.title.toLowerCase().startsWith(name.toLowerCase())?m.title:name+' · '+m.title;
   const id='loom.'+deck.id+'.'+key;
   const op=major?'guard':(m.op in family?m.op:'resource');
   let parent, d, words;
   if(major){
      const scope=(j===0?(i%4===1):(i%4!==1))?'bound_party':'column_parties';
      const channel=['blue','purple','white','black'].includes(m.color)?'magic':'physical';
      const faces=deck.id==='sunwake'&&i===14?['rear']:([['front'],['left','right'],['rear'],['above'],['below'],['front']])[(i*7+j*2)%6];
      parent=CATALOG.cards[scope==='bound_party'?'fixture.bound_standard':'fixture.column_standard'];
      d=clone(parent);d.operations=[{type:'protection_modifier',channel,faces,amount:1,scope}];
      words='Setup, no Mana. While this Major remains, '+(scope==='bound_party'?'the Mount that started in front of this card keeps':'friendly parties centered in its column gain')+' +1 '+titleCase(channel)+' Defense against hits from '+faces.join(' or ')+'. Applies once per eligible hit.';
   }else{
      parent=CATALOG.cards[family[op]];d=clone(parent);
      if(op==='damage'){
       const power=i>=9?3:2, hit=i===7?2:1, p=hit===2?1:power;
       d.operations=[{...d.operations[0],power:p,hits:hit,channel:m.color==='yellow'||m.color==='green'||m.color==='black'?'physical':'magic',incomingFace:['front','left','right','rear','front'][(i+j)%5]}];
       d.cost.mana=i>=9?{[m.color]:2,[m.color==='blue'?'orange':'blue']:1}:{[m.color]:2};
      } else if(op==='counter'){
       d.cost.mana=i>=10&&m.color!=='blue'?{blue:1,[m.color]:1}:{blue:2};
      } else if(op==='tide'){
       d.cost.mana=j===0?{blue:2}:{blue:1,orange:1};
      }
   }
   Object.assign(d,{id,revision:1,title:label,color:m.color,wording:'authored',lineage:{creator:creators,parents:[{id:parent.id,revision:parent.revision,hash:definitionHash(parent),creator:parent.lineage.creator}],sourceHapaCard:null}});
   const cost=Object.entries(d.cost.mana).map(([c,v])=>v+' '+titleCase(c)).join(' + ');
   if(op==='damage'){const a=d.operations[0];words='Consume this Minor and pay '+cost+'. An active-column friendly party deals '+a.hits+(a.hits===1?' hit':' hits')+' of '+a.power+' '+titleCase(a.channel)+' from '+a.incomingFace+' to one living enemy member in any of the eight adjacent territories at the same height. Counterable.';}
   if(op==='counter')words='Response: consume this Minor and pay '+cost+'. Counter a pending counterable Spell, using any living friendly party even outside the active columns, with no range limit. This response can be countered.';
   if(op==='formation')words='Consume this Minor. A friendly party in an active column immediately changes to a legal formation and facing. It cannot pull members out of hostile contact.';
   if(op==='tide')words='Consume this Minor and pay '+cost+' through an active-column friendly party. Place it in an empty friendly reserve slot for an enemy-half Mana row. While it remains, double that row’s Mana contribution to your newly minted cards. Counterable.';
   if(op==='resource')words='Supply or Burn only. Load the full printed Supply onto a friendly party, or Burn the printed Mana into your temporary pool. No attached ability.';
   d.text=words;
   d.tarot={deck:deck.id,arcana:m.arcana,rank:m.rank,suit:m.suit,archetype:name,primaryNode:m.node,secondaryNodes:m.secondary??[],flavor:m.flavor,lesson:m.lesson,mark:'🧵'};
   catalog.cards[id]=d;
   const art=major?arcArt[deck.id+':'+i]:null;
   return {id,slot:key,rank:m.rank,arcana:m.arcana,suit:m.suit,title:label,color:m.color,op,kind:d.category,words,flavor:m.flavor,lesson:m.lesson,node:m.node,secondary:m.secondary??[],art:art??null,mark:'Loom 🧵',mana:d.cost.mana};
 });
 for(const n of inventory.slice(j*50,j*50+50))assert(covered.has(n.id),deck.id+' lacks '+n.id);
 return {...deck,cards};
});
assert.deepEqual(many,nodeSet);
assert(validateContent(catalog).ok);assert(validateProfile(profile,catalog).ok);
mkdir(out,{recursive:true});
for(const deck of fullDecks){
 const bundle=exportBundle(catalog,deck.cards.map(c=>c.id),{exporter:creators});
 const imported=loadBundle(JSON.parse(bundleText(bundle)),CATALOG,{receivedFrom:creators.id});
 assert(imported.ok,imported.errors.join('; '));assert.equal(imported.received.length,78);
 write(join(out,deck.id+'.verseus-bundle.json'),bundleText(bundle)+'\n');
 deck.bundleHash=bundle.bundleHash;
}
const both=exportBundle(catalog,fullDecks.flatMap(d=>d.cards.map(c=>c.id)),{exporter:creators});
const bothImported=loadBundle(JSON.parse(bundleText(both)),CATALOG);
assert(bothImported.ok&&bothImported.received.length===156);
write(join(out,'loom.verseus-bundle.json'),bundleText(both)+'\n');
const byId=new Map(fullDecks.flatMap(d=>d.cards.map(c=>[c.id,c])));
const boardSuit=profile.board.columnMap.map(c=>c.suit);
const preferred=[['formation','tide','counter','formation','resource','damage','damage','resource','formation'],['damage','formation','counter','resource','tide','formation','damage','formation','resource']];
const chosen=[];
for(const [di,deck] of fullDecks.entries()){
 const used=new Set();
 const options=[];
 for(let variant=0;variant<2;variant++){
  const bindings={}, majors={};
  for(let j=0;j<9;j++){
    const c=profile.board.columnMap[j];
    const want=preferred[(variant+di)%2][j];
    const candidates=deck.cards.filter(x=>x.arcana==='minor'&&(c.suit==='wildcard'||x.suit===c.suit)&&!used.has(x.id));
    const home=di===0?c.colorA:c.colorA; // after seat-relative reflection both seats see the same home cost palette
    const score=x=> (x.op===want?8:0)+(x.mana[home]?2:0)+(x.color===home?1:0)-(Object.values(x.mana).reduce((a,b)=>a+b,0)>2?1:0);
    candidates.sort((a,b)=>score(b)-score(a)||a.id.localeCompare(b.id));
    const selected=candidates[0];assert(selected);bindings[j+1]=selected.id;used.add(selected.id);
  }
  const indices=di===0?(variant===0?[2,7,11,21]:[5,8,14,19]):(variant===0?[0,7,17,19]:[4,9,14,21]);
  const columns=variant===0?[2,3,5,8]:[1,4,6,9];
  for(const [index,cardRank] of indices.entries()){const c=deck.cards.find(x=>x.arcana==='major'&&x.rank===cardRank);assert(c);majors[columns[index]]=c.id;}
  options.push({id:deck.id+'-'+(variant+1),name:deck.plan[variant],deck:deck.id,bindings,majors});
 }
 deck.formations=options; chosen.push(...options);
}
const sources={verseUs:'https://github.com/calderwong/hapa-verseUs-prototype/tree/'+source,tarot:'Tidemark Concord and Sunwake Expedition reinterpret, rather than replace, the existing Hapa Tarot prototype.'};
const plans={schemaVersion:1,kind:'hapa-verseus-loom-setups',author:creators,profile:DEFAULT_PROFILE_ID,engineCommit:source,sources,setups:chosen};
for(const s of plans.setups){
 assert.equal(Object.keys(s.bindings).length,9);
 for(const [col,id] of Object.entries(s.bindings))assert(boardSuit[Number(col)-1]==='wildcard'||boardSuit[Number(col)-1]===byId.get(id).suit);
 for(const id of Object.values(s.majors))assert.equal(byId.get(id).kind,'major');
}
const summaries=[];
for(const [a,b,seed] of [[0,2,7],[2,0,7],[1,3,11],[3,1,11]]){
 const su={A:chosen[a],B:chosen[b]}, deckSetup=Object.fromEntries(Object.entries(su).map(([seat,{bindings,majors}])=>[seat,{bindings,majors}]));
 const session=createSession({matchId:'loom-tarot-'+a+'-'+b,profile,catalog:bothImported.catalog,decks:deckSetup,seed});
 for(const seat of ['A','B']) for(const [col,id] of Object.entries(su[seat].majors)){
  const state=session.state;const c=state.cards[state.players[seat].bank.major[col]];assert.equal(c.abilityId,id);
  const e=Object.values(state.effects).find(x=>x.source===c.id);assert(e?.active);
  const m=Object.values(state.members).find(m=>m.party===seat+'.mount.C'+col);
  assert(m&&individualProtection(state,session.ctx,m,e.channel,e.faces[0]).sources.some(s=>s.source===e.id));
 }
 const bots={A:new HeuristicBot({seat:'A',seed:seed*2+1}),B:new HeuristicBot({seat:'B',seed:seed*2+2})};
 const result=playMatch(session,bots,{tickBudget:14});
 const verified=verifyReplay(JSON.parse(JSON.stringify(session.replay)));assert(verified.ok);
 const mints=session.events.filter(e=>e.kind==='card_minted'||e.type==='card_minted');
 const abilityUse=session.events.filter(e=>['ability_resolved','ability_countered'].includes(e.kind??e.type));
 assert(mints.length>0);
 summaries.push({A:su.A.name,B:su.B.name,seed,ticks:verified.ticks,result:result.result,verified:verified.ok,minted:mints.length,resolvedOrCountered:abilityUse.length});
}
const book={schemaVersion:1,title:'Loom’s Hapa Arcana',author:creators,engineCommit:source,profile:DEFAULT_PROFILE_ID,counts:{decks:2,cards:156,nodePrimaries:many.size},sources,decks:fullDecks};
write(join(out,'setups.json'),JSON.stringify(plans,null,2)+'\n');
write(join(out,'deckbook.json'),JSON.stringify(book,null,2)+'\n');
write(join(out,'deckbook.js'),'window.LOOM_TAROT = '+JSON.stringify(book)+';\n');
write(join(out,'playtest-evidence.json'),JSON.stringify({engineCommit:source,profile:DEFAULT_PROFILE_ID,method:'Four bounded heuristic checks with seats swapped. Every placed Major was checked against real protection; all deck bytes imported through the stock engine adapter. Not balance or full human acceptance.',summaries},null,2)+'\n');
console.log(JSON.stringify({cards:156,coverage:many.size,profile:DEFAULT_PROFILE_ID,rank0:byId.get('loom.tidemark.major-00')?.title,summaries}));
