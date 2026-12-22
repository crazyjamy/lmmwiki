import {chromium} from 'playwright-core';import {readFileSync} from 'node:fs';
const S=process.argv[2];const U='https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/';
const b=await chromium.launch({channel:'chrome'});const zones=readFileSync(S+'/st/zones.json','utf8');
const closeAll=async p=>{for(let i=0;i<3;i++){const c=p.locator('button[aria-label*="닫기"]:visible').first();if(await c.count()){await c.click({timeout:3000}).catch(()=>{});await p.waitForTimeout(500);}else break;}};
const enter=async p=>{const g=p.locator('#beginPlaying:visible');if(await g.count()){await g.click();await p.waitForTimeout(1000);}};
for(const gap of [30,120,3600]){
 const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 const t0=Date.now();await ctx.clock.install({time:t0});
 await ctx.addInitScript(s=>{if(!localStorage.getItem('__inj')){localStorage.setItem('tiny-dust-club-v1',s);localStorage.setItem('__inj','1');}},zones);
 let p=await ctx.newPage();p.setDefaultTimeout(8000);await p.goto(U);await p.waitForTimeout(1500);await enter(p);await closeAll(p);await p.waitForTimeout(2500);
 const seen1=await p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).state?.life?.lastSeen??JSON.parse(localStorage.getItem('tiny-dust-club-v1')).life?.lastSeen);
 await p.close();
 await ctx.clock.setSystemTime(t0+10000+gap*1000);
 p=await ctx.newPage();p.setDefaultTimeout(8000);await p.goto(U);await p.waitForTimeout(1500);await enter(p);
 const j=await p.evaluate(()=>{const d=document.querySelector('.life-dialog');return d?d.innerText.slice(0,60).replace(/\n/g,' / '):null});
 console.log(`gap ${gap}s lastSeen=${seen1?new Date(seen1).toISOString():'?'} 재진입 수첩=${j}`);
 await ctx.close();}
await b.close();
