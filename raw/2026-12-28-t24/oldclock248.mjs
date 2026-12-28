import{chromium}from'playwright-core';
import assert from'node:assert/strict';
const b=await chromium.launch({channel:'chrome'});
try{for(const reduced of [false,true]){
const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:reduced?'reduce':'no-preference'});
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.clock.install({time:new Date('2026-12-28T03:00:00Z')});
await p.clock.pauseAt(new Date('2026-12-28T03:00:01Z'));
await p.goto(new URL('./t24-8.html',import.meta.url).href);
await p.selectOption("#pack","3");
const scene=()=>p.getAttribute('#layout','data-scene');
const pass=ms=>p.clock.runFor(ms);
await pass(9900);assert.equal(await scene(),'');
await pass(2200);
const first=await scene();console.log('first',first);
if(reduced){assert.equal(first,'');await p.close();continue}
assert(['play','light'].includes(first));
await p.evaluate(()=>$('look').click());assert.equal(await scene(),'');
await pass(20000);await p.evaluate(()=>$('look').click());
await pass(97000);assert.equal(await scene(),'');
await pass(4000);const next=await scene();console.log('next',next);
assert.equal(next,first==='play'?'light':'play');
await p.evaluate(()=>$('edit246').click());
await pass(135000);assert.equal(await scene(),'');
await p.evaluate(()=>$('edit246').click());
await pass(9000);assert.equal(await scene(),'');
await pass(4000);assert(['play','light'].includes(await scene()));
await p.selectOption('#pack','2');
const event=(type,i)=>p.evaluate(([type,i])=>{
 const r=document.querySelector('[data-map="'+i+'"]').getBoundingClientRect();
 return [r.x+r.width/2,r.y+r.height/2]
},[type,i]);
const c=await p.context().newCDPSession(p);
const fire=async(type,i)=>{const [x,y]=await event(type,i);await c.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:type==='End'?[]:[{x,y}]})};
await fire('Start',3);await pass(750);await fire('Move',0);await fire('End',0);
assert.equal(await p.innerText('#edit246'),'취소');
await pass(130000);assert.equal(await scene(),'');assert.equal(await p.innerText('#edit246'),'취소');
await p.selectOption('#pack','1');await pass(1200);
assert.equal(await scene(),'');assert.equal(await p.locator('.light-exchange,.ring-rider').count(),0);
assert.deepEqual(errors,[]);await p.close()
}}finally{await b.close()}
