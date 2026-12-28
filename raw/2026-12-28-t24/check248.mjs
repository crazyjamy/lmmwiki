import{chromium}from'playwright-core';
import assert from'node:assert/strict';
const b=await chromium.launch({channel:'chrome'});
try{await Promise.all([320,390,430].map(async w=>{
const p=await b.newPage({viewport:{width:w,height:w===320?568:844},isMobile:true,hasTouch:true,reducedMotion:w===430?'reduce':'no-preference'});
p.setDefaultTimeout(3500);
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
await p.goto(new URL('./t24-8.html',import.meta.url).href);
const snap=async name=>p.screenshot({path:(process.env.CAPTURE_DIR||'/tmp')+'/'+w+'-day-'+name+'.png'});
await snap("main");assert.deepEqual(errors,[]);
const click=id=>p.tap('#'+id),txt=id=>p.innerText('#'+id);
assert.equal(await p.locator('[data-map]:visible').count(),59);
await click('look');await p.fill('#query245','루나');await p.tap('[data-pick="12"]');await snap('luna');
await click('take248');assert(await p.isDisabled('#take248'));await click('moa248');assert(await p.isDisabled('#yes248'));await click('exit248');
await click('pet248');await click('moa248');await snap('moa');await click('yes248');
assert.equal(await txt('spark248'),'✧ 1');await click('moa248');await snap('cash');console.log(w,await txt('gold248'));
await click('level248');await click('yes248');assert.match(await txt('level248'),/26/);
await click('mix248');await click('yes248');await p.waitForTimeout(1800);await snap('born');
assert.equal(await txt('mix248'),'50/50종');assert.equal(await p.locator('[data-map]:visible').count(),60);
assert.equal(await p.evaluate(()=>chosen245),49);
await click('mix248');await snap('memory');await click('yes248');
await p.selectOption('#pack','0');await p.selectOption('#pack','6');assert.equal(await txt('mix248'),'50/50종');
assert.deepEqual(errors,[]);console.log(w,'ok')
}))}finally{await b.close()}
