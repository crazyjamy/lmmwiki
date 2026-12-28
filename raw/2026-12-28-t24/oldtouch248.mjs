import{chromium}from'playwright-core';
import assert from'node:assert/strict';
const b=await chromium.launch({channel:'chrome'});
try{await Promise.all([320,390,430].map(async w=>{
const p=await b.newPage({viewport:{width:w,height:w===320?568:844},isMobile:true,hasTouch:true,reducedMotion:w===430?'reduce':'no-preference'});
p.setDefaultTimeout(3500);
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
await p.goto(new URL('./t24-8.html',import.meta.url).href);
await p.selectOption("#pack","3");
const snap=async name=>p.screenshot({path:(process.env.CAPTURE_DIR||'/tmp')+'/'+w+'-t-'+name+'.png'});
await p.selectOption("#pack","0");assert.deepEqual(errors,[]);
const c=await p.context().newCDPSession(p);
const fire=(type,...points)=>c.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:points.map(([x,y],id)=>({x,y,id}))});
const pos=i=>p.locator('[data-map="'+i+'"]').evaluate(el=>{const r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});
const sleep=ms=>p.waitForTimeout(ms),scroll=()=>p.evaluate(()=>rail.scrollLeft),selected=()=>p.evaluate(()=>chosen245);
const drag=async(a,z,t=0,abort=false)=>{await fire('Start',a);if(t)await sleep(t);await fire('Move',z);await sleep(50);await fire(abort?'Cancel':'End');await sleep(60)};
const offset=([x,y],a,b)=>[x+a,y+b],dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const reset=async()=>p.evaluate(()=>move245(1));
assert.equal(await p.locator('[data-map]').count(),73);
const a=await pos(0);
await drag(a,offset(a,75,1));assert.equal(await selected(),-1);assert(Math.abs(await scroll()-(w-75))<2);
await reset();assert(dist(a,await pos(0))<1);
for(const page of [0,2]){
 await p.evaluate(i=>move245(i),page);
 const i=page===0?1:2,edge=await pos(i);
 await drag(edge,offset(edge,page===0?40:-40,0));assert.equal(await scroll(),w*page);assert.equal(await selected(),-1);
}
await reset();
await fire('Start',a);await fire('Move',offset(a,20,0));await sleep(720);await fire('Move',offset(a,46,0));await fire('End');await sleep(70);
assert(Math.abs(await scroll()-(w-46))<2);assert.equal(await selected(),-1);await reset();
await fire('Start',a);await fire('Start',a,offset(a,60,20));await fire('End');await sleep(60);
assert.equal(await selected(),-1);
await drag(a,offset(a,3,2));assert.equal(await selected(),0);
await drag(a,offset(a,0,28),740,true);assert(dist(a,await pos(0))<1);
await drag(a,offset(a,0,24),740);assert(dist(a,await pos(0))>22);
await p.selectOption('#pack','2');
const u=await pos(0),v=await pos(3);
await drag(v,u);assert.equal(await selected(),-1);assert(await p.isVisible('#look'));
await reset();
await drag(v,u,740);assert(!(await p.isVisible('#look')));await snap('review');
await p.tap('#edit246');assert(dist(v,await pos(3))<1);
await drag(v,[v[0],42],740);assert(dist(v,await pos(3))<1);
await p.selectOption('#pack','1');
const x=await pos(0),y=await pos(3);assert(dist(x,y)<10);
await sleep(2190);await snap('step');
if(w!==430){const m=await pos(3);await fire('Start',m);await sleep(130);const n=await pos(3);await fire('End');assert(dist(m,n)<4);await p.selectOption('#pack','0');await p.selectOption('#pack','1');await sleep(4300)}
assert(dist(x,await pos(0))<1);assert(dist(x,await pos(3))>36);
await p.tap('[data-map="3"]');assert.equal(await selected(),3);await snap('after');
await p.tap('#edit246');assert(dist(y,await pos(3))<1);
await p.tap('#edit246');
await p.selectOption('#pack','0');
await p.tap('#look');await p.tap('#props245');await p.tap('[data-pick="50"]');assert.equal(await selected(),50);
await p.tap('#edit246');const z=await pos(50);
await drag(z,await pos(2),740);
assert(dist(z,await pos(50))<1);
assert.match(await p.innerText('#status245'),/좁아요/);
await snap('blocked');
const dest=await p.evaluate(()=>{const r=rail.getBoundingClientRect(),all=[...field.children].map(el=>{const b=el.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]});for(let y=r.top+40;y<r.bottom-40;y+=4)for(let x=40;x<r.width-40;x+=4)if(all.every(([a,b])=>Math.hypot(a-x,b-y)>45))return [x,y]});assert(dest);await drag(z,dest,740);console.log(w,z,dest,await pos(50),await p.innerText('#status245'));assert(dist(z,await pos(50))>10);
await p.tap('#edit246');await p.selectOption('#caseId','economy');await p.selectOption('#caseId','layout');
await p.tap('#reset');await p.tap('#review');assert(await p.isVisible('#layout'));
assert.deepEqual(errors,[]);console.log(w,'ok')
}))}finally{await b.close()}
