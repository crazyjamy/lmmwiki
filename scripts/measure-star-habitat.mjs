// 로컬 Chrome · 렌더링 콜백 간격과 페이지의 메인 스레드 작업 비율을 분리해 기록한다.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const browser=await chromium.launch({channel:'chrome'});
try{
  const p=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
  p.on('pageerror',e=>{throw e});
  await p.goto(new URL('../docs/design-examples/solar/habitat.html',import.meta.url).href);
  const h=p.locator('star-habitat'),cdp=await p.context().newCDPSession(p);
  await cdp.send('Performance.enable');
  const metrics=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
  console.log('Chrome',browser.version(),'390×844 DPR 2 · 한 마리씩 · 평소 4초 / 교감 6.5초');
  console.log('회차 마리 방식 상태 메인작업% rAF간격p95(ms) 50ms초과 전체콜백');
  for(const trial of [1,2])for(const count of [9,24,50]){
    await h.locator('.counts button[value="'+count+'"]').click();
    assert.equal(await h.locator('.star svg').count(),count);
    for(const mode of count===9?['limited']:trial===1?['limited','all']:['all','limited']){
      await h.locator('.'+mode).click();
      await p.waitForTimeout(400);
      for(const phase of ['idle','reply']){
        const before=await metrics();
        const sample=await h.evaluate((host,phase)=>new Promise(resolve=>{
          const root=host.shadowRoot,gaps=[];
          root.querySelector(phase==='idle'?'.reset':'.choose').click();
          let last=performance.now(),start=last,noticed=false;
          function tick(){
            const now=performance.now();gaps.push(now-last);last=now;
            if(root.querySelector('[data-role=notice]'))noticed=true;
            if(now-start<(phase==='idle'?4000:6500))return requestAnimationFrame(tick);
            gaps.sort((a,b)=>a-b);
            resolve({noticed,p95:gaps[Math.ceil(gaps.length*.95)-1],slow:gaps.filter(x=>x>50).length,n:gaps.length});
          }
          requestAnimationFrame(tick);
        }),phase);
        const after=await metrics(),busy=100*(after.TaskDuration-before.TaskDuration)/(after.Timestamp-before.Timestamp);
        assert.equal(sample.noticed,phase==='reply');
        console.log(trial,count,mode,phase,busy.toFixed(1),sample.p95.toFixed(1),sample.slow,sample.n);
      }
    }
  }
}finally{await browser.close()}
