import{chromium}from'playwright-core';
import assert from'node:assert/strict';
const b=await chromium.launch({channel:'chrome'});
try{await Promise.all([320,390,430].map(async w=>{
const p=await b.newPage({viewport:{width:w,height:w===320?568:844},isMobile:true,hasTouch:true,reducedMotion:w===430?'reduce':'no-preference'});
p.setDefaultTimeout(3500);
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
await p.goto(new URL('./t24-8.html',import.meta.url).href);
await p.selectOption("#pack","3");
const snap=async name=>p.screenshot({path:(process.env.CAPTURE_DIR||'/tmp')+'/'+w+'-l-'+name+'.png'});
await p.waitForTimeout(850);await snap("main");assert.deepEqual(errors,[]);
const scene=()=>p.getAttribute('#layout','data-scene'),coord=()=>p.evaluate(()=>[...field.children].map(el=>[el.style.left,el.style.top]));
assert.equal(await scene(),'welcome');
const homes=await coord();
await p.tap('[data-map="0"]');assert.equal(await scene(),'hello');
await p.tap('[data-map="50"]');assert(await p.isVisible('#direct247'));await p.tap('#direct247');
assert.equal(await scene(),'play');await p.waitForTimeout(1350);await snap('ring');
await p.tap('#look');assert.equal(await scene(),'');await p.tap('#look');
await p.selectOption('#pack','5');
if(w!==430){assert.equal(await scene(),'light');await p.waitForTimeout(855);await snap('light');assert.equal(await p.locator('.light-exchange path').count(),6)}
else assert.equal(await scene(),'');
await p.tap('#edit246');assert.equal(await p.locator('.light-exchange').count(),0);
assert.deepEqual(await coord(),homes);
await p.tap('#edit246');
assert.deepEqual(errors,[]);console.log(w,'ok')
}))}finally{await b.close()}
