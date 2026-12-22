import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const browser=await chromium.launch({channel:'chrome'});
try{
  for(const width of [320,860]){
    const p=await browser.newPage({viewport:{width,height:900},hasTouch:width===320,isMobile:width===320});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('requestfailed',r=>errors.push(r.url()));
    await p.goto(new URL('../docs/design-examples/solar/focus.html',import.meta.url).href);
    const h=p.locator('star-focus');
    const result=await h.evaluate(el=>{
      const r=el.shadowRoot,q=s=>r.querySelector(s),all=s=>[...r.querySelectorAll(s)];
      const change=(s,v)=>{const e=q(s);e.selectedIndex=v;e.dispatchEvent(new Event('change'))};
      const seek=t=>{q('.time').value=t;q('.time').dispatchEvent(new Event('input'))};
      const stats={frames:0,bodyPanel:0,facePrize:0,view:0},bad=new Set();
      const hit=(a,b)=>a.right>b.left&&a.left<b.right&&a.bottom>b.top&&a.top<b.bottom;
      const sky=q('.sky').getBoundingClientRect(),k=sky.width/390;
      for(let n=0;n<3;n++){
        change('.count',n);
        for(let i=0;i<6;i++){
          change('select',i);
          for(let m=0;m<2;m++){
            if(q('.portraitCheck').checked!==!!m)q('.portraitCheck').click();
            for(let t=0;t<=6000;t+=50){
              seek(t);
              const panel=q('.panel'),star=q('.sky>svg'),body=star.querySelector('.dust-body > path,.body > path')||star.querySelector('.tint');
              if(all('.panel svg').length!==m||all('.sky>svg').length!==1)bad.add('초상');
              const box=body.getBoundingClientRect();
              if(+panel.style.opacity>0&&hit(box,panel.getBoundingClientRect()))stats.bodyPanel++;
              if(box.left<sky.left||box.right>sky.right||!box.width)stats.view++;
              if(!n){
                const face=all('.sky>svg .eye,.sky>svg .mouth,.sky>svg .accentEyes path').filter(a=>!a.closest('[opacity="0"]'));
                if(face.some(a=>hit(a.getBoundingClientRect(),{left:sky.left+215*k,right:sky.left+237*k,top:sky.top+282*k,bottom:sky.top+304*k})))stats.facePrize++;
              }
              if((t===0||t===6000)&&(+q('.fog').style.opacity||+panel.style.opacity))bad.add('복귀');
              const prizes=+q('.prizes').style.opacity;
              if((t===0||t===6000)&&prizes!==1||t>=250&&t<=5800&&prizes!==0)bad.add('보상 표시');
              stats.frames++;
            }
            for(const b of all('nav button')){
              b.click();
              if(q('.phase').textContent!==b.textContent)bad.add('단계');
            }
          }
          seek(1450);
          for(const b of all('.blur button')){
            b.click();
            if(q('.fog').hidden!==(b.value==='0')||q('.time').value!=='1450')bad.add('배경');
            if([q('.panel'),q('.sky>svg')].some(e=>getComputedStyle(e).filter!=='none'))bad.add('초점');
          }
        }
      }
      return {...stats,bad:[...bad]};
    });
    console.log(width,JSON.stringify(result));
    assert.deepEqual(result,{frames:4356,bodyPanel:0,facePrize:0,view:0,bad:[]});
    await h.locator('.reset').click();await h.locator('.play').click();
    await p.waitForTimeout(180);await h.locator('.play').click();
    assert(Number(await h.locator('.time').inputValue())>0);
    await p.emulateMedia({reducedMotion:'reduce'});
    await h.locator('.time:disabled').waitFor({state:'attached'});
    assert(await h.locator('.play').isHidden());
    await h.locator('nav button').nth(2).click();
    assert.equal(await h.locator('.panel').evaluate(e=>e.style.opacity),'1');
    assert.deepEqual(errors,[]);await p.close();
  }
  console.log('재생·정지·동작 줄이기 통과');
}finally{await browser.close()}
