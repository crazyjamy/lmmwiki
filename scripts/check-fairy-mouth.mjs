// Run with the game checkout's Playwright installation and a served wiki root.
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const {chromium}=createRequire(resolve(process.argv[2],'package.json'))('playwright-core');
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const width of [375,1280]){
  const p=await browser.newPage({viewport:{width,height:900},deviceScaleFactor:2});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(new URL('design-examples/fairy-gestures-stage4/index.html?v=mouth-1',process.argv[3]).href);
  await p.waitForSelector('nav button');
  const missing=[];
  for(const [i,ms] of [1140,940,1400,1000,1880,1480,1150,1470].entries()){
   const btn=p.locator('nav button').nth(i);
   await btn.click();
   const label=await btn.innerText();
   for(const t of [0,500,ms,2450,3200]){
    const result=await p.evaluate(t=>{
     const slider=document.querySelector('input[type=range]');
     slider.value=t;slider.dispatchEvent(new Event('input'));
     const visible=el=>el.getBoundingClientRect().width>0&&el.checkVisibility();
     const moa=[...document.querySelectorAll('svg[data-moa-rig]')].map(svg=>{
      const base=svg.querySelector('[data-joint=fairy-base]');
      const details=svg.querySelector('.fairy-expression');
      const mouth=details.lastElementChild;
      return [visible(base),mouth.matches('path,ellipse')&&visible(mouth),visible(details.firstElementChild.firstElementChild)];
     });
     const companions=[...document.querySelectorAll('svg[data-companion]')];
     return {moa,companions:companions.filter(svg=>visible(svg.querySelector('[data-joint=gestureFace]'))&&!visible(svg.querySelector('.fairy-expression'))).length};
    },t);
    assert.equal(result.moa.length,2);assert.equal(result.companions,4);
    const basic=i<2||t===0||t===3200;
    if(result.moa.some(([base,detail,cheeks])=>base!==basic||detail===basic||!cheeks))missing.push(label+'@'+t);
    if(process.env.SHOTS&&t===ms&&width===1280)await p.locator('article').first().screenshot({path:process.env.SHOTS+'/'+i+'.png'});
   }
  }
  console.log(width,'missing',missing);
  assert.deepEqual(errors,[]);assert.deepEqual(missing,[]);
  console.log('PASS',width,'8 actions × 5 times × 2 sizes');
  await p.close();
 }
}finally{await browser.close()}
