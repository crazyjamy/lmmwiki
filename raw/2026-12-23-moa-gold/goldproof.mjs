import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {createState} from './web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from './web/player-settings.mjs';
const b=await chromium.launch({channel:'chrome'});
const url=process.argv[2]||'http://localhost:8531/index.html';
const run=process.argv[2]?'live':'local';
try{
await Promise.all([[375,'ko','batch'],[1280,'en','batch'],[320,'ko','reduce'],[390,'en','simple'],[360,'ko','single']].map(async ([width,locale,mode])=>{
 const p=await b.newPage({viewport:{width,height:812},locale,reducedMotion:mode==='reduce'?'reduce':'no-preference'});
 p.setDefaultTimeout(12500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const s=createState(Date.now());s.fairyOwned=true;s.roomLevel=30;s.dusts[0].xp=4;s.dusts[0].goldAt=Date.now()-1000;
 s.dusts.push({...s.dusts[0],uid:2});s.nextUid=3;const t=Date.now()-30000;s.adventures=[{uid:2,route:'bookshelf',start:t,end:t+20000}];
 await p.addInitScript(([s,key,prefs])=>{if(!localStorage.getItem('tiny-dust-club-v1')){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(prefs))}},[s,PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:mode!=='simple'}]);
 if(run==='local')await p.route('**/*',r=>{const u=new URL(r.request().url());return u.hostname==='localhost'?r.fulfill({path:'web'+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort()});
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.click('#beginPlaying');
 const moa=p.locator('#fairyCollect');
 await p.locator('#fairyCollect [data-mood=joy]').waitFor();
 const box=await moa.boundingBox();
 const before=await p.locator('#gold').innerText();
 const sample=()=>p.evaluate(()=>{
 const m=document.querySelector('#fairyCollect svg'),g=document.querySelector('.currency-gain');
 return {mood:m.dataset.mood,shade:getComputedStyle(m.querySelector('.moa-warm')).stopColor,
 anim:m.getAnimations({subtree:true}).filter(a=>a.animationName==='moa-glint').length,
 gap:g?m.getBoundingClientRect().left-g.getBoundingClientRect().right:null,
 gold:document.querySelector('#gold').textContent,disabled:m.closest('button').disabled};
 });
 if(mode==='single'){const coin=await p.locator('[data-collect-gold]').first().boundingBox();await p.mouse.click(coin.x+coin.width/2,coin.y+coin.height/2)}else await moa.click();
 if(mode!=='single')await p.locator('#fairyCollect [data-mood=proud]').waitFor();
 await p.waitForTimeout(670);
 const peak=await sample();
 console.log(run,width,mode,JSON.stringify(peak));
 await p.screenshot({path:'/tmp/'+run+'moa'+width+'.png'});
 assert.equal(peak.mood,mode==='single'?'calm':'proud');
 assert.equal(peak.anim,mode==='batch'?1:0);
 if(mode!=='single'){assert(peak.gap!==null&&peak.gap>=0);assert.notEqual(peak.shade,'rgb(173, 71, 107)')}
 assert.equal(peak.disabled,true);assert.notEqual(peak.gold,before);
 await p.mouse.click(box.x+box.width/2,box.y+box.height/2);
 await p.waitForTimeout(2550);
 const after=await sample();
 assert.equal(after.gold,peak.gold);assert.equal(after.mood,'calm');assert.equal(after.shade,'rgb(173, 71, 107)');
 assert.deepEqual(await moa.boundingBox(),box);
 if(width===375){
 await p.reload({waitUntil:'domcontentloaded'});
 await p.locator('#fairyCollect [data-mood]').waitFor();
 assert.equal((await sample()).gold,peak.gold);
 assert.notEqual((await sample()).mood,'proud');
 }
 assert.deepEqual(errors,[]);
 console.log(width,'PASS');
}));
}finally{await b.close()}
