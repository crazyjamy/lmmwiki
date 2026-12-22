import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const source=execFileSync('git',['-C','../dustgame','show','43ba8a4:web/rooms.mjs'],{encoding:'utf8'});
const tiers=[...source.matchAll(/name:'([^']+)',color:'[^']+',accent:'([^']+)'/g)].map(m=>[m[1],m[2]]);
assert.equal(tiers.length,10);
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const width of [320,390,768,1200]){
  const p=await browser.newPage({viewport:{width,height:980}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('requestfailed',r=>errors.push(r.url()));
  await p.goto(new URL('../docs/design-examples/solar/sky-tiers.html',import.meta.url).href);
  p.setDefaultTimeout(2500);
  await p.screenshot({path:'/tmp/tiers-'+width+'.png',fullPage:true});
  assert.deepEqual(await p.evaluate(()=>themes.map(t=>t.slice(0,2))),tiers);
  for(let i=0;i<10;i++){
   if(width<721)await p.selectOption('#pick',String(i));
   else await p.click('#themes [value="'+i+'"]');
   const titles=await p.locator('h2').allTextContents();
   assert.ok(titles[1].includes(tiers[i][0])&&titles[0].includes(i?tiers[i-1][0]:'고요한 우주'));
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   if(width<721)for(const j of [0,1]){
    await p.locator('#switch button').nth(j).click();
    assert.equal(await p.locator('article:visible h2').innerText(),titles[j]);
   }
   if(width===1200){
    const stats=await p.evaluate(()=>Array.from(document.querySelectorAll('article canvas'),c=>{
     const d=c.getContext('2d').getImageData(0,0,780,962).data;
     let sum=0;
     for(let j=0;j<d.length;j+=4)sum+=d[j]*.2126+d[j+1]*.7152+d[j+2]*.0722;
     return +(sum/(780*962)).toFixed(2);
    }));
    console.log(titles[1],stats.join(' → '));
   }
  }
  await p.check('#tint');assert.equal(await p.locator('.tint:not([hidden])').count(),2);
  for(const n of [1,9,24,50]){
   await p.click('#count [value="'+n+'"]');
   for(const m of ['home','quiet','stars','none']){
    await p.selectOption('#mode',m);
    await p.evaluate(()=>Promise.all(Array.from(document.images,i=>i.decode())));
    assert.equal(await p.locator(m==='none'?'img[hidden]':'img[src$="'+m+'-'+n+'.png"]').count(),2);
   }
  }
  assert.deepEqual(errors,[]);console.log(width,'PASS');await p.close();
 }
}finally{await browser.close()}
