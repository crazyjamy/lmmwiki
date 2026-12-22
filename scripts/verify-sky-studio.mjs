import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const width of [320,390,768,1200]){
  const p=await browser.newPage({viewport:{width,height:980}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('requestfailed',r=>errors.push(r.url()));
  await p.goto(new URL('../docs/design-examples/solar/sky-studio.html',import.meta.url).href);
  p.setDefaultTimeout(2000);
  await p.screenshot({path:'/tmp/studio5-'+width+'.png',fullPage:true});
  assert.equal(await p.locator('#level option').count(),9);
  const pick=async s=>width<721?p.selectOption('#mobileSky',s):p.click('#skies button[value="'+s+'"]');
  for(let i=1;i<=9;i++){
   await p.selectOption('#level',String(i));
   for(const s of ['lilac','tide','eclipse','dawn']){
    await pick(s);
    assert.equal(await p.locator('article .gl-'+s).count(),2);
    assert.deepEqual(await p.locator('canvas').evaluateAll(cs=>cs.map(c=>c.dataset.key)),[i+'-1',i+'-0.3']);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    if(i===9&&width===1200)await p.screenshot({path:'/tmp/studio5-'+s+'.png',fullPage:true});
   }
  }
  for(const v of ['0','1','.3']){
   await p.selectOption('#strength',v);
   assert.equal(await p.locator('.soft canvas').getAttribute('data-key'),'9-'+Number(v));
  }
  await pick('');assert.ok(await p.isDisabled('#strength'));
  assert.equal(await p.locator('article .gl-haze').count(),0);
  await p.click('#reset');await p.click('summary');
  for(const [id,items] of Object.entries({light:['honey','ice','rose'],motion:['shower','fireflies'],edge:['ring','lace']})){
   for(const v of items){
    await p.selectOption('#'+id,v);
    const sel=id==='edge'?'.gl-'+v:id==='light'?'.gl-sparks':v==='fireflies'?'.gl-pulse':'.gl-trails';
    assert.equal(await p.locator('article '+sel).count(),2);
   }
  }
  for(const n of [1,9,24,50]){
   await p.click('#count [value="'+n+'"]');
   for(const m of ['home','quiet','stars','none']){
    await p.selectOption('#scene',m);
    await p.evaluate(()=>Promise.all(Array.from(document.images,i=>i.decode())));
    assert.equal(await p.locator(m==='none'?'img[hidden]':'img[src$="'+m+'-'+n+'.png"]').count(),2);
   }
  }
  if(width<721)for(const j of [0,1]){
   await p.locator('#switch button').nth(j).click();
   assert.equal(await p.locator('article:visible').count(),1);
  }
  await p.click('#reset');
  assert.equal(await p.locator('article .gl-eclipse').count(),2);
  assert.deepEqual(errors,[]);console.log(width,'PASS · 36조합 · 레벨 빛 3단계 · 기본 배경 · 장식 7종 · 마릿수 4종 · 화면 구성 4종 · 초기화');await p.close();
 }
}finally{await browser.close()}
