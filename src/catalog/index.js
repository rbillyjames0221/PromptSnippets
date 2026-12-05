import {makeItem,variableNames,renderTemplate} from '../model.js';
import {designPacks} from './design.js';
import {engineeringPacks} from './engineering.js';
import {platformPacks} from './platforms.js';
import {specialistPacks} from './specialists.js';
import {recipePacks} from './recipes.js';
const extraSources={
 architecture:['https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/'],
 frontend:['https://ui.shadcn.com/docs/official','https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Caching'],
 games:['https://docs.godotengine.org/en/stable/tutorials/best_practices/index.html'],
 devops:['https://opentelemetry.io/docs/concepts/']
};
export const packs=[...designPacks,...engineeringPacks,...platformPacks,...specialistPacks,...recipePacks].map(p=>({...p,sources:[...new Set([...p.sources,...(extraSources[p.id]||[])])]}));
export const catalog=packs.flatMap(p=>p.entries);
export const catalogCount=catalog.length;
export const packById=new Map(packs.map(p=>[p.id,p]));
export const entryById=new Map(catalog.map(e=>[e.id,e]));
const searchText=new Map(catalog.map(e=>[e.id,{title:e.title.toLowerCase(),meta:[e.title,e.description,e.kind,e.language,packById.get(e.pack).title,...e.tags].join(' ').toLowerCase(),body:e.body.toLowerCase()}]));
export function findCatalog(query='',packId='',kind=''){
 const words=(query.trim().toLowerCase().match(/"[^"]+"|\S+/g)||[]).map(x=>x.replace(/^"|"$/g,'')).filter(Boolean);
 return catalog.filter(e=>(!packId||e.pack===packId)&&(!kind||e.kind===kind)).map(e=>{
  const text=searchText.get(e.id);
  let score=0;
  for(const w of words){if(text.title.includes(w))score+=10;else if(text.meta.includes(w))score+=5;else if(text.body.includes(w))score+=1;else return null}
  return {entry:e,score};
 }).filter(Boolean).sort((a,b)=>b.score-a.score).map(x=>x.entry);
}
export const catalogItemId=e=>'catalog:'+e.id;
const extensions={Markdown:'md','Plain Text':'txt',TypeScript:'ts',JavaScript:'js',JSX:'jsx',CSS:'css',HTML:'html',Vue:'vue',Python:'py',Go:'go',Rust:'rs','C++':'cpp','C#':'cs',Kotlin:'kt',Swift:'swift',GDScript:'gd',SQL:'sql',Bash:'sh',PowerShell:'ps1',JSON:'json'};
export function entryVariables(e){return ['Prompt','Template','Workflow','Command','Config'].includes(e.kind)?variableNames([{content:e.body}]):[]}
export function fillEntry(e,values){return entryVariables(e).length?renderTemplate(e.body,values):e.body}
export function appendCatalog(data,ids,targetVault='Personal'){
 if(!data.vaults.includes(targetVault))throw Error('Select an existing vault.');
 const existing=new Set(data.items.map(i=>i.id)),folders=new Set(data.folders),additions=[];
 for(const id of new Set(ids)){const e=entryById.get(id);if(!e)throw Error('Unknown catalog entry.');
  const localId=catalogItemId(e);if(existing.has(localId))continue;
  const p=packById.get(e.pack),folder='Catalog · '+p.title;folders.add(folder);
  additions.push(makeItem({id:localId,title:e.title,type:e.kind,language:e.language,vault:targetVault,folder,tags:[...new Set(['catalog',...e.tags])],description:e.description+'\n\nReference reading (not copied source): '+p.sources.join(' · '),files:[{name:(e.kind==='Prompt'?'prompt':'snippet')+'.'+(extensions[e.language]||'txt'),content:e.body}]}));
  existing.add(localId);
 }
 if(data.items.length+additions.length>20000)throw Error('Vault item limit exceeded.');
 return {data:{...data,folders:[...folders],items:[...additions,...data.items]},added:additions.length};
}
