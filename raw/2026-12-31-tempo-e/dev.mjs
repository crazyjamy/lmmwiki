import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const b=await chromium.launch({channel:'chrome'}),url='https://crazyjamy.github.io/playground/dustgame/',key='playground:tiny-dust-club-v1',ek=key+':E';
const test=async (width,lang)=>{
const ctx=await b.newContext({viewport:{width,height:width===1280?900:820},locale:lang,serviceWorkers:'block'}),p=await ctx.newPage();
p.setDefaultTimeout(9000);p.on('pageerror',e=>console.log('error',e.message));
const go=async suffix=>{await p.goto(url+suffix,{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(1400);if(await p.locator('#beginPlaying').isVisible())await p.click('#beginPlaying');await p.waitForTimeout(800)}
const read=async(k=ek,session=false)=>p.evaluate(([k,session])=>JSON.parse((session?sessionStorage:localStorage).getItem(k)),[k,session]);
const exportSave=async()=>{await p.click('#settings');const d=p.waitForEvent('download');await p.click('#export');const file=await d;return fs.readFileSync(await file.path(),'utf8')};
const load=async text=>{await p.setInputFiles('#import',{name:'example.json',mimeType:'application/json',buffer:Buffer.from(text)});await p.waitForTimeout(500)};
await go('?check=43a351e');const legacy=await exportSave();assert.equal(JSON.parse(legacy).schemaVersion,3);
const previous=await read(key);
await go('?tempo=E');console.log(width,await p.title(),await p.evaluate(()=>[...document.scripts].map(s=>s.src).filter(Boolean)),await p.locator('#glowTrigger').textContent());
assert((await read()).tempo);await p.screenshot({path:'dev-start'+width+'.png'});
await p.locator('#glowTrigger').press('Enter');await p.waitForTimeout(800);
const first=(await read()).pending;assert.equal(first.end-first.start,5000);
await p.reload();await p.waitForTimeout(5600);let s=await read();assert.equal(s.dusts[1].id,first.id);assert.equal(s.nextUid,3);
console.log(width,'first',first.id,s.gold,s.sparkles);
await p.screenshot({path:'dev-new'+width+'.png'});
if(width===390){
 const file=await exportSave();assert.equal(JSON.parse(file).schemaVersion,4);
 await load(legacy);assert.equal(await p.locator('#applyImport').count(),0);
 await load(file);await p.click('#applyImport');await p.waitForTimeout(1000);
 assert.equal((await read()).nextUid,3);console.log('E export, cross refusal, import ok');
 await go('?tempo=E&dev=1');console.log('practice',await p.locator('#practiceMode').count(),await p.evaluate(()=>Object.keys(sessionStorage)));
 assert(!(await read(key,true))?.tempo);
 if(!await p.locator('#practiceMode').count())await p.click('[data-dev-scenes]');
 await p.locator('#practiceMode').evaluate(el=>el.click());await p.waitForTimeout(2300);
 assert.equal((await read()).dusts[1].id,first.id);assert.equal(await p.evaluate(()=>sessionStorage.getItem('playground:dustgame-practice-mode')),null);
 console.log('back from practice',await p.locator('#glowTrigger').getAttribute('title'));
 await go('');await p.click('#settings');await load(file);assert.equal(await p.locator('#applyImport').count(),0);
 assert.equal((await read(key)).nextUid,previous.nextUid);assert.equal((await read()).nextUid,3);console.log('legacy preserved');
}
await ctx.close()
}
try{await Promise.all([test(390,'ko'),test(1280,'en')])}finally{await b.close()}
