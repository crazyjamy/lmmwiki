import {chromium} from 'playwright-core';
import {createTempoState,createState} from './web/dust-engine.mjs';
import {convertSky} from './web/one-sky.mjs';
import {defaultPreferences,PREFS_KEY} from './web/player-settings.mjs';
import assert from 'node:assert/strict';
const b=await chromium.launch({channel:'chrome'});
const route=r=>{const u=new URL(r.request().url());return u.hostname==='localhost'?r.fulfill({path:'web'+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort()};
async function run(n,e,fail=false){
 const width=n%2?360:390,key='tiny-dust-club-v1'+(e?':E':''),url='http://localhost/index.html'+(e?'?tempo=E':'');
 const ctx=await b.newContext({viewport:{width,height:820}});await ctx.route('**/*',route);
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4500);
 const s=convertSky((e?createTempoState:createState)());s.roomLevel=100;
 s.dusts[0].xp=4;while(s.dusts.length<n)s.dusts.push({...structuredClone(s.dusts[0]),uid:s.nextUid++});
 s.dusts[0].goldAt=Date.now()-1000;
 await p.addInitScript(([s,k,pk,prefs])=>{if(!localStorage.getItem(k)){localStorage.setItem(k,JSON.stringify(s));localStorage.setItem(pk,JSON.stringify(prefs))}},[s,key,PREFS_KEY+(e?':E':''),{...defaultPreferences(),introSeen:true}]);
 try{
 await p.goto(url);if(await p.locator('#beginPlaying').isVisible())await p.click('#beginPlaying');
 let bubble=p.locator('[data-collect-gold="1"]');await bubble.waitFor();await p.waitForTimeout(900);
 const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 const before=await read();let other;
 if(fail)await p.evaluate(()=>{Storage.prototype.setItem=()=>{throw Error('quota')}});
 else if(e&&n===3){other=await ctx.newPage();await other.goto(url);await other.waitForTimeout(800)}
 const result=await p.evaluate(async()=>{
 const q=document.querySelector('[data-collect-gold="1"]'),start=performance.now(),frames=[],uids=new Set();
 let prev=start;
 q.click();q.click();
 while(prev-start<950){
  await new Promise(requestAnimationFrame);
  document.querySelectorAll('.drop-thanks').forEach(el=>uids.add(el.dataset.dust));
  const t=performance.now();frames.push(t-prev);prev=t;
 }
 return [Array.from(uids),frames.length,Math.round(Math.max(...frames))];
 });
 const after=await read();console.log(n,e,fail,...result,after.gold-before.gold,errors);
 assert.deepEqual(errors,[]);assert.deepEqual(result[0],e&&!fail?['1']:[]);
 assert.equal(after.gold-before.gold,fail?0:e?9:3);
 if(other){await other.locator('[data-collect-gold="1"]').first().evaluate(el=>el.click());await other.waitForSelector('.save-conflict');assert.equal((await read()).gold,after.gold);console.log('stale blocked')}
 }finally{await ctx.close()}
}
try{for(const n of [3,6,12,30,50])for(const e of [false,true])await run(n,e).catch(x=>console.log('FAIL',x.message.slice(0,180)));await run(3,true,true)}finally{await b.close()}
