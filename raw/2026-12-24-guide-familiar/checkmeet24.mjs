import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const b=await chromium.launch({channel:'chrome'});
try{
 const p=await b.newPage({viewport:{width:375,height:812}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4000);
 await p.goto(process.argv[2]||'https://crazyjamy.github.io/lmmwiki/design-examples/guide-familiar/index.html');
 assert.deepEqual(errors,[]);
 for(const [width,id,event] of [[375,'fairy','gold'],[320,'keeper','return'],[980,'nari','mission']]){
  await p.setViewportSize({width,height:812});
  const guide='article[data-id="'+id+'"]';
  await p.click(guide);await p.click('#earn');await p.click('#earn');
  assert.equal(await p.locator(guide+' i.on').count(),1);
  await p.click('#next');assert.equal(await p.locator('[data-familiar]').count(),0);
  await p.click('#next');assert.equal(await p.locator(guide+' i.on').count(),3);
  assert.equal(await p.locator(guide+' svg').getAttribute('data-familiar'),event);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(width===375){await p.waitForTimeout(900);await p.screenshot({path:'/tmp/meet24.png'})}
 }
 await p.click('#visit');await p.waitForTimeout(1060);
 assert.equal(await p.locator('[data-beaming]').count(),3);
 await p.click('#reset');assert.equal(await p.locator('i.on').count(),0);
 assert.deepEqual(errors,[]);console.log('PASS 3 guides, 320/375/980, same day, third day, welcome, reset');
}finally{await b.close()}
