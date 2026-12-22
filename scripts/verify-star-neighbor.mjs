import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const browser=await chromium.launch({channel:'chrome'});
try{
  for(const width of [320,860]){
    const p=await browser.newPage({viewport:{width,height:950},hasTouch:width===320,isMobile:width===320});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.goto(new URL('../docs/design-examples/solar/neighbor.html',import.meta.url).href);
    const h=p.locator('star-neighbor'),main=h.locator('.main');
    if(width===320)await main.tap();else await main.click();
    await h.getByText('친구의 공감',{exact:true}).waitFor({timeout:5500});
    await main.click();
    await h.getByText('가운데 별의 답례',{exact:true}).waitFor({timeout:2000});
    const count=await h.evaluate(host=>{
      const root=host.shadowRoot,q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
      const select=all('select'),distance=all('.distance button'),bar=q('input');
      const seek=t=>{bar.value=t;bar.dispatchEvent(new Event('input'))};
      const choose=(i,id)=>{select[i].value=id;select[i].dispatchEvent(new Event('change'))};
      const poses=()=>all('.star .pose').map(el=>el.getAttribute('transform'));
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      const ids=[...select[0].options].map(o=>o.value);
      let tests=0;
      for(const a of ids)for(const b of ids){
        if(a===b)continue;
        for(const side of [0,1,2]){
          choose(1,a);choose(side===1?2:0,b);
          distance[side].click();
          check(new Set(select.map(s=>s.value)).size===3,'중복');
          const base=poses();
          check(base.length===3,'별 수');
          const checkPose=active=>poses().forEach((v,i)=>{
            if(i!==1)check((v!==base[i])===(active&&side===i/2),[a,b,side,i,bar.value]);
          });
          seek(1000);checkPose(false);
          q('.peak').click();checkPose(true);
          check(!/NaN|Infinity/.test(q('.sky').innerHTML),'좌표');
          seek(6200);checkPose(false);
          tests++;
        }
      }
      check(document.documentElement.scrollWidth<=innerWidth,'화면 폭');
      return tests;
    });
    await p.emulateMedia({reducedMotion:'reduce'});
    await h.locator('input:disabled').waitFor({timeout:2500});
    await h.locator('.distance button').first().click();
    await main.click();await h.locator('.peak').click();
    assert.equal(await h.locator('.phase').innerText(),'친구의 공감');
    assert.equal(await h.locator('output').innerText(),'정지 자세');
    assert.deepEqual(errors,[]);
    console.log(width,count,'조합 · 직접 입력, 재진입, 거리별 단일 반응, 복귀, 동작 줄이기 PASS');
    await p.close();
  }
}finally{await browser.close()}
