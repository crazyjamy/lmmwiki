// 3-8의 대표 시점을 고정하고 3-10과 같은 100 단위 viewBox에 놓아 배율 100%로 비교한다.
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const base=new URL('../docs/design-examples/solar/',import.meta.url);
const browser=await chromium.launch({channel:'chrome'});
try{
  const p=await browser.newPage({viewport:{width:980,height:900},deviceScaleFactor:1,reducedMotion:'no-preference'});
  await p.goto(new URL('reactions.html',base).href);
  await p.evaluate(()=>{
    const root=document.querySelector('star-reactions').shadowRoot;
    const audit=document.createElement('section');
    audit.style.cssText='width:962px;padding:16px;box-sizing:border-box;color:#e4ecff;background:#0f192e;font:14px/1.5 system-ui,sans-serif';
    const row=()=>{const el=document.createElement('div');el.style.cssText='display:grid;grid-template-columns:80px repeat(6,1fr);place-items:center;border-bottom:1px solid #263453';audit.append(el);return el};
    for(const width of [65.52,34]){
      root.querySelector("nav button").click();root.querySelector(".reset").click();
      const head=row();head.style.height='42px';
      for(const label of [width+'px','솔라',...starShapes.map(s=>s.name)]){
        const title=document.createElement('b');title.textContent=label;head.append(title);
      }
      for(const [i,btn] of [null,...root.querySelectorAll('nav button')].entries()){
        if(btn){btn.click();root.querySelector('.peak').click()}
        const line=row();line.style.height=(width+22)+'px';
        const title=document.createElement('span');title.textContent=btn?.textContent||'기본';line.append(title);
        const prefix='audit'+width.toFixed(0)+'-'+i+'-';
        for(const svg of root.querySelectorAll('.pair svg')){
          const box=document.createElement('div');
          box.innerHTML=svg.outerHTML.replaceAll('id="','id="'+prefix).replaceAll('url(#','url(#'+prefix);
          const icon=box.firstElementChild;
          icon.setAttribute('viewBox','0 0 100 100');
          icon.style.cssText='overflow:visible;display:block;width:'+width+'px;height:'+width+'px';
          icon.querySelectorAll('.glint').forEach(node=>node.remove());
          line.append(icon);
        }
      }
    }
    document.body.replaceChildren(audit);
    document.body.style.cssText='margin:0;padding:0;max-width:none';
  });
  await p.locator('section').screenshot({path:fileURLToPath(new URL('motion-audit.png',base))});
}finally{await browser.close()}
