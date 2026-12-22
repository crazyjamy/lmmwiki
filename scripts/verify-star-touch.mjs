// 위키에서만 실행하는 두 번의 손길 검사. 실시간 터치와 가상 시계 검사를 분리한다.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const reply=process.argv.includes("--reply");
const browser=await chromium.launch({channel:'chrome'});
try{
  for(const width of [320,860]){
    const p=await browser.newPage({viewport:{width,height:900},hasTouch:width===320,isMobile:width===320});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('requestfailed',r=>errors.push(r.url()));
    await p.goto(new URL('../docs/design-examples/solar/'+(reply?'reply':'touch')+'.html',import.meta.url).href);
    const h=p.locator(reply?'star-reply':'star-touch'),hit=h.locator('.hit');
    const press=()=>width===320?hit.tap():hit.click();
    const state=s=>h.locator('[data-state="'+s+'"]').waitFor({timeout:5500});
    await press();await state('invite');await press();await state('reply');await state('ready');
    const results=await h.evaluate(host=>{
      const root=host.shadowRoot,q=s=>root.querySelector(s),sky=q('.sky'),button=q('.hit');
      const change=(s,v)=>{q(s).selectedIndex=v;q(s).dispatchEvent(new Event('change'))};
      const expect=(state,reward)=>{
        if(sky.dataset.state!==state||Number(q('.prizes').style.opacity)!==reward)throw Error(state+' '+sky.dataset.state);
        if(root.querySelectorAll('svg').length!==1||q('.panel svg'))throw Error('중복 초상');
        if(getComputedStyle(q('.prizes')).clipPath==='none')throw Error('보상 영역');
      };
      const raf=window.requestAnimationFrame,timeout=window.setTimeout;
      let next,expire,checks=0;
      window.requestAnimationFrame=f=>{next=f;return 0};
      window.setTimeout=(f,ms)=>{if(ms!==2600)throw Error('초대 시간');expire=f;return 0};
      const advance=ms=>next(performance.now()+ms);
      try{
        for(let n=0;n<3;n++)for(let i=0;i<6;i++){
          change('.count',n);change('select',i);
          for(const reply of [false,true]){
            expect('ready',1);
            button.click();button.click();advance(300);expect('greet',0);
            advance(1500);expect('invite',0);
            const box=button.getBoundingClientRect(),star=q('.sky>svg').getBoundingClientRect();
            if(box.bottom>q('.panel').getBoundingClientRect().top||box.width<43.9||box.height<43.9||Math.abs((box.left+box.right-star.left-star.right)/2)>2)throw Error('손길 위치');
            if(reply){
              button.click();advance(800);button.click();expect('reply',0);
              advance(3001);
            }else{
              advance(1600);expire();expect('return',0);advance(801);
            }
            expect('ready',1);checks++;
          }
        }
      }finally{window.requestAnimationFrame=raf;window.setTimeout=timeout}
      return checks;
    });
    assert.equal(results,36);
    if(reply){
      const report=await h.evaluate(host=>{
        const r=host.shadowRoot,q=s=>r.querySelector(s),range=q('.scrub');
        const change=(s,v)=>{q(s).selectedIndex=v;q(s).dispatchEvent(new Event('change'))};
        const seek=t=>{range.value=t;range.dispatchEvent(new Event('input'))};
        const bad=new Set(),signatures=new Set();
        let samples=0;
        for(let n=0;n<3;n++)for(let i=0;i<6;i++){
          change('.count',n);change('select',i);
          const signaturesHere=[];
          for(const mode of ['.original','.personal']){
            seek(900);q(mode).click();
            if(range.value!=='900')bad.add('비교 시점 변경');
            const svg=q('.sky>svg'),body=svg.querySelector('.dust-body > path,.body > path')||svg.querySelector('.tint');
            const features=svg.querySelectorAll('.eye,.mouth,.accentEyes path');
            signaturesHere.push(svg.querySelector('.pose').getAttribute('transform'));
            for(let t=0;t<=2200;t+=25){
              seek(t);samples++;
              const box=body.getBoundingClientRect(),sky=q('.sky').getBoundingClientRect();
              if(!box.width||box.bottom>q('.panel').getBoundingClientRect().top||box.left<sky.left||box.right>sky.right)bad.add('경계 '+n+' '+i+' '+mode);
              if(q('.prizes').style.opacity!=='0'||q('.panel svg'))bad.add('보상 또는 초상');
              const inv=body.getCTM().inverse();
              for(const path of features){
                if(path.closest('[opacity="0"]')||!path.hasAttribute('d'))continue;
                const mat=inv.multiply(path.getCTM()),len=path.getTotalLength();
                for(let j=0;j<=8;j++){
                  if(!body.isPointInFill(path.getPointAtLength(len*j/8).matrixTransform(mat)))bad.add('얼굴 '+i+' '+mode);
                }
              }
            }
          }
          if(signaturesHere[0]===signaturesHere[1])bad.add('동일 자세 '+i);
          if(!n)signatures.add(signaturesHere[1]);
        }
        return {samples,bad:[...bad],poses:signatures.size};
      });
      console.log(width,JSON.stringify(report));
      assert.deepEqual(report,{samples:3204,bad:[],poses:6});
      await h.locator('.preview').click();await state('reply');
      await h.locator('.back').click();await state('ready');
    }
    await p.emulateMedia({reducedMotion:'reduce'});
    await h.locator('[data-reduced="true"]').waitFor();
    await h.locator('.act').press('Enter');await state('invite');
    await h.locator('.act').press('Space');await state('reply');await state('ready');
    await press();await state('invite');await h.locator('.back').click();await state('ready');
    assert.deepEqual(errors,[]);
    console.log(width,results,'경로 통과 · 두 번 누르기, 중복 입력, 기다리기, 키보드, 동작 줄이기, 초기화 확인');
    await p.close();
  }
}finally{await browser.close()}
