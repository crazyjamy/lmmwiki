import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome'});
try{await Promise.all([320,390,430].map(async w=>{
 const p=await browser.newPage({viewport:{width:w,height:w===320?568:844},isMobile:true,hasTouch:true,reducedMotion:w===430?'reduce':'no-preference'});
 p.setDefaultTimeout(4700);
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
 await p.goto(new URL('./t24-2.html',import.meta.url).href);
 const tap=op=>p.tap('[data-op="'+op+'"]');
 const snap=async name=>{await p.waitForTimeout(130);await p.screenshot({path:(process.env.CAPTURE_DIR||'/tmp')+'/'+w+'-s-'+name+'.png'})};
 const state=()=>p.evaluate(()=>[residents.length,resting.length,picked.id,picked.lv]);
 await snap('start');await tap('birth');await snap('full');await tap('choose');await snap('choice');
 await tap('pick51');await p.waitForTimeout(500);await snap('review');await tap('swap');await tap('home');
 assert.deepEqual(await state(),[50,100,1,3]);
 await tap('choose');await tap('pick52');
 if(w===390)await tap('swap');
 await tap('merge');await p.waitForSelector('[data-op="story"]');await snap('result');
 assert.deepEqual(await state(),[50,99,w===390?52:1,4]);
 await tap('story');await tap('home');await tap('birth');
 assert.deepEqual(await state(),[50,100,w===390?52:1,4]);
 await p.selectOption('#caseId','none');await tap('birth');await snap('none');
 assert.equal(await p.locator('[data-op="choose"]').count(),0);
 await tap('home');await tap('choose');assert.equal(await p.locator('[data-op^="pick"]').count(),0);
 for(const n of [99,90]){
  await p.selectOption('#caseId',String(n));await tap('birth');assert.deepEqual(await state(),[50,n+1,1,3]);
 }
 await p.tap('#reset');await p.tap('#review');assert.deepEqual(await state(),[50,91,1,3]);await p.waitForSelector('[data-op="choose"]');
 assert.deepEqual(errors,[]);console.log(w,'pass');
}))}finally{await browser.close()}
