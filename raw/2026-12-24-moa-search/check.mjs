import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const b=await chromium.launch({channel:'chrome'});
try{
await Promise.all([320,375,390,960].map(async width=>{
 const p=await b.newPage({viewport:{width,height:760},reducedMotion:width===390?'reduce':'no-preference'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(8000);
 await p.goto(process.argv[2]||new URL('../../docs/design-examples/moa-search/index.html',import.meta.url).href);
 const phase=x=>p.waitForSelector('#sky[data-phase='+x+']');
 const counts=()=>p.locator('#score b').allTextContents();
 const shot=x=>p.screenshot({path:'search'+width+x+'.png'});
 await phase('idle');assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await shot('idle');
 const rect=await p.locator('#moa').boundingBox();await p.mouse.click(rect.x+26,rect.y+26);await phase('pet');await p.click('#reset');
 await p.selectOption('#level','2');await p.click('#start');await phase('wander');
 assert.equal(await p.locator('.find:disabled').count(),3);
 await p.selectOption('#level','3');assert.equal(await p.locator('.find:disabled').count(),2);
 await p.selectOption('#level','4');assert.equal(await p.locator('.find:disabled').count(),1);
 await p.selectOption('#level','5');
 if(width===320)await p.click('#zoom');
 const i=width===320?2:width===375?1:0;
 if(width===960)await p.click('#start');else await p.click('.find[data-i="'+i+'"]');
 await phase('notice');await p.click('#captions');assert.ok(await p.locator('#status').isHidden());await p.click('#captions');await p.click('#pause');await shot('notice');await p.click('#pause');
 await phase('fly');await phase('grab');await phase('celebrate');await p.waitForTimeout(350);
 await shot('happy');await phase('return');await phase('delivered');
 assert.deepEqual(await counts(),[0,1,2].map(j=>j===i?'1':'0'));
 if(width===960){await phase('notice');await p.click('#start');await phase('fly')}
 await p.click('#reset');await phase('idle');assert.deepEqual(await counts(),['0','0','0']);assert.deepEqual(errors,[]);
 console.log('PASS',width,i);await p.close()
}))
}finally{await b.close()}
