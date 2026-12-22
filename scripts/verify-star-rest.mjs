// node scripts/verify-star-rest.mjs · 독립 화면의 실제 입력과 제어 가능한 시계
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const browser=await chromium.launch({channel:'chrome'});
try{
  for(const width of [320,860]){
    const p=await browser.newPage({viewport:{width,height:960},hasTouch:width===320,isMobile:width===320});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.goto(new URL('../docs/design-examples/solar/rest.html',import.meta.url).href);
    const h=p.locator('star-rest'),hit=h.locator('.hit');
    const press=()=>width===320?hit.tap():hit.click();
    const state=s=>h.locator('[data-state="'+s+'"]').waitFor({timeout:5500});
    await h.locator('.next').click();
    await press();await state('invite');await press();await state('reply');
    await h.getByText('미소의 여운',{exact:true}).waitFor({timeout:5000});
    await press();await state('greet');await h.locator('.back').click();
    const count=await h.evaluate(host=>{
      const root=host.shadowRoot,q=s=>root.querySelector(s),sky=q('.sky');
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      let now=performance.now(),seq=0,expire,checks=0;
      const queue=new Map();
      window.requestAnimationFrame=f=>{queue.set(++seq,f);return seq};
      window.cancelAnimationFrame=k=>queue.delete(k);
      window.setTimeout=f=>{expire=f};
      performance.now=()=>now;
      const advance=ms=>{
        for(let i=0;i<ms;i+=50){
          now+=50;
          const list=[...queue.values()];queue.clear();list.forEach(f=>f(now));
          check(queue.size<=1,'중복 재생');
        }
      };
      const change=(s,v)=>{q(s).selectedIndex=v;q(s).dispatchEvent(new Event('change'))};
      const label=()=>q('.watch').textContent;
      const mouth=()=>q('.mouth').getAttribute('d');
      for(let n=0;n<3;n++)for(let i=0;i<6;i++){
        change('.count',n);change('select',i);
        const base=mouth();
        q('.next').click();advance(700);
        check(q('.next').disabled&&label()!=='숨 고르기','고유 행동');
        q('.pause').click();check(!queue.size,'멈춤');
        q('.pause').click();advance(2600);q('.next').click();advance(800);
        check(label()==='기지개','기지개');
        q('.act').click();advance(1500);
        check(sky.dataset.state==='invite'&&+q('.prizes').style.opacity===0,'초대');
        expire();advance(900);
        check(label()==='숨 고르기','미응답');
        q('.preview').click();advance(3200);
        check(label()==='미소의 여운'&&mouth()!==base&&+q('.cheeks').getAttribute('opacity')>0,'미소');
        check(+q('.prizes').style.opacity===1&&sky.querySelectorAll('svg').length===1,'복귀');
        advance(3400);
        check(label()==='숨 고르기'&&mouth()===base,'여운 종료');
        check(!/NaN|Infinity/.test(q('svg').outerHTML),'좌표');
        checks++;
      }
      change('select',0);
      const seen=new Set();
      for(let i=0;i<220;i++){advance(100);seen.add(label())}
      check(seen.has('두리번')&&seen.has('기지개'),'자동 행동');
      return checks;
    });
    await p.reload();
    await p.emulateMedia({reducedMotion:'reduce'});
    await h.locator('.next:disabled').waitFor({timeout:3000});
    await press();await state('invite');await press();await state('ready');
    assert.equal(await h.locator('.watch').textContent(),'동작 줄이기');
    assert.deepEqual(errors,[]);
    console.log(width,count,'조합 · 직접 입력, 대기, 기지개, 중단, 미응답, 여운, 복귀, 동작 줄이기 PASS');
    await p.close();
  }
}finally{await browser.close()}
