import '@fontsource/cinzel/600.css';
import '@fontsource/crimson-pro/400.css';
import '@fontsource/pixelify-sans/400.css';
import { VersusApp } from '/src/hapa/presentation/app.js';
import { loadLoomRenditions } from '/src/hapa/presentation/renditions.js';
import { CATALOG } from '/fixtures/hapa/content.js';
import { loadBundle } from '/src/hapa/adapters/content.js';
import data from 'loom-arcana-data';
const q=id=>document.getElementById(id), setups=data.setup.setups;
for(const side of ['a','b']){
 const select=q('pick-'+side);
 for(const d of setups){const option=document.createElement('option');option.value=d.id;option.textContent=d.name;select.append(option);}
 select.value=setups[side==='a'?0:2].id;
}
const installed=loadBundle(data.bundle,CATALOG);
const msg=q('launch-message'), start=q('launch-tarot');
if(!installed.ok){start.disabled=true;msg.textContent=installed.errors.join('; ');}
const app=new VersusApp(q('app'));
let activePlan=null;
if(new URLSearchParams(location.search).get('debug')==='1')window.__loomTarot={app,get plan(){return activePlan;}};
start.onclick=async()=>{
 start.disabled=true;msg.textContent='Loading card faces and the battlefield…';
 try{
  const decks={};
  for(const seat of ['A','B']){
   const {bindings,majors}=setups.find(d=>d.id===q('pick-'+seat.toLowerCase()).value);
   decks[seat]={bindings,majors};
  }
  const ids=[...new Set(Object.values(decks).flatMap(d=>[...Object.values(d.bindings),...Object.values(d.majors)]))];
  await loadLoomRenditions(Object.fromEntries(ids.map(id=>[id,data.renders[id]])));
  activePlan=decks;
  await app.startMatch({profileId:data.setup.profile,seats:{A:'human',B:q('mode').value},seed:7,table:{avatarId:null,songIds:[]},loomArcana:{catalog:installed.catalog,decks}});
  q('tarot-stage').hidden=true;
 }catch(e){msg.textContent=e.message??String(e);console.error(e);start.disabled=false;}
};
