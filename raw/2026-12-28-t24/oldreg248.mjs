import{chromium}from'playwright-core';
import assert from'node:assert/strict';
const b=await chromium.launch({channel:'chrome'});
try{await Promise.all([320,390,430].map(async w=>{
const p=await b.newPage({viewport:{width:w,height:w===320?568:844},isMobile:true,hasTouch:true,reducedMotion:w===430?'reduce':'no-preference'});
p.setDefaultTimeout(3800);
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
await p.goto(new URL('./t24-8.html',import.meta.url).href);
await p.selectOption("#pack","3");
const snap=async name=>p.screenshot({path:(process.env.CAPTURE_DIR||'/tmp')+'/'+w+'-e-'+name+'.png'});
await p.selectOption('#caseId','economy');
assert.deepEqual(errors,[]);
assert.match(await p.textContent('#eTotal'),/5,860/);
assert.match(await p.textContent('#eMonth'),/33/);
await p.selectOption('#eCount','50');
assert.match(await p.textContent('#eMonth'),/44/);
await p.tap('[data-sec="300"]');
assert.match(await p.textContent('#eMonth'),/47/);
await p.tap('[data-cur="sparkles"]');
await p.selectOption('#eKind','3');
await snap('spark');
await p.selectOption('#eLevel','75');
assert.equal(await p.inputValue('#eCount'),'150');
await p.selectOption('#caseId','legacy');
await p.tap('[data-op="after"]');
await p.selectOption('#caseId','economy');
await p.tap('#reset');await p.tap('#review');
assert(await p.isVisible('#economy'));
const cases=await p.evaluate(()=>{
 let checks=0;
 for(const r of model.months.filter(r=>r[4]==='공개')){
  levelAt.value=r[0];renderEconomy();slots.value=r[1];route.value=model.labels.indexOf(r[2]);seconds=r[3];
  const rec=model.data.find(a=>a[0]===r[0]+1&&a[1]===r[1]&&a[2]===+route.value&&a[3]===seconds);
  for(currency of ['gold','sparkles']){
   renderEconomy();
   const g=currency==='gold';
   if(!$('eTotal').textContent.startsWith(pretty(g?rec[4]+rec[5]:rec[6])))throw Error('total '+r);
   if(g&&[...econ.querySelectorAll('.eGrid strong')].some((e,i)=>e.textContent!=='Lv.'+model.months[model.months.indexOf(r)+i][6]))throw Error('month '+r);
   if(!g&&!$('eMonth').textContent.includes(pretty(r[8])+'개'))throw Error('sparkles '+r);
   if([...econ.querySelectorAll('.eLine b')].some((e,i)=>e.textContent!=='약 '+pretty(rec[(g?7:10)+i])+'회'))throw Error('visits '+r);
   if(econ.scrollWidth>econ.clientWidth+1)throw Error('overflow '+r);
   checks++;
  }
 }
 return checks;
});
assert.equal(cases,124);
assert.deepEqual(errors,[]);
console.log(w,'ok')
}))}finally{await b.close()}
