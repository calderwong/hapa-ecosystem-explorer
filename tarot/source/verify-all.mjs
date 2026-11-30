import assert from 'node:assert/strict';
import { readFileSync,writeFileSync } from 'node:fs';
import { resolve,join } from 'node:path';
import { pathToFileURL } from 'node:url';
const [repo,tarot]=process.argv.slice(2).map(x=>resolve(x));
const source=p=>import(pathToFileURL(join(repo,p)).href);
const {scenario}=await source('fixtures/hapa/scenarios.js');
const {CATALOG}=await source('fixtures/hapa/content.js');
const {profileById,DEFAULT_PROFILE_ID}=await source('fixtures/hapa/profiles.js');
const {loadBundle}=await source('src/hapa/adapters/content.js');
const {beginCount,resolveTick,validatePlan}=await source('src/hapa/rules/match.js');
const {createSession}=await source('src/hapa/rules/session.js');
const {individualProtection}=await source('src/hapa/rules/combat.js');
const {mintForecast}=await source('src/hapa/rules/economy.js');
const get=p=>JSON.parse(readFileSync(join(tarot,p),'utf8'));
const book=get('deckbook.json'), bundle=get('loom.verseus-bundle.json'), imp=loadBundle(bundle,CATALOG);
assert(imp.ok,imp.errors.join(','));
const cat=imp.catalog, prof=profileById(DEFAULT_PROFILE_ID), report={};
function resolvePlan(s,plan,chooser=()=>({pass:true})){
 const v=validatePlan(s.state,s.ctx,'A',plan);assert(v.ok,JSON.stringify(v.errors));
 const gen=resolveTick(s.state,s.ctx,{A:plan,B:[]});let x=gen.next();
 while(!x.done)x=gen.next(chooser(x.value));
 return x.value;
}
function fresh({far=false}={}){
 const s=scenario({profileId:DEFAULT_PROFILE_ID,catalog:cat,parties:[
   {id:'A.actor',owner:'A',mount:'castle',column:1,row:far?7:3,slots:{5:'center'}},
   {id:'B.target',owner:'B',mount:'castle',column:far?9:1,row:far?10:4,slots:{5:'center'}},
 ]});beginCount(s.state,s.ctx);return s;
}
function put(s,owner,col,defId,mana={}){
 const id=owner+'.tarot.'+col; const card={id,owner,column:col,localColumn:col,state:'available',abilityId:defId,ability:defId+'@1',supply:3*s.ctx.U,mana};
 s.state.cards[id]=card;s.state.players[owner].bank.minor[String(col)]=id;return id;
}
for(const c of book.decks.flatMap(x=>x.cards)){
 const d=cat.cards[c.id];
 report[c.op]=(report[c.op]??0)+1;
 if(c.arcana==='major'){
  const s=createSession({matchId:'loom-probe-'+d.id,profile:prof,catalog:cat,decks:{A:{majors:{1:d.id},bindings:prof.cards.bindings},B:{majors:{},bindings:prof.cards.bindings}},seed:3});
  const e=Object.values(s.state.effects).find(x=>x.definition===d.id+'@1');assert(e?.active);
  const member=Object.values(s.state.members).find(m=>m.party==='A.mount.C1');
  assert(individualProtection(s.state,s.ctx,member,e.channel,e.faces[0]).sources.some(t=>t.source===e.id&&t.amount===1));
  assert(!individualProtection(s.state,s.ctx,member,e.channel==='physical'?'magic':'physical',e.faces[0]).sources.some(t=>t.source===e.id));
  continue;
 }
 if(c.op==='resource'){
  for(const use of ['load_supply','burn']){
   const s=fresh(),id=put(s,'A',1,d.id,{red:1});
   const action=use==='load_supply'?{type:use,cardId:id,partyId:'A.actor'}:{type:use,cardId:id};
   const events=resolvePlan(s,[action]);assert(events.some(e=>e.cardId===id&&e.type===(use==='load_supply'?'supply_loaded':'card_burned')),JSON.stringify([c.id,events.filter(e=>e.cardId===id)]).slice(0,1400));
   assert.notEqual(s.state.cards[id].state,'available');
  }
  continue;
 }
 const s=fresh({far:c.op==='tide'});let id=put(s,'A',1,d.id), target={memberId:'B.target.s5'};
 s.state.players.A.pool={...d.cost.mana};
 if(c.op==='damage'){
  assert(resolvePlan(s,[{type:'play_ability',cardId:id,actorPartyId:'A.actor',target}]).some(e=>e.type==='card_damage'&&e.cardId===id),d.id);
 }else if(c.op==='formation'){
  assert(resolvePlan(s,[{type:'play_ability',cardId:id,actorPartyId:'A.actor',target:{facing:'E'}}]).some(e=>e.type==='formation_changed'&&e.cause===id),d.id);
 }else if(c.op==='tide'){
  const before=mintForecast(s.state,s.ctx,'A',1);
  assert(resolvePlan(s,[{type:'play_ability',cardId:id,actorPartyId:'A.actor',target:{row:6}}]).some(e=>e.type==='enchantment_placed'&&e.cardId===id),d.id);
  const after=mintForecast(s.state,s.ctx,'A',1);assert.equal(after.pips.find(p=>p.row===6).amount,2*before.pips.find(p=>p.row===6).amount);
 }else if(c.op==='counter'){
  id=put(s,'A',1,'fixture.ember_strike');
  s.state.players.A.pool={red:2};s.state.players.B.pool={...d.cost.mana};
  const response=put(s,'B',9,d.id);let answered=false;
  const ev=resolvePlan(s,[{type:'play_ability',cardId:id,actorPartyId:'A.actor',target}],r=>{
   if(answered||r.kind!=='response'||r.seat!=='B')return {pass:true};
   answered=true; return {cardId:response,actorPartyId:'B.target',target:{stackId:r.stack[0].id},burns:[]};
  });
  assert(ev.some(e=>e.type==='counter_applied')&&!ev.some(e=>e.type==='card_damage'&&e.cardId===id),d.id);
 }
}
const p=join(tarot,'playtest-evidence.json'), previous=get('playtest-evidence.json');
writeFileSync(p,JSON.stringify({...previous,definitionProbes:report,probeBoundary:'Prepared states, not naturally reached openings: every Major positive and off-channel case, each damage resolution, response counter, wheel turn, row mint multiplier, and resource-only card through both the load and burn actions.'},null,2)+'\n');
console.log(report);
