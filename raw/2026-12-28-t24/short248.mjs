import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const b=await chromium.launch({channel:'chrome'});
try{
for(const width of [320,390,430]){
 const p=await b.newPage({viewport:{width,height:width===320?568:844},isMobile:true,hasTouch:true});
 await p.clock.install({time:new Date('2026-12-28T03:00:00Z')});await p.clock.pauseAt(new Date('2026-12-28T03:00:01Z'));
 await p.goto(new URL('./t24-8.html',import.meta.url).href);
 const pass=n=>p.clock.runFor(n*1000);
 for(const [i,id] of [0,3,12].entries()){
  await pass(4);
  await p.evaluate(id=>document.querySelector('[data-map="'+id+'"]').click(),id);
  await pass(3);await p.evaluate(()=>document.getElementById('take248').click());
  assert(await p.isDisabled('#take248'));
 }
 await pass(9);console.log(width,await p.innerText('#gold248'),await p.innerText('#spark248'));
 await p.close();
}
}finally{await b.close()}
