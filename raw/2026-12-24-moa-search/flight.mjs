import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const b=await chromium.launch({channel:'chrome'});
try{
const p=await b.newPage({viewport:{width:375,height:780}});
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto(process.argv[2]||new URL('../../docs/design-examples/moa-search/index.html',import.meta.url).href);
await p.click('#zoom');await p.click('#slow');await p.click('.find[data-i="1"]');
const sample=()=>p.evaluate(()=>['.flight-head','.moa-tail','.foot-left','.foot-right','.lower-lock'].map(k=>document.querySelector(k).getAttribute('transform')));
for(const phase of ['fly','return']){
 await p.waitForSelector('#sky[data-phase='+phase+']');
 await p.waitForTimeout(1390);
 await p.click('#pause');
 assert.equal(await p.locator('#sky').getAttribute('data-phase'),phase);
 const held=await sample();
 await p.waitForTimeout(160);assert.deepEqual(await sample(),held);
 await p.screenshot({path:'moa-'+phase+'.png'});
 const result=await p.evaluate(()=>{
  const center=sel=>{const r=document.querySelector(sel).getBoundingClientRect();return r.x+r.width/2};
  return [center('.moa-tail')-center('.flight-head>ellipse'),center('.foot-left'),center('.foot-right')];
 });
 console.log(phase,result,held);
 assert.ok((phase==='fly'?-1:1)*result[0]>3);
 await p.click('#pause');await p.waitForTimeout(210);
 const after=await sample();assert.ok(after.every((s,i)=>s!==held[i]));
}
await p.click('#reset');await p.emulateMedia({reducedMotion:'reduce'});await p.waitForTimeout(220);
assert.ok((await sample()).every(v=>v===null));assert.deepEqual(errors,[]);console.log('PASS');
}finally{await b.close()}
