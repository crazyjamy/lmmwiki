import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const width of [320,390,768,1200]){
  const p=await browser.newPage({viewport:{width,height:1000}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('requestfailed',r=>errors.push(r.url()));
  await p.goto(new URL('../docs/design-examples/solar/sky-depth.html',import.meta.url).href);
  p.setDefaultTimeout(2000);
  await p.screenshot({path:'/tmp/depth22-'+width+'.png',fullPage:true});
  const measure=()=>p.evaluate(()=>[...document.querySelectorAll('article canvas')].map(c=>{
   const d=c.getContext('2d').getImageData(0,0,780,962).data;
   let v=0,hash=0;
   for(let i=0;i<d.length;i+=4){v+=d[i]*.2126+d[i+1]*.7152+d[i+2]*.0722;hash=Math.imul(hash^d[i+1],16777619)}
   return [+(v/(d.length/4)).toFixed(3),hash]
  }));
  const base=await measure();
  if(width===1200)console.log('② 상단 962행 평균 Y′ 및 픽셀 비교값',base);
  for(const id of ['far','dust','air']){
   await p.uncheck('#'+id);
   const now=await measure();
   assert.deepEqual(now[0],base[0]);assert.notEqual(now[1][1],base[1][1]);
   await p.check('#'+id);assert.deepEqual(await measure(),base);
  }
  for(let i=0;i<5;i++){
   await p.selectOption('#sky',String(i));const [a,b]=await measure();
   if(width===1200)console.log(i+1,a[0],b[0]);
   assert.ok(Math.abs(a[0]-b[0])<.25);
  }
  for(const n of [1,9,24,50]){
   await p.click('#count [value="'+n+'"]');
   for(const m of ['home','quiet','stars','none']){
    await p.selectOption('#layer',m);
    await p.evaluate(()=>Promise.all(Array.from(document.images,i=>i.decode())));
    assert.equal(await p.locator(m==='none'?'img[hidden]':'img[src$="'+m+'-'+n+'.png"]').count(),2);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   }
  }
  if(width<681)for(let i=0;i<2;i++){
   await p.locator('#switch button').nth(i).click();
   assert.ok((await p.locator('article:visible b').innerText()).startsWith((i+2)+'단계'));
  }
  assert.deepEqual(errors,[]);console.log(width,'PASS');await p.close();
 }
}finally{await browser.close()}
