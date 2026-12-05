import test from 'node:test';
import assert from 'node:assert/strict';
import {catalog,packs,catalogCount,findCatalog,entryVariables,fillEntry,appendCatalog,catalogItemId} from '../src/catalog/index.js';
import {blank,makeItem,validate,TYPES} from '../src/model.js';
test('450 catalog entries in 19 distinct collections, complete and unique',()=>{
 assert.equal(catalogCount,450); assert.equal(packs.length,19);
 assert.equal(new Set(catalog.map(e=>e.id)).size,catalogCount);
 assert.equal(new Set(packs.map(p=>p.id)).size,packs.length);
 for(const pack of packs){assert(pack.entries.length);assert(pack.sources.every(s=>s.startsWith('https://')));for(const e of pack.entries){assert.equal(e.pack,pack.id);assert(TYPES.includes(e.kind));assert(e.title.trim()&&e.description.trim()&&e.body.trim());if(e.kind==='Prompt'){assert(e.body.includes('## Assignment'));assert(e.body.includes('## Deliverables'));assert(e.body.includes('## Verification'));}}}
});
test('research-specific search and pack/type filters',()=>{
 assert.equal(findCatalog('', 'websites').length,55);
 assert.equal(findCatalog('', 'anti-slop').length,25);
 assert(findCatalog('unslop anything')[0].title.toLowerCase().includes('unslop anything'));
 assert(findCatalog('godot').some(e=>e.pack==='games'));
 assert(findCatalog('RAG').some(e=>e.pack==='ai-rag'));
 assert(findCatalog('','code-recipes','SQL').length>=3);
 assert.equal(findCatalog('does-not-exist-abcxyz').length,0);
});
test('customize only template entries and preserve missing variables',()=>{
 const e=findCatalog('', 'websites')[0];
 assert.deepEqual(entryVariables(e),['project','audience_and_content','stack_and_constraints']);
 const body=fillEntry(e,{project:'Example Studio'});
 assert(body.includes('Example Studio'));assert(body.includes('{{audience_and_content}}'));
 const code=findCatalog('','code-recipes','Code')[0];assert.deepEqual(entryVariables(code),[]);assert.equal(fillEntry(code,{project:'test'}),code.body);
});
test('import all preserves existing snippets, validates and deduplicates',()=>{
 const base=blank();base.items=[makeItem({title:'My custom snippet'})];base.vaults.push('Work');
 const result=appendCatalog(base,catalog.map(e=>e.id),'Work');
 assert.equal(result.added,catalogCount);assert.equal(result.data.items.length,catalogCount+1);
 assert.equal(base.items.length,1);assert.deepEqual(result.data.items.at(-1),base.items[0]);
 assert.equal(validate(result.data),result.data);
 assert(result.data.items.slice(0,catalogCount).every(i=>i.vault==='Work'&&i.tags.includes('catalog')));
 const second=appendCatalog(result.data,catalog.map(e=>e.id),'Personal');assert.equal(second.added,0);
 assert.deepEqual(second.data.items,result.data.items);
 assert.throws(()=>appendCatalog(base,['unknown']));assert.throws(()=>appendCatalog(base,[catalog[0].id],'missing'));
 assert(result.data.items.some(i=>i.id===catalogItemId(catalog[0])));
});
