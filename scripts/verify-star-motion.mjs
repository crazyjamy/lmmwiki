// lmmwiki 루트에서 node scripts/verify-star-motion.mjs 실행. 로컬 비교 화면만 연다.
import {createRequire} from 'node:module';
import {readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const base=new URL('../docs/design-examples/solar/',import.meta.url);
const pages=readdirSync(base).filter(f=>f.endsWith('.html')).sort();
const browser=await chromium.launch({channel:'chrome'});
const failures=[];
function check(ok,name){if(!ok)failures.push(name)}
try{
  console.log('Chrome',browser.version(),pages.length,'개 독립 시안');
  for(const width of [320,1280]){
    const page=await browser.newPage({viewport:{width,height:880},hasTouch:width===320,isMobile:width===320});
    page.on('pageerror',e=>failures.push([page.url().split('/').pop(),e.message]));
    await page.route('https://**',r=>r.abort());
    for(const file of pages){
      await page.goto(new URL(file,base).href);
      const result=await page.evaluate(()=>{
        const roots=[...document.querySelectorAll('*')].map(el=>el.shadowRoot).filter(Boolean);
        const svg=roots.flatMap(r=>[...r.querySelectorAll('svg')]);
        return {count:svg.length,overflow:document.documentElement.scrollWidth-innerWidth,
          invalid:svg.some(el=>/NaN|Infinity/.test(el.outerHTML)),
          missing:roots.some(r=>[...r.querySelectorAll('svg [fill^="url(#"],svg [clip-path^="url(#"]')].some(el=>{
            const match=(el.getAttribute('clip-path')||el.getAttribute('fill')).match(/^url\(#(.+)\)$/);
            return match&&!r.getElementById(match[1]);
          }))};
      });
      check(result.count>0&&result.overflow<=1&&!result.invalid&&!result.missing,[file,width,result]);
    }
    console.log(width,'독립 시안 로드·폭·SVG 검사 완료');
    await page.goto(new URL('../../wiki/design/bond-study-history.html',base).href);
    await page.evaluate(()=>document.querySelectorAll('details.history').forEach(el=>{el.open=true}));
    const stats=await page.evaluate(()=>{
      const one=tag=>document.querySelector(tag).shadowRoot;
      const bad=new Set(),stats={};
      function seek(r,value){
        const el=r.querySelector('input[type=range]');
        el.value=value;el.dispatchEvent(new Event('input'));
      }
      function bounds(svg,label){
        const path=svg.querySelector('.dust-body > path')||svg.querySelector('.body > path')||svg.querySelector('.tint');
        const inv=path.getCTM().inverse();
        const nodes=svg.querySelectorAll('.eye,.star-eye path,.mouth,.brow,.accentEyes path');
        for(const node of nodes){
          if(node.closest('[opacity="0"]')||!node.hasAttribute('d'))continue;
          const mat=inv.multiply(node.getCTM()),len=node.getTotalLength();
          for(let j=0;j<9;j++){
            const pt=node.getPointAtLength(len*j/8).matrixTransform(mat);
            if(!path.isPointInFill(pt))bad.add(label+' '+node.getAttribute('class'));
          }
        }
      }
      for(const tag of ['star-compact','star-reactions','solar-radiance']){
        const r=one(tag),buttons=r.querySelectorAll(tag==='star-compact'?'.moods button':'nav button');
        let count=0;
        for(const btn of buttons){
          btn.click();
          const actors=r.querySelectorAll('.pair svg');
          for(let ms=0;ms<=Number(r.querySelector('input[type=range]').max);ms+=50){
            seek(r,ms);
            actors.forEach((svg,i)=>bounds(svg,tag+' '+btn.textContent+' '+i));count+=actors.length;
          }
          if(tag==='star-compact'){
            const q=s=>r.querySelector(s);
            q('.local').click();
            if(new Set([...r.querySelectorAll('article>small')].map(el=>el.textContent)).size<2)bad.add('개별 시점');
            q('.peak').click();
            if(+q('.time').value!==starReactionNotes[btn.value][1])bad.add('공통 시점');
            for(const k of ['.glow','.color','.symbol']){
              q(k).click();q(k).click();
            }
            for(const i of [1,0]){
              q('select').selectedIndex=i;q('select').dispatchEvent(new Event('change'));
              if([...actors].some(svg=>svg.getBoundingClientRect().width!==(i?102:34)))bad.add('표시 배율');
            }
          }
          r.querySelector('.reset').click();
        }
        stats[tag]=count;
      }
      const eye=one('star-eyes');
      const expressions=eye.querySelectorAll('nav button');
      for(const btn of expressions){
        btn.click();seek(eye,1200);
        if(btn.getAttribute('aria-pressed')!=='true')bad.add('눈 선택');
      }
      stats.eyes=expressions.length*eye.querySelectorAll('.stage svg').length;
      const r=one('star-profiles'),items=r.querySelectorAll('.list button');
      const distinct=new Set();
      for(const btn of items){
        btn.click();
        const s=starProfileData.find(v=>v.id===btn.value),card=r.querySelector('.card');
        if(![s.name,s.action,s.mood,s.color.toUpperCase()].every(v=>card.textContent.includes(v)))bad.add(s.name);
        if(card.querySelectorAll('svg').length!==2||card.querySelectorAll('.wash path').length!==4)bad.add('원화 '+s.name);
        distinct.add(btn.value);
      }
      stats.profiles=distinct.size;
      const sizes=one('solar-sizes');
      let measured=0;
      for(const device of Object.keys(solarSizes))for(let level=1;level<=6;level++){
        for(const [selector,value] of [['.device',device],['.level',level]]){
          const input=sizes.querySelector(selector);input.value=value;input.dispatchEvent(new Event('change'));
        }
        for(const cell of sizes.querySelectorAll('[data-place]')){
          const [w,h]=solarSizes[device][level-1][cell.dataset.place];
          const box=cell.querySelector('svg').getBoundingClientRect();
          if(Math.abs(box.width-w)>.1||Math.abs(box.height-h)>.1)bad.add('크기 '+device+' '+level+' '+cell.dataset.place);
          measured++;
        }
      }
      stats.sizes=measured;
      const growth=one('star-continuity'),picker=growth.querySelector('select');
      stats.growth=0;
      for(const option of picker.options){
        picker.value=option.value;picker.dispatchEvent(new Event('change'));
        for(let t=0;t<=3750;t+=75){
          seek(growth,t);
          growth.querySelectorAll('.chosen svg').forEach((svg,i)=>{
            bounds(svg,option.textContent+' Lv.'+(i+1));stats.growth++;
          });
        }
      }
      function input(el,value){el.value=value;el.dispatchEvent(new Event('input'))}
      for(const tag of ['star-nebula','star-encounter']){
        const area=one(tag),[left,right]=area.querySelectorAll('select');
        stats[tag]=0;
        for(const a of left.options)for(const b of right.options){
          if(a.value===b.value)continue;
          left.value=a.value;right.value=b.value;left.dispatchEvent(new Event('change'));
          const icons=[...area.querySelectorAll('.sky svg')];
          const label=tag+' '+a.value+' '+b.value;
          function inspect(){
            const [first,second]=icons.map(svg=>svg.querySelector('.tint').getBoundingClientRect());
            if(first.right>second.left)bad.add(label+' 겹침');
            icons.forEach(svg=>bounds(svg,label));
            stats[tag]++;
          }
          if(tag==='star-nebula'){
            input(area.querySelector('.gap'),0);
            for(const button of area.querySelectorAll('.clouds button')){
              button.click();area.querySelector('.peak').click();
              for(const d of [-100,100]){input(area.querySelector('.dir'),d);inspect()}
            }
          }else{
            for(let t=0;t<=8000;t+=200){input(area.querySelector('.time'),t);inspect()}
          }
        }
      }
      return {...stats,bad:[...bad]};
    });
    console.log(width,JSON.stringify(stats));
    check(stats['star-compact']===3660&&stats['star-reactions']===1830&&stats['solar-radiance']===2280&&stats.eyes===72&&stats.profiles===50&&stats.sizes===96&&stats.growth===1836&&stats['star-nebula']===360&&stats['star-encounter']===1230&&!stats.bad.length,[width,stats]);
    const meet=page.locator('star-encounter');
    const press=locator=>width===320?locator.tap():locator.click();
    async function checkTouch(){
      const stars=meet.locator('.star');
      await press(stars.first());
      const text=await meet.locator('b').innerText();
      assert(text.includes('쓰다듬기'));
      await press(stars.last());
      assert.equal(await meet.locator('b').innerText(),text);
      await meet.locator('.play:enabled').waitFor({state:'attached',timeout:3000});
      assert.equal(await meet.locator('.time').inputValue(),'0');
    }
    await press(meet.locator('.phases button').nth(2));
    await press(meet.locator('.play'));
    await checkTouch();
    await page.emulateMedia({reducedMotion:'reduce'});
    for(const tag of ['star-focus','star-tempo','star-lift','star-room','star-compact','star-density','star-continuity','star-reactions','solar-radiance','star-nebula','star-encounter']){
      await page.locator(tag+' '+(tag==='star-nebula'?'.time':'input[type=range]')+':disabled').waitFor({state:'attached',timeout:5000});
    }
    await press(meet.locator('.play'));
    await checkTouch();
    console.log(width,'동작 줄이기 전환 11개 및 인사 중 직접 교감·중복 차단·복귀 확인');
    await page.close();
  }
  assert.deepEqual(failures,[]);
  console.log('PASS');
}finally{await browser.close()}
