import {chromium} from 'playwright-core';
import {DUSTS} from './web/dust-data.mjs';
import {createTempoState} from './web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from './web/player-settings.mjs';
import assert from 'node:assert/strict';
const b=await chromium.launch({channel:'chrome'}),key='tiny-dust-club-v1:E';
async function check(i){
 const dust=DUSTS[i],width=i%2?360:390,language=i%2?'en':'ko';
 const p=await b.newPage({viewport:{width,height:820},locale:language,reducedMotion:i%4===2?'reduce':'no-preference'});p.setDefaultTimeout(6500);
 const s=createTempoState(Date.now()),d=s.dusts[0];d.id=dust.id;d.xp=2*(i%6);d.goldAt=Date.now()-500;d.sparkleDropDay--;
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>{const u=new URL(r.request().url());return u.hostname==='localhost'?r.fulfill({path:'web'+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort()});
 await p.addInitScript(([s,k,pk,prefs])=>{localStorage.setItem(k,JSON.stringify(s));localStorage.setItem(pk,JSON.stringify(prefs))},[s,key,PREFS_KEY+':E',{...defaultPreferences(),language,visualEffects:i%4!==3}]);
 try{
 await p.goto('http://localhost/index.html?tempo=E');if(await p.locator('#beginPlaying').isVisible())await p.click('#beginPlaying');
 await p.waitForSelector('[data-daily-sparkle]');await p.waitForTimeout(1000);
 const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 const tap=async q=>{let r=await p.locator(q).first().boundingBox();await p.mouse.click(r.x+r.width/2,r.y+r.height/2);await p.waitForTimeout(280)};
 const before=await read();await tap('[data-daily-sparkle]');
 const thanked=await p.locator('[data-dust="1"].drop-thanks').count();
 await p.waitForTimeout(1100);
 const after=await read();assert.equal(after.sparkles,before.sparkles+1);assert.equal(after.dailySparkles.drops.length,0);
 await tap('[data-collect-gold="1"]');const paid=await read();assert(paid.gold>after.gold);
 const goldThanks=await p.locator('[data-dust="1"].drop-thanks').count();
 if(i===4||i===5)await p.screenshot({path:'gold-'+i+'.png'});
 assert.equal(thanked,Number(i%4!==3),'sparkle '+thanked);assert.equal(goldThanks,Number(i%4!==3),'gold '+goldThanks);
 assert.equal(await p.locator('[data-collect-gold="1"]').count(),0);assert.deepEqual(errors,[]);
 console.log(dust.id,width,language,1+d.xp/2,i%4===3?'off':i%4===2?'reduce':'normal',thanked,goldThanks,paid.gold-after.gold);
 }catch(e){console.log('FAIL',dust.id,e.message.slice(0,130))}finally{await p.close()}
}
try{for(let i=0;i<50;i+=3)await Promise.all(DUSTS.slice(i,i+3).map((_,j)=>check(i+j)))}finally{await b.close()}
