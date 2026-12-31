import {goldAmount} from './web/economy.mjs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {convertSky} from './web/one-sky.mjs';
import {createTempoState,mix} from './web/dust-engine.mjs';
import {DUSTS} from './web/dust-data.mjs';
const b=await chromium.launch({channel:'chrome'}),key='tiny-dust-club-v1:E';
async function test(n){
 const p=await b.newPage({viewport:{width:390,height:820}});p.setDefaultTimeout(5500);
 const s=convertSky(createTempoState());s.roomLevel=1+Math.ceil(n/2);s.tempo.freeUsed=true;
 while(s.dusts.length<n)s.dusts.push({...structuredClone(s.dusts[0]),uid:s.nextUid++});
 s.dusts[0].goldAt=Date.now()-500;
 assert(mix(s,{},Date.now(),()=>(DUSTS.findIndex(d=>d.id==='aurora')+.1)/50).ok);
 assert.equal(s.pending.end-s.pending.start,10800000);
 await p.route('**/*',r=>{const u=new URL(r.request().url());return u.hostname==='localhost'?r.fulfill({path:'web'+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort()});
 await p.addInitScript(([k,s])=>{if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify(s))},[key,s]);
 await p.goto('http://localhost/index.html?tempo=E');
 if(await p.locator('#beginPlaying').isVisible())await p.click('#beginPlaying');
 await p.waitForTimeout(1300);
 const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 const gold=p.locator('[data-collect-gold="1"]');await gold.evaluate(el=>el.click());await p.waitForTimeout(700);
 assert.equal((await read()).gold,60+goldAmount(s,s.dusts[0]));
 await p.locator('#roomQuestGuide').press('Enter');await p.waitForTimeout(700);
 console.log(n,'goal',(await p.locator('#modal').innerText()).slice(0,100).replaceAll('\n',' '));
 await p.click('#modal .close');await p.waitForTimeout(700);
 await p.locator('#adventureDoor').press('Enter');await p.waitForTimeout(800);
 console.log(n,'journal',(await p.locator('#modal').innerText()).slice(0,85).replaceAll('\n',' '));
 await p.reload();await p.waitForTimeout(1000);
 assert.deepEqual((await read()).pending,s.pending);assert.equal((await read()).gold,60+goldAmount(s,s.dusts[0]));console.log(n,'3h pending unchanged')
}
try{await Promise.all([3,6,12].map(test))}finally{await b.close()}
