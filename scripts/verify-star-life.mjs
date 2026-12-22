// node scripts/verify-star-life.mjs · 실제 입력과 가상 시계로 생활 장면을 확인한다.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const browser=await chromium.launch({channel:'chrome'});
try{
  for(const width of [320,860]){
    const p=await browser.newPage({viewport:{width,height:950},hasTouch:width===320,isMobile:width===320});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.goto(new URL('../docs/design-examples/solar/life.html',import.meta.url).href);
    const h=p.locator('star-life'),stars=h.locator('.star');
    const press=i=>width===320?stars.nth(i).tap():stars.nth(i).click();
    await press(1);
    await h.locator('[data-role=notice]').waitFor({timeout:6000});
    await press(3);
    assert.equal(await stars.nth(3).getAttribute('data-role'),'reply');
    await h.locator('.pause').click();
    const result=await h.evaluate(host=>{
      const root=host.shadowRoot,q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
      const buttons=all('.star'),check=(v,msg)=>{if(!v)throw Error(msg)};
      const count=r=>all('[data-role="'+r+'"]').length;
      const box=b=>b.getBoundingClientRect();
      check(document.documentElement.scrollWidth<=innerWidth,'페이지 폭');
      check(buttons.length===6&&all('svg').length===6,'별 수');
      buttons.forEach(b=>{
        check(box(b).width>=44&&box(b).height>=44,'터치 영역');
        const {x,y,width,height}=box(b);
        check(root.elementFromPoint(x+width/2,y+height/2)===b,'터치 가림');
      });
      const frames=new Map();
      let now=0,seq=0;
      window.requestAnimationFrame=f=>{frames.set(++seq,f);return seq};
      window.cancelAnimationFrame=k=>frames.delete(k);
      function tick(){
        check(frames.size===1,'시계 중복 또는 누락');
        const f=[...frames.values()][0];frames.clear();now+=100;f(now);
      }
      const peaks=[];
      for(const mode of ['.quiet','.busy']){
        q(mode).click();
        const actions=new Set();let max=0;
        for(let i=0;i<628;i++){
          tick();max=Math.max(max,count('action'));
          all('[data-role=action]').forEach(b=>actions.add(b));
        }
        check(actions.size===6&&max===peaks.length+1,'동시 행동');
        peaks.push(max);
      }
      q('.pause').click();check(!frames.size,'정지');
      q('.next').click();tick();
      for(const b of buttons){
        b.click();
        for(let i=0;i<30;i++){tick();check(count('reply')===1&&!count('notice')&&!count('action'),'답례 우선')}
        const responders=new Set();
        for(let i=0;i<34;i++){
          tick();check(count('notice')<=1,'공감 중복');
          all('[data-role=notice]').forEach(el=>responders.add(el));
        }
        const distance=el=>Math.hypot(box(el).x-box(b).x,box(el).y-box(b).y);
        const nearest=buttons.filter(el=>el!==b).sort((a,b)=>distance(a)-distance(b))[0];
        check(responders.size===1&&responders.has(nearest),'친구 선택');
        check(q('.sky').dataset.state==='idle','생활 복귀');
        check(!/NaN|Infinity/.test(q('.sky').innerHTML),'좌표');
      }
      return peaks;
    });
    await p.reload();
    await p.emulateMedia({reducedMotion:'reduce'});
    await h.locator('.pause:disabled').waitFor({timeout:2500});
    await press(1);await h.locator('.next').click();
    assert.equal(await h.locator('[data-role=notice]').count(),1);
    const sky=h.locator('.sky');
    const still=await sky.innerHTML();await p.waitForTimeout(300);
    assert.equal(await sky.innerHTML(),still);
    assert.deepEqual(errors,[]);
    console.log(width,'동시 행동 최대',result.join('/'),'· 모드별 62.8초 가상 재생, 6종 답례와 최근접 친구, 재입력, 복귀, 동작 줄이기 PASS');
    await p.close();
  }
}finally{await browser.close()}
