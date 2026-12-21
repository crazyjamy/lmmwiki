import {chromium} from 'playwright-core';import {readFileSync} from 'node:fs';
const [base,out,label]=process.argv.slice(2);const dir=new URL('.',import.meta.url);
const b=await chromium.launch({channel:'chrome'});const res=[];
const st=k=>readFileSync(new URL('state-'+k+'.json',dir),'utf8');
async function open(k,lang,w,h){const m=w<1000;const p=await b.newPage({viewport:{width:w,height:h},isMobile:m,hasTouch:m,deviceScaleFactor:2,locale:lang,reducedMotion:'reduce'});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.errs=errs;
 await p.addInitScript(([s,lang])=>{if(!sessionStorage.getItem('__inj')){localStorage.setItem('tiny-dust-club-v1',s);localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:true,visualEffects:true,language:lang,introSeen:true}));sessionStorage.setItem('__inj','1');}},[st(k),lang]);
 await p.goto(base);await p.waitForTimeout(1500);await settle(p);return p;}
async function settle(p){const begin=p.locator('#beginPlaying:visible');if(await begin.count()){await begin.click();await p.waitForTimeout(800);}
 for(let i=0;i<4&&await p.locator('#modal:not(.hidden)').count();i++){await p.keyboard.press('Escape');await p.waitForTimeout(400);}}
const mem=p=>p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('tiny-dust-club-v1'));return {rm:s.roomMemory,gold:s.gold,sp:s.sparkles,deco:s.decorations?.filter(d=>d==='homecoming-mobile').length,letter:JSON.stringify(s.roomMemory?.homecomingLetter??null)};});
async function nari(p,tab){await p.locator('#roomQuestGuide').click();await p.waitForTimeout(700);await p.locator('#nari-tab-'+tab).click();await p.waitForTimeout(500);
 return p.evaluate(t=>{const panel=document.getElementById('nari-panel-'+t);const c=panel?.querySelector('.shelter-memory-card');return {card:!!c,text:c?c.innerText.replace(/\s+/g,' ').slice(0,160):'',action:c?.querySelector('.memory-action')?.innerText.replace(/\s+/g,' ')||''};},tab);}
for(const lang of (process.env.LANGS||'ko,en').split(','))for(const [w,h] of (process.env.SIZES?JSON.parse(process.env.SIZES):[[390,844],[1280,800]])){
 for(const k of ['fresh','ready','done']){
  const p=await open(k,lang,w,h);const r={k,lang,w};
  try{
   r.today=await nari(p,'today');
   await p.screenshot({path:`${out}/${label}-${k}-today-${lang}-${w}.png`});
   r.progress=await p.evaluate(()=>{document.getElementById('nari-tab-progress').click();return 0;});await p.waitForTimeout(500);
   r.progress=await p.evaluate(()=>!!document.querySelector('#nari-panel-progress .shelter-memory-card'));
   if(k==='ready'){
    await p.locator('#nari-tab-today').click();await p.waitForTimeout(400);
    const before=await mem(p);r.before=before;
    await p.locator('#nari-panel-today .memory-action').click();await p.waitForTimeout(900);
    r.readerTitle=await p.locator('#modal:not(.hidden) h2').first().innerText().catch(()=>'' );
    r.afterRead=await mem(p);
    await p.screenshot({path:`${out}/${label}-ready-read-${lang}-${w}.png`});
    await p.reload();await p.waitForTimeout(1500);await settle(p);r.afterReload=await mem(p);
    r.todayAfter=await nari(p,'today');
    await settle(p);
   }
   if(k==='ready'||k==='done'){
    await settle(p);
    // 다시 읽기: 보관함 설치물 탭 별모빌 카드 → 기억 목록 → 마지막 기억
    const s0=await mem(p);
    await p.locator('[data-page="storage"]:visible').first().click();await p.waitForTimeout(600);
    const tab=p.locator('[data-storage-tab="furniture"]:visible').first();if(await tab.count()){await tab.click();await p.waitForTimeout(500);}
    const again=p.locator('#storagePanel [data-room-memory]:visible').first();r.rereadBtn=await again.count();
    if(r.rereadBtn){await again.scrollIntoViewIfNeeded();await again.click();await p.waitForTimeout(800);
     const ch=p.locator('#modal [data-memory-chapter="5"]').first();r.ch5=await ch.count();if(r.ch5){await ch.click();await p.waitForTimeout(700);}
     await p.screenshot({path:`${out}/${label}-${k}-reread-${lang}-${w}.png`});}
    const s1=await mem(p);r.rereadSame=JSON.stringify(s0)===JSON.stringify(s1);if(!r.rereadSame)r.reread=[s0,s1];
   }
  }catch(e){r.fail=e.message.split('\n')[0];}
  r.errors=p.errs;res.push(r);await p.close();}}
for(const r of res)console.log(JSON.stringify(r));await b.close();
