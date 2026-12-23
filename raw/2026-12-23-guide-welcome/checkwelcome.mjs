import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const b=await chromium.launch({channel:'chrome'});
try{
 const p=await b.newPage({viewport:{width:375,height:812}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(3500);
 await p.goto(process.argv[2]||'https://crazyjamy.github.io/lmmwiki/design-examples/guide-welcome/index.html');
 assert.deepEqual(errors,[]);
 for(const width of [320,375,980]){
  await p.setViewportSize({width,height:812});
  for(const id of ['fairy','keeper','nari']){
   await p.click('[data-id='+id+']');
   for(const event of ['visit','reward']){
    await p.click('#'+event);
    assert.equal(await p.locator('section svg[data-fairy='+id+']').count(),2);
    assert.equal(await p.locator('.warm .new-face:visible').count(),1);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    if(width===375){
     if(id==='fairy'&&event==='visit')await p.screenshot({path:'/tmp/welcome-ui.png'});
     await p.locator('section').screenshot({path:'/tmp/welcome-'+event+'-'+id+'.png'});
    }
    if(event==='reward')assert.ok(await p.evaluate(()=>document.querySelector('section article').getAnimations({subtree:true}).some(a=>['moa-proud','lumi-rise','nari-clap'].includes(a.animationName))));
    await p.locator('#scrub').press('Home');
    assert.equal(await p.locator('.warm .new-face:visible').count(),0);
   }
  }
 }
 await p.click('#small');assert.equal(await p.locator('.warm svg').evaluate(el=>getComputedStyle(el).width),'52px');
 await p.click('#slow');await p.click('#again');await p.waitForTimeout(650);await p.click('#pause');
 const ms=Number(await p.inputValue('#scrub'));assert.ok(ms>190&&ms<600);
 await p.waitForTimeout(120);assert.equal(Number(await p.inputValue('#scrub')),ms);
 await p.click('#slow');await p.click('#pause');await p.waitForTimeout(2750);
 assert.equal(await p.inputValue('#scrub'),'2700');
 await p.emulateMedia({reducedMotion:'reduce'});await p.waitForTimeout(120);
 assert.ok(await p.isDisabled('#pause'));assert.equal(await p.locator('.warm .new-face:visible').count(),1);
 assert.deepEqual(errors,[]);console.log('PASS 18 comparisons, seek, 52px, 0.5x, pause, resume, reduced');
}finally{await b.close()}
