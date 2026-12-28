import{chromium}from'playwright-core';
import assert from'node:assert/strict';
const b=await chromium.launch({channel:'chrome'});
try{await Promise.all([320,390,430].map(async w=>{
const p=await b.newPage({viewport:{width:w,height:w===320?568:844},isMobile:true,hasTouch:true,reducedMotion:w===430?'reduce':'no-preference'});
p.setDefaultTimeout(3500);
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
await p.goto(new URL('./t24-5.html',import.meta.url).href);
const snap=async name=>p.screenshot({path:(process.env.CAPTURE_DIR||'/tmp')+'/'+w+'-p-'+name+'.png'});
await snap('main');assert.deepEqual(errors,[]);
assert.equal(await p.locator('[data-map]').count(),73);
const check=await p.evaluate(()=>{
 const ok=(v,s)=>{if(!v)throw Error(s)};
 let n=0;
 for(let k=0;k<3;k++){
  $('pack').value=k;$('pack').dispatchEvent(new Event('change'));
  const groups=[...field.children].map(x=>x.dataset.group.split(',').map(Number));
  ok(groups.length===[73,25,1][k]&&new Set(groups.flat()).size===73,'groups');
  const rects=[...field.children].map(x=>x.getBoundingClientRect());
  rects.forEach((a,j)=>{
   ok(a.width>=44&&a.height>=44,'size');
   for(const b of rects.slice(j+1))ok(a.left>=b.right||a.right<=b.left||a.top>=b.bottom||a.bottom<=b.top,'overlap');
  });
  for(const ids of groups)for(const i of ids){
   move245(page245(i));
   const el=[...field.children].find(e=>e.dataset.group.split(',').includes(String(i)));
   const r=el.getBoundingClientRect();
   ok(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')===el,'hit '+i);
   el.click();
   if(k){
    if(k===1)ok($('matches245').children.length===ids.length,'subset');
    else $(i>=50?'props245':'stars245').click();
    document.querySelector('[data-pick="'+i+'"]').click()
   }
   ok(chosen245===i&&field.querySelector('[aria-pressed=true]').dataset.map===String(i)&&$('status245').textContent.includes(mapItems[i][0]),'pick');n++;
  }
 }
 return n
});
assert.equal(check,219);
await p.selectOption('#pack','1');await snap('crowd');
await p.tap('[data-map="0"]');await snap('local');
await p.tap('[data-pick="25"]');await p.tap('#look');
await p.fill('#query245','솔라');await p.tap('[data-pick="0"]');
assert.match(await p.innerText('#status245'),/솔라/);
await p.selectOption('#pack','2');await p.tap('.stack245');await snap('list');
await p.tap('#props245');await p.tap('[data-pick="72"]');await snap('picked');
assert.match(await p.innerText('#status245'),/달빛 선반/);
await p.selectOption('#pack','0');await p.selectOption('#caseId','economy');
assert(await p.isVisible('#economy'));await p.selectOption('#caseId','layout');
await p.tap('#reset');await p.tap('#review');assert(await p.isVisible('#layout'));
assert.deepEqual(errors,[]);console.log(w,'ok')
}))}finally{await b.close()}
