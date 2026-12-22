import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const browser=await chromium.launch({channel:'chrome'});
try{
  for(const width of [320,860]){
    const p=await browser.newPage({viewport:{width,height:950},hasTouch:width===320,isMobile:width===320});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('requestfailed',r=>errors.push(r.url()));
    await p.goto(new URL('../docs/design-examples/solar/age.html',import.meta.url).href);
    const h=p.locator('star-age');
    const report=await h.evaluate(host=>{
      const root=host.shadowRoot,q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
      const change=(s,i)=>{q(s).selectedIndex=i;q(s).dispatchEvent(new Event('change'))};
      const seek=(s,t)=>{q(s).value=t;q(s).dispatchEvent(new Event('input'))};
      const bad=new Set();
      let board=0,room=0;
      function check(svg,label){
        const body=svg.querySelector('.body>path,.dust-body>path')||svg.querySelector('.tint');
        const inv=body.getCTM().inverse();
        const box=body.getBoundingClientRect();
        if(!box.width)bad.add(label+' 몸');
        for(const node of svg.querySelectorAll('.eye,.mouth,.accentEyes path')){
          if(node.closest('[opacity="0"]')||!node.hasAttribute('d'))continue;
          const matrix=inv.multiply(node.getCTM()),len=node.getTotalLength();
          for(let j=0;j<9;j++){
            if(!body.isPointInFill(node.getPointAtLength(len*j/8).matrixTransform(matrix)))bad.add(label+' 얼굴');
          }
        }
        return box;
      }
      for(let i=0;i<6;i++){
        change('.ages select',i);
        const cells=all('.series button');
        for(let t=0;t<=3750;t+=50){
          seek('.clock',t);
          cells.forEach((btn,j)=>{
            const svg=btn.querySelector('svg'),box=check(svg,i+'-'+j),cell=btn.getBoundingClientRect();
            if(!!svg.querySelector('.mouth')!==(j>0))bad.add('입 '+j);
            if(box.left<cell.left||box.right>cell.right||box.top<cell.top||box.bottom>cell.bottom)bad.add('카드 '+i+'-'+j);
            board++;
          });
        }
        for(let j=0;j<6;j++){
          all('.series button')[j].click();
          if(q('.level').selectedIndex!==j||q('section select').selectedIndex!==i)bad.add('단계 이동');
          for(let n=0;n<3;n++){
            change('.count',n);
            if(+q('.scrub').max!==(j===5?2750:2200))bad.add('길이');
            for(let t=0;t<=+q('.scrub').max;t+=50){
              seek('.scrub',t);
              const box=check(q('.sky>svg'),i+'-'+j+'-'+n);
              if(box.bottom>q('.panel').getBoundingClientRect().top)bad.add('패널 '+i+'-'+j+'-'+n);
              if(q('.prizes').style.opacity!=='0'||q('.panel svg'))bad.add('보상');
              room++;
            }
          }
          q('.returnBoard').click();
        }
      }
      return {board,room,bad:[...bad]};
    });
    console.log(width,JSON.stringify(report));
    assert.deepEqual(report,{board:2736,room:5058,bad:[]});
    const press=el=>width===320?el.tap():el.click();
    await press(h.locator('.series button').first());
    await press(h.locator('.hit'));
    await h.locator('[data-state="invite"]').waitFor({timeout:4000});
    await press(h.locator('.hit'));
    await h.locator('[data-state="reply"]').waitFor({timeout:3000});
    await h.locator('[data-state="ready"]').waitFor({timeout:5000});
    await p.emulateMedia({reducedMotion:'reduce'});
    await h.locator('[data-reduced=true]').waitFor();
    await press(h.locator('.returnBoard'));
    assert(await h.locator('.run').isHidden());
    await press(h.locator('.peak'));
    assert.deepEqual(errors,[]);await p.close();
  }
  console.log('PASS');
}finally{await browser.close()}
