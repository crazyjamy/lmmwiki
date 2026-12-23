import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const b=await chromium.launch({channel:'chrome'});
try{
 const p=await b.newPage({viewport:{width:375,height:812}});
 await p.goto(process.argv[2]||'https://crazyjamy.github.io/lmmwiki/design-examples/guide-follow/index.html');
 await p.click('#compact');await p.click('#slow');
 const center=async sel=>{const r=await p.locator(sel).boundingBox();return [r.x+r.width/2,r.y+r.height/2]};
 for(const id of ['adventureDoor','fairyCollect','roomQuestGuide']){
  await p.click('#reset');
  const sel='#'+id+' svg', [x,y]=await center(sel);
  assert.equal(await p.locator(sel).evaluate(el=>getComputedStyle(el).width),'52px');
  await p.mouse.move(...await center('#star'));await p.mouse.down();
  const sample=async()=>p.locator(sel+' .guide-follow').evaluateAll(els=>els.map(el=>{
   const s=getComputedStyle(el),m=new DOMMatrix(s.transform);
   return [s.transitionDuration,parseFloat(s.rotate)+Math.atan2(m.b,m.a)*180/Math.PI,...Array.from('abcdef',k=>el.getCTM()[k])];
  }));
  for(const sign of [-1,1,-1]){
   await p.mouse.move(x+sign*45,y-5);await p.waitForTimeout(430);
   const values=await sample();assert.match(values[0][0],/^0.9s/);
   if(values.length===2)assert.deepEqual(values[0],values[1]);
   console.log(id,sign,values[0][0],values[0][1]);
  }
  await p.mouse.up();await p.waitForTimeout(1650);
  assert.ok(Math.abs((await sample())[0][1])<.01);
 }
 await p.click('#before');
 assert.equal(await p.locator('.guide-follow').first().evaluate(el=>getComputedStyle(el).animationName),'none');
 console.log('PASS');
}finally{await b.close()}
