// lmmwiki 루트에서 node scripts/measure-star-density.mjs 실행. 게임과 저장 데이터는 열지 않는다.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const browser=await chromium.launch({channel:'chrome'});
try{
  const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'no-preference'});
  page.on('pageerror',error=>{throw error});
  await page.goto(new URL('../docs/design-examples/solar/density.html',import.meta.url).href);
  console.log('Chrome',browser.version(),'390×844 DPR 2 · 애정 · 3초');
  const cdp=await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  const metrics=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
  const root=page.locator('star-density');
  for(const [count,mode,active] of [[9,'all',9],[24,'all',24],[24,'focus',6],[50,'all',50],[50,'focus',3]]){
    await root.locator('.counts button[value="'+count+'"]').click();
    await root.locator('.modes button[value="'+mode+'"]').click();
    assert.equal(await root.locator('.sky svg').count(),count);
    assert.equal(await root.locator('.sky button:not(.quiet)').count(),active);
    await root.locator('.sky').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    const box=await root.locator('.sky').boundingBox();
    assert(box.y>=0&&box.y+box.height<=844);
    for(let i=1;i<=3;i++){
      const before=await metrics();
      await root.evaluate(host=>{
        const root=host.shadowRoot;
        root.querySelector('.reset').click();
        root.querySelector('.play').click();
      });
      const result=root.locator('.metric:not(:empty)');
      await result.waitFor({state:'attached',timeout:15000});
      const after=await metrics();
      const busy=100*(after.TaskDuration-before.TaskDuration)/(after.Timestamp-before.Timestamp);
      console.log(count,mode,i,await result.textContent(),'메인 스레드 작업 시간 비율',busy.toFixed(1)+'%');
    }
  }
}finally{await browser.close()}
