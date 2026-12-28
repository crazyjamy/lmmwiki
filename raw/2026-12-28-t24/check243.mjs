import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome'});
try{await Promise.all([320,390,430].map(async w=>{
 const p=await browser.newPage({viewport:{width:w,height:w===320?568:844},isMobile:true,hasTouch:true,reducedMotion:w===430?'reduce':'no-preference'});
 p.setDefaultTimeout(3200);
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
 await p.goto(new URL('./t24-3.html',import.meta.url).href);
 const tap=op=>p.tap('[data-op="'+op+'"]');
 const snap=async name=>{await p.screenshot({path:(process.env.CAPTURE_DIR||'/tmp')+'/'+w+'-m-'+name+'.png'})};
 const state=()=>p.evaluate(()=>[residents.length,resting.length,memory.archived?.id||0,residents.includes(memory.friend),memory.friend.id,memory.friend.name,memory.friend.read.length]);
 await snap('before');await tap('after');await snap('after');await tap('audit');await tap('detail');
 assert.deepEqual(await state(),[62,115,0,true,1,'노을',5]);
 for(const key of ['legacy','placed','rest']){
  if(key!=='legacy')await p.selectOption('#caseId',key);
  const [n,m,,,id]=await state();
  const stored=key==='rest';
  await tap('stay');await tap('detail');await tap('ask');await tap('detail');
  assert.deepEqual(await state(),[n,m,0,!stored,id,'노을',5]);
  await tap('ask');await snap('ask');await tap('send');await snap('gone');
  assert.deepEqual(await state(),[n-Number(!stored),m-Number(stored),id,false,id,'노을',5]);
  await tap('album');await tap('wait');await tap('album');
  if(stored){
   await snap('full');assert.equal(await p.locator('[data-op="invite"]').count(),0);
   await tap('room');await tap('album');await tap('room');await tap('store');
  }
  await tap('invite');await snap('return');
  assert.deepEqual(await state(),[n,m,0,true,id,'노을',5]);
  await p.tap('#reset');await p.tap('#review');assert.deepEqual(await state(),[n,m,0,true,id,'노을',5]);
 }
 await p.selectOption('#caseId','none');await tap('birth');await tap('visit');await tap('ask');await tap('detail');
 await p.selectOption('#caseId','100');await tap('choose');await tap('pick51');await tap('merge');await p.waitForSelector('[data-op="story"]',{timeout:5000});
 assert.deepEqual(await p.evaluate(()=>[residents.length,resting.length,picked.lv]),[50,99,4]);
 assert.deepEqual(errors,[]);console.log(w,'pass');
}))}finally{await browser.close()}
