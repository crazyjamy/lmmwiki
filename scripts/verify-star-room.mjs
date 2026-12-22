// 로컬 정지 배경의 버튼 사각형과 시안 SVG의 몸·얼굴 경계 상자를 대조한다.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const browser=await chromium.launch({channel:'chrome'});
try{
  const p=await browser.newPage({viewport:{width:860,height:940}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('requestfailed',r=>errors.push(r.url()));
  await p.goto(new URL('../docs/design-examples/solar/room.html',import.meta.url).href);
  const h=p.locator('star-room');
  await h.locator('.boxes').check();
  for(const n of [9,24,50]){
    await h.locator('.count').selectOption(String(n));
    for(const dock of [false,true]){
      await h.locator('.dock').setChecked(dock);
      const result=await h.evaluate(async(host,dock)=>{
        const r=host.shadowRoot,q=s=>r.querySelector(s);
        const image=new Image();image.src=q('.sky').style.backgroundImage.slice(5,-2);await image.decode();
        if(image.naturalWidth!==390)throw Error('배경 폭');
        const stats=[0,1].map(()=>({samples:0,panel:0,face:0,reward:0,place:0,miniOutside:0}));
        const rect=e=>e.getBoundingClientRect();
        const hit=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
        for(let i=0;i<6;i++){
          q('select').selectedIndex=i;q('select').dispatchEvent(new Event('change'));
          for(const btn of r.querySelectorAll('nav button')){
            btn.click();
            const cards=[...r.querySelectorAll('article')].map(c=>{
              const sky=rect(c.querySelector('.sky'));
              const [field,mini]=c.querySelectorAll('svg');
              const body=s=>s.querySelector('.dust-body > path,.body > path')||s.querySelector('.tint');
              return {body:body(field),mini:mini&&body(mini),features:[...field.querySelectorAll('.eye,.mouth,.brow,.accentEyes path')],
                panel:{top:sky.top+316.02,left:sky.left+12,right:sky.left+378,bottom:sky.top+429},
                rewards:[...c.querySelectorAll('i:not(.place)')].map(rect),place:rect(c.querySelector('.place:last-child'))};
            });
            for(let t=0;t<=3000;t+=50){
              q('.time').value=t;q('.time').dispatchEvent(new Event('input'));
              cards.forEach(({body,features,mini,panel,rewards,place},j)=>{
                const a=rect(body),s=stats[j];
                if(!a.width)throw Error('몸 폭');
                s.samples++;
                if(dock&&hit(a,panel))s.panel++;
                if(dock&&features.some(f=>!f.closest('[opacity="0"]')&&hit(rect(f),panel)))s.face++;
                if(!dock&&rewards.some(b=>hit(a,b)))s.reward++;
                if(hit(a,place))s.place++;
                if(mini){
                  const m=rect(mini);
                  if(m.left<panel.left||m.right>panel.left+56||m.top<panel.top||m.bottom>panel.bottom)s.miniOutside++;
                }
              });
            }
          }
        }
        return stats;
      },dock);
      console.log(n,dock?'열림':'닫힘',JSON.stringify(result));
      for(const s of result){assert.equal(s.samples,1830);assert.equal(s.place+s.miniOutside,0)}
    }
  }
  await p.setViewportSize({width:320,height:800});
  await h.locator('.count').selectOption('9');
  for(const i of [1,0]){
    await h.locator('.switch button').nth(i).click();
    const crop=await h.locator('article.active .crop').boundingBox();
    const portrait=await h.locator('article.active svg').last().boundingBox();
    assert(portrait.x>=crop.x&&portrait.x+portrait.width<=crop.x+crop.width);
  }
  assert.equal(await h.locator('article.active b').innerText(),'기존 · 셀레네');
  await p.emulateMedia({reducedMotion:'reduce'});
  await h.locator('.time:disabled').waitFor({state:'attached'});
  assert.deepEqual(errors,[]);
  console.log('PASS');
}finally{await browser.close()}
