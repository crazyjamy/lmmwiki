import {chromium} from 'playwright-core';import {readFileSync} from 'node:fs';
const P=process.env.URL||'https://crazyjamy.github.io/dustgame/index.html';const out=process.argv[2];
const st=readFileSync(new URL('./state-guest.json',import.meta.url),'utf8');const b=await chromium.launch({channel:'chrome'});
for(const lang of ['ko','en']){
 const p=await b.newPage({viewport:{width:1280,height:800},locale:lang,reducedMotion:'reduce'});
 await p.addInitScript(([s,lang])=>{if(!sessionStorage.getItem('__inj')){localStorage.setItem('tiny-dust-club-v1',s);sessionStorage.setItem('__inj','1');}},[st,lang]);
 await p.goto(P);await p.waitForTimeout(1500);
 const begin=p.locator('#beginPlaying:visible');if(await begin.count()){await begin.click();await p.waitForTimeout(800);}
 const r={lang};
 const closeModal=async()=>{for(let i=0;i<3&&await p.locator('#modal:not(.hidden)').count();i++){await p.keyboard.press('Escape');await p.waitForTimeout(400);}};
 await closeModal();
 // 설치물 Alt+방향키 (배치 모드 아님)
 const item=p.locator('[data-room-item="furniture"][data-room-id="windchime"]').first();
 r.itemFound=await item.count();
 if(r.itemFound){
  const pos=()=>item.evaluate(e=>({l:parseFloat(e.style.left),t:parseFloat(e.style.top)}));
  const saved=()=>p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('tiny-dust-club-v1')).roomPositions?.furniture?.windchime??null));
  await item.focus();r.focused=await item.evaluate(e=>document.activeElement===e);
  r.before=await pos();r.savedBefore=await saved();
  for(let i=0;i<3;i++)await p.keyboard.press('Alt+ArrowRight');
  await p.keyboard.press('Alt+ArrowUp');await p.waitForTimeout(300);
  r.after=await pos();r.savedAfter=await saved();
  await p.keyboard.press('ArrowRight');await p.waitForTimeout(200);r.plainArrow=await pos();
  await p.screenshot({path:`${out}/alt-arrow-${lang}.png`});
  await p.reload();await p.waitForTimeout(1500);await closeModal();r.afterReload=await pos();
 }
 // 상점 탭 Home/End/방향키
 await p.locator('[data-page="shop"]:visible').first().click();await p.waitForTimeout(800);
 const sel=()=>p.evaluate(()=>{const a=document.activeElement;return {focus:a?.id,selected:document.querySelector('.shop-tabs [aria-selected="true"]')?.id};});
 await p.locator('#shop-tab-furniture').focus();
 await p.keyboard.press('End');await p.waitForTimeout(300);r.end=await sel();
 await p.keyboard.press('Home');await p.waitForTimeout(300);r.home=await sel();
 await p.keyboard.press('ArrowLeft');await p.waitForTimeout(300);r.left=await sel();
 await p.keyboard.press('ArrowRight');await p.waitForTimeout(300);r.right=await sel();
 await p.screenshot({path:`${out}/shop-tabs-${lang}.png`});
 console.log(JSON.stringify(r));await p.close();}
await b.close();
