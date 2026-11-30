#!/usr/bin/env node
/** Optional playtest launcher. Runs only on loopback; writes no VerseUs files or decks to localStorage. */
import { readFileSync as read, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { homedir } from 'node:os';
const here=dirname(fileURLToPath(import.meta.url)), pack=resolve(here,'..');
const [first, second]=process.argv.slice(2);
const repo=resolve(first??join(homedir(),'Desktop','hapa-verseUs-prototype')), port=Number(second??5207);
if(!Number.isInteger(port)||port<1024||port>65535)throw Error('Port must be 1024–65535.');
const from=(p)=>pathToFileURL(join(repo,p)).href;
const parse=p=>JSON.parse(read(p,'utf8'));
const book=parse(join(here,'deckbook.json')), setup=parse(join(here,'setups.json'));
const head=execFileSync('git',['-C',repo,'rev-parse','HEAD'],{encoding:'utf8'}).trim();
if(head!==setup.engineCommit)throw Error('This play kit is pinned to VerseUs '+setup.engineCommit+'. Use a checkout at that revision; the current commit is '+head+'.');
const touched=['src/hapa/presentation/app.js','src/hapa/presentation/renditions.js','src/hapa/rules','fixtures/hapa/content.js','fixtures/hapa/profiles.js'];
const diff=execFileSync('git',['-C',repo,'status','--porcelain','--',...touched],{encoding:'utf8'}).trim();
if(diff)throw Error('Rules, fixtures, or presentation files have local edits. Use an unmodified pinned checkout for this playtest.');
if(!existsSync(join(repo,'node_modules/vite/dist/node/index.js')))throw Error('VerseUs dependencies are not installed in that checkout. Set them up with its repo instructions first.');
const {createServer}=await import(from('node_modules/vite/dist/node/index.js'));
const bundle=parse(join(here,'loom.verseus-bundle.json')), arts=new Map(), renders={};
const manifest=parse(join(pack,'node-card-manifest.json'));
const nodeArt=new Map(manifest.cards.map(c=>[c.id,c.art]));
for(const deck of book.decks)for(const c of deck.cards){
 const path=c.art?'tarot/art/'+c.art+'.webp':nodeArt.get(c.node);
 if(!path||!(/^(art\/nodes\/|tarot\/art\/)[\w-]+\.webp$/.test(path)))throw Error('Invalid card art: '+c.id);
 const serving='/__loom-deck-art/'+path;
 arts.set(serving,join(pack,path));
 renders[c.id]={url:serving,title:c.title,deck:deck.title,owner:'Loom 🧵'};
}
function once(src,from,to){
 if(src.split(from).length!==2)throw Error('VerseUs differs from this playtest launcher: '+from);
 return src.replace(from,to);
}
const appFile=join(repo,'src/hapa/presentation/app.js'), artFile=join(repo,'src/hapa/presentation/renditions.js');
const page=read(join(here,'play-local.html'),'utf8');
const entry=read(join(here,'play-local.js'),'utf8');
const payload='export default '+JSON.stringify({bundle,setup,renders})+';';
const virtual='\0loom-arcana-play';
const plugin={
 name:'loom-arcana-local',enforce:'pre',
 configureServer(server){
  server.middlewares.use(async(req,res,next)=>{
   const pathname=(req.url??'').split('?')[0];
   if(pathname==='/'||pathname==='/loom-arcana.html'){
    try{res.setHeader('content-type','text/html; charset=utf-8');res.end(await server.transformIndexHtml('/loom-arcana.html',page));}catch(e){next(e);}
   }else if(arts.has(pathname)){
    res.setHeader('content-type','image/webp');res.end(read(arts.get(pathname)));
   }else next();
  });
 },
 resolveId(id){
  if(id==='/loom-arcana-entry.js')return virtual+'-entry';
  if(id==='loom-arcana-data')return virtual+'-data';
 },
 load(id){if(id===virtual+'-entry')return entry;if(id===virtual+'-data')return payload;},
 transform(src,id){
  if(id===appFile){
   src=once(src,'  async startMatch({ profileId =','  async startMatch({ loomArcana = null, profileId =');
   src=once(src,'profile, catalog: localCatalog(), decks: localDecks(profile), seed','profile, catalog: loomArcana?.catalog ?? localCatalog(), decks: loomArcana?.decks ?? localDecks(profile), seed');
   src=once(src,"      actions,\n      h('details', { class: 'details' }", "      def?.tarot ? h('div', { class: 'artcredit small' }, h('p', {}, def.tarot.flavor), h('p', {}, def.tarot.lesson), h('b', {}, 'Loom 🧵')) : null,\n      actions,\n      h('details', { class: 'details' }");
   return src;
  }
  if(id===artFile){
   src=once(src,'export function renditionFor(card) {',`const loomArt = new Map();
export async function loadLoomRenditions(entries) {
 const tasks = Object.entries(entries).map(([id,e])=>new Promise(resolve=>{
  const img=new Image();
  img.onload=()=>{loomArt.set(id,{...e,key:id,sourceCardId:id,img});resolve();};
  img.onerror=()=>resolve();
  img.src=e.url;
 }));
 await Promise.race([Promise.all(tasks),new Promise(r=>setTimeout(r,1500))]);
}
export function renditionFor(card) {
 if(loomArt.has(card?.abilityId))return loomArt.get(card.abilityId);`);
   return src;
  }
 },
};
const optionalGui=join(here,'play-deps');
const s=await createServer({root:repo,configFile:false,plugins:[plugin],resolve:{alias:{'lil-gui':join(optionalGui,'lil-gui.esm.min.js')}},cacheDir:join(homedir(),'.cache','hapa-loom-arcana-vite'),server:{host:'127.0.0.1',port,strictPort:true,open:false,cors:false,fs:{allow:[repo,optionalGui]}}});
await s.listen();
console.log('Loom’s local VerseUs playtest: http://127.0.0.1:'+port+'/loom-arcana.html');
