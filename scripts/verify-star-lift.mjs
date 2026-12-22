import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const browser=await chromium.launch({channel:'chrome'});
try{
  const tempo=process.argv.includes("--tempo");
  const p=await browser.newPage({viewport:{width:860,height:850}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('requestfailed',r=>errors.push(r.url()));
  await p.goto(new URL('../docs/design-examples/solar/'+(tempo?'tempo':'lift')+'.html',import.meta.url).href);
  const h=p.locator(tempo?'star-tempo':'star-lift');
  for(const count of [9,24,50]){
    await h.locator('.count').selectOption(String(count));
    const stats=await h.evaluate((el,n)=>{
      const q=s=>el.shadowRoot.querySelector(s);
      const sky=q('.sky').getBoundingClientRect(),r=q('input');
      const stats={samples:0,facePanel:0,faceGold:0,faceNeighbor:0,bodyPanel:0};
      const near={9:[[108,556,16],[264,584,15],[142,689,16],[281,703,16]],24:[[35,631,10],[97,591,10]],50:[[35,611,6],[80,574,6],[80,600,6]]}[n];
      const hit=(a,[x,y,r])=>a.right>sky.left+x-r&&a.left<sky.left+x+r&&a.bottom>sky.top+y-330-r&&a.top<sky.top+y-330+r;
      for(let i=0;i<6;i++){
        q('select').selectedIndex=i;q('select').dispatchEvent(new Event('change'));
        const svg=q('.sky>svg'),body=svg.querySelector('.dust-body > path,.body > path')||svg.querySelector('.tint');
        for(let t=0;t<=1000;t+=10){
          r.value=t;r.dispatchEvent(new Event('input'));
          const panel=q('.panel'),visible=Number(panel.style.opacity)>0;
          const top=panel.getBoundingClientRect().top;
          const face=[...svg.querySelectorAll('.eye,.mouth')].map(f=>f.getBoundingClientRect());
          const box=body.getBoundingClientRect();
          if(visible&&face.some(a=>a.bottom>top))stats.facePanel++;
          if(visible&&box.bottom>top)stats.bodyPanel++;
          if(n===9&&face.some(a=>hit(a,[226,613,11])||hit(a,[140,649,11])))stats.faceGold++;
          if(near.some(b=>face.some(a=>hit(a,b))))stats.faceNeighbor++;
          stats.samples++;
        }
      }
      return stats;
    },count);
    console.log(count,JSON.stringify(stats));
    assert.deepEqual(stats,{samples:606,facePanel:0,faceGold:0,faceNeighbor:0,bodyPanel:0});
    const motion=await h.evaluate((el,n)=>{
      const r=el.shadowRoot,q=s=>r.querySelector(s),sky=q('.sky').getBoundingClientRect();
      const stats={samples:0,facePanel:0,faceGold:0,bodyPanel:0};
      // 한 프레임씩 전달해 패널과 감정이 동시에 시작하는 경우와 400ms 뒤 여는 경우를 확인한다.
      const raf=window.requestAnimationFrame;
      let next;
      window.requestAnimationFrame=fn=>{next=fn;return 1};
      try{
        for(let i=0;i<6;i++){
          q('select').selectedIndex=i;q('select').dispatchEvent(new Event('change'));
          for(const button of r.querySelectorAll('nav button')){
            button.click();
            const start=performance.now(),svg=q('.sky>svg'),range=q('input');
            const body=svg.querySelector('.dust-body > path,.body > path')||svg.querySelector('.tint');
            for(let t=0;t<=3000;t+=50){
              next(start+t);
              for(const close of (range.dataset.close?[false,true]:[false]))for(const delay of [0,400]){
                const f=Math.min(1,Math.max(0,(t-delay)/Number(close?range.dataset.close:range.dataset.open||520)));
                const fraction=f*f*(3-2*f);
                range.value=Math.round(1000*(close?1-fraction:fraction));range.dispatchEvent(new Event('input'));
                const panel=q('.panel'),top=panel.getBoundingClientRect().top,visible=Number(panel.style.opacity)>0;
                const face=[...svg.querySelectorAll('.eye,.mouth,.accentEyes path')].filter(a=>!a.closest('[opacity="0"]')).map(a=>a.getBoundingClientRect());
                if(visible&&face.some(a=>a.bottom>top))stats.facePanel++;
                if(visible&&body.getBoundingClientRect().bottom>top)stats.bodyPanel++;
                if(n===9&&face.some(a=>a.right>sky.left+215&&a.left<sky.left+237&&a.bottom>sky.top+272&&a.top<sky.top+294))stats.faceGold++;
                stats.samples++;
              }
            }
          }
        }
      }finally{window.requestAnimationFrame=raf}
      return stats;
    },count);
    console.log(count,'감정',JSON.stringify(motion));
    assert.deepEqual(motion,{samples:tempo?7320:3660,facePanel:0,faceGold:0,bodyPanel:0});
  }
  await h.locator('.count').selectOption('9');
  if(tempo){
    await h.locator('.common').click();
    assert.equal(await h.locator('input').getAttribute('data-open'),'520');
    await h.locator('.personal').click();
    assert.equal(await h.locator('input').getAttribute('data-open'),'560');
    await h.locator('.slow').click();
    await p.waitForTimeout(650);
    assert(Number(await h.locator('input').inputValue())<1000);
    await h.locator('.slow').click();
    await p.waitForTimeout(650);
  }
  const toggle=h.locator('.toggle'),range=h.locator('input');
  await toggle.click();await p.waitForTimeout(150);await toggle.click();await p.waitForTimeout(600);
  assert.equal(await range.inputValue(),'1000');
  await toggle.click();await p.waitForTimeout(500);
  assert.equal(await range.inputValue(),'0');
  await p.setViewportSize({width:320,height:850});
  await p.emulateMedia({reducedMotion:'reduce'});await range.waitFor({state:'attached'});
  await toggle.click();assert.equal(await range.inputValue(),'1000');assert(await range.isDisabled());
  const crop=await h.locator('.crop').boundingBox();
  for(const svg of await h.locator('svg').all()){
    const b=await svg.boundingBox();assert(b.x>=crop.x&&b.x+b.width<=crop.x+crop.width);
  }
  assert.deepEqual(errors,[]);
  console.log('왕복·도중 반전·320px 초상·동작 줄이기 통과');
}finally{await browser.close()}
