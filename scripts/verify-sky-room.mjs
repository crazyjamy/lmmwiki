import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const width of [320,390,1200]){
  const p=await browser.newPage({viewport:{width,height:1050}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('requestfailed',r=>errors.push(r.url()));
  await p.goto(new URL('../docs/design-examples/solar/sky-room.html',import.meta.url).href);
  p.setDefaultTimeout(2000);
  for(const n of [1,9,24,50]){
   await p.click('#count [value="'+n+'"]');
   for(const mode of ['stars','quiet','home']){
    await p.selectOption('#layer',mode);
    await p.evaluate(()=>Promise.all(Array.from(document.images,i=>i.decode())));
    assert.equal(await p.locator('img[src$="'+mode+'-'+n+'.png"]').count(),3);
   }
   if(width===1200||n===9)await p.screenshot({path:'/tmp/sky22b/view-'+width+'-'+n+'.png',fullPage:true});
   await p.click('#original');
   assert.equal(await p.locator('article:visible img[src$="original-'+n+'.png"]').count(),1);
   await p.click('#original');
  }
  await p.check('#tier');
  for(let i=0;i<5;i++){
   await p.selectOption('#sky',String(i));
   for(const h of [50,57,65]){
    if(width<801)await p.click('#height [value="'+h+'"]');
    const card=p.locator('article:visible').filter({hasText:h+'%'});
    assert.equal(await card.count(),1);
    assert.equal(await card.locator('img:visible').count(),2);
    assert.ok((await card.locator('b').innerText()).startsWith('①②③④⑤'[i]));
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   }
  }
  assert.deepEqual(errors,[]);console.log(width,'PASS');
  await p.close();
 }
}finally{await browser.close()}
