import {chromium} from 'playwright-core';import {readFileSync} from 'node:fs';
const [base,out]=process.argv.slice(2);const st=readFileSync(new URL('./state-prologue.json',import.meta.url),'utf8');
const b=await chromium.launch({channel:'chrome'});
for(const lang of ['ko','en']){const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,locale:lang,reducedMotion:'reduce'});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(([s,l])=>{if(!sessionStorage.getItem('__i')){localStorage.setItem('tiny-dust-club-v1',s);localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:true,visualEffects:true,language:l,introSeen:true}));sessionStorage.setItem('__i','1');}},[st,lang]);
 await p.goto(base);await p.waitForLoadState('networkidle');await p.waitForTimeout(2000);
 {const bp=p.locator('#beginPlaying:visible');if(await bp.count()){await bp.click();await p.waitForTimeout(800);}}
 for(let i=0;i<4&&await p.locator('#modal:not(.hidden)').count();i++){await p.keyboard.press('Escape');await p.waitForTimeout(400);}
 const r={lang};
 await p.locator('#roomQuestGuide').click();await p.waitForTimeout(700);
 r.today=await p.evaluate(()=>{const c=document.querySelector('#nari-panel-today .shelter-memory-card');const g=document.querySelector('#nari-panel-today .nari-current-goal');return {card:c?.innerText.replace(/\s+/g,' ').slice(0,120),cardAction:!!c?.querySelector('.memory-action'),goal:g?.innerText.replace(/\s+/g,' ').slice(0,140)};});
 await p.screenshot({path:`${out}/flow1-today-${lang}.png`});
 await p.locator('#nari-panel-today [data-room-memory]').first().click();await p.waitForTimeout(800);
 const grow=p.locator('#modal [data-memory-grow]').first();r.growBtn=await grow.count()?(await grow.innerText()).trim():null;
 await p.screenshot({path:`${out}/flow1-memory-${lang}.png`});
 if(r.growBtn){await grow.click();await p.waitForTimeout(900);r.after=await p.evaluate(()=>({title:document.querySelector('#modal:not(.hidden) h2')?.textContent,main:document.querySelector('#main h1, #main .heading h1')?.textContent}));await p.screenshot({path:`${out}/flow1-after-${lang}.png`});}
 r.errs=errs;console.log(JSON.stringify(r));await p.close();}
await b.close();
