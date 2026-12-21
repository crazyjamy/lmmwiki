// 옆 저장소의 공개판 web/을 격리된 브라우저에서 연다. 실사용자의 저장 기록은 읽지 않는다.
import {createRequire} from 'node:module';
import {resolve,sep} from 'node:path';
import {existsSync,writeFileSync} from 'node:fs';
import {createState} from '../../dustgame/web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../../dustgame/web/player-settings.mjs';
const {chromium}=createRequire(new URL('../../dustgame/package.json',import.meta.url))('playwright-core');
const root=resolve('../dustgame/web');
const browser=await chromium.launch({channel:'chrome'});
async function measure(width,height,level){
 const page=await browser.newPage({viewport:{width,height},locale:'ko',reducedMotion:'reduce',isMobile:width<768,hasTouch:width<768});
 page.setDefaultTimeout(3500);
 try{
 await page.route('**/*',r=>{
  const url=new URL(r.request().url()),file=resolve(root,'.'+url.pathname);
  if(url.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return r.abort();
  return r.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
 });
 const s=createState(Date.now());
 s.roomLevel=30;s.dusts[0].xp=2*(level-1);s.seenMatureHomeNote=true;
 await page.addInitScript(([s,key,prefs])=>{
   localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
   localStorage.setItem(key,JSON.stringify(prefs));
 },[s,PREFS_KEY,{...defaultPreferences(),language:'ko'}]);
 await page.goto('http://design.test/index.html');
 await page.click('#beginPlaying');
 const result={};
 const read=async(name,selector)=>{
  const svg=page.locator(selector+' .dust-art svg').first();
  await svg.waitFor();
  result[name]=await svg.evaluate(el=>{
    const r=el.getBoundingClientRect(),p=el.querySelector('.dust-body > path').getBoundingClientRect();
    return [r.width,r.height,p.width,p.height].map(n=>+n.toFixed(3));
  });
 };
 await read('room','.room-dust.selected');
 await page.locator('.room-dust.selected .dust-hit-area').click();
 await read('dock','.compact-profile');
 await page.locator('.care-dock [data-detail=crumb]').click();
 await read('detail','#modal .pet-portrait');
 await page.keyboard.press('Escape');
 await page.locator('[data-page=collection]:visible').first().click();
 await page.locator('#collection-tab-dust').click();
 await read('catalog','#dustFilterResults [data-detail=crumb]');
 return result;
 }catch(e){console.log((await page.locator('body').innerText()).slice(-360));throw e}
 finally{await page.close()}
}
try{
 const sizes={};
 for(const [w,h] of [[320,568],[390,844],[430,932],[1280,800]]){
   const rows=[];
   for(let i=1;i<=6;i+=2)rows.push(...await Promise.all([measure(w,h,i),measure(w,h,i+1)]));
   sizes[w+'×'+h]=rows;
   console.log(w,rows.map(row=>Object.values(row).map(a=>a[0])));
 }
 writeFileSync('docs/design-examples/solar/sizes.js','// scripts/solar-sizes.mjs · SVG 폭과 높이, 몸통 폭과 높이 (CSS px)\nwindow.solarSizes = '+JSON.stringify(sizes,null,1)+';\n');
}finally{await browser.close()}
