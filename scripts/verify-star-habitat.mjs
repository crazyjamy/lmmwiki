// 공개 68의 배치에서 입력·친구 반응·순번 제한을 검사한다.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const browser=await chromium.launch({channel:'chrome'});
try{
  for(const width of [320,860]){
    const p=await browser.newPage({viewport:{width,height:960},hasTouch:width===320,isMobile:width===320});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.goto(new URL('../docs/design-examples/solar/habitat.html',import.meta.url).href);
    const h=p.locator('star-habitat');
    if(width===320)await h.locator('.star').first().tap();else await h.locator('.star').first().click();
    await h.locator('[data-role=reply]').waitFor({timeout:2000});
    await h.locator('.pause').click();
    const result=await h.evaluate(host=>{
      const root=host.shadowRoot,q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      let now=0,seq=0,tests=0;
      const frames=new Map();
      window.requestAnimationFrame=f=>{frames.set(++seq,f);return seq};
      window.cancelAnimationFrame=k=>frames.delete(k);
      function advance(n){
        for(let i=0;i<n;i++){
          check(frames.size===1,'재생 시계');
          const f=[...frames.values()][0];frames.clear();now+=100;f(now);
        }
      }
      const role=r=>all('[data-role="'+r+'"]');
      for(const [n,cap] of [[9,9],[24,6],[50,3]]){
        q('.counts button[value="'+n+'"]').click();
        const stars=all('.star'),rect=q('.sky').getBoundingClientRect();
        check(stars.length===n&&all('svg').length===n,'별 수');
        check(document.documentElement.scrollWidth<=innerWidth,'가로 넘침');
        for(const [i,b] of stars.entries()){
          const r=b.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
          check(root.elementFromPoint(x,y)===b,'중심 가림 '+n+'/'+i);
          check(Math.abs(r.width-starRoomPositions[n][i][2]*rect.width/390)<.1,'원화 크기');
          q('select').value=i;q('.choose').click();
          check(b.dataset.role==='reply'&&role('reply').length===1,'번호 입력');
          tests++;
          q('.reset').click();
        }
        if(n===9){
          stars[3].click();advance(43);
          check(!role('notice').length&&q('.phase').textContent.includes('혼자'),'먼 친구');
        }
        for(const [mode,limit] of [['limited',cap],['all',n]]){
          q('.'+mode).click();
          for(const [style,k] of [['quiet',1],['busy',2]]){
            q('.'+style).click();advance(10);
            check(role('rest').length===n-limit&&role('action').length===k,'호흡 수 '+n+'/'+mode+'/'+style);
            stars[n-1].click();advance(20);
            check(role('reply').length===1&&!role('action').length&&!role('notice').length,'교감 우선');
            advance(22);
            check(role('notice').length===1&&role('smile').length===1,'공감');
            stars[0].click();advance(2);
            check(stars[0].dataset.role==='reply'&&role('notice').length===0,'재입력');
            advance(63);
            check(q('.sky').dataset.state==='idle'&&!role('notice').length,'복귀');
            check(!/NaN|Infinity/.test(q('.sky').innerHTML),'좌표');
          }
        }
      }
      return tests;
    });
    await p.reload();
    await p.emulateMedia({reducedMotion:'reduce'});
    await h.locator('.pause:disabled').waitFor({timeout:2500});
    await h.locator('.counts button').last().click();
    await h.locator('.choose').click();await h.locator('.next').click();
    assert.equal(await h.locator('[data-role=notice]').count(),1);
    const sky=h.locator('.sky'),before=await sky.innerHTML();
    await p.waitForTimeout(300);assert.equal(await sky.innerHTML(),before);
    assert.deepEqual(errors,[]);
    console.log(width,result,'개체 · 중심, 크기, 번호 선택, 12개 조합의 호흡·몸짓 상한, 교감·복귀, 동작 줄이기 PASS');
    await p.close();
  }
}finally{await browser.close()}
