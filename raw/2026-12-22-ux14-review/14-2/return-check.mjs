import {chromium} from 'playwright-core';import {readFileSync,existsSync} from 'node:fs';import {resolve,sep} from 'node:path';
const S=process.argv[2];const BASE=process.argv[3]||'local';const root=resolve(S,'pv/web');const O=S+'/'+(process.argv[4]||'l2');
const b=await chromium.launch({channel:'chrome'});
for(const [w,lang,gap] of [[390,'ko',120],[390,'ko',30],[390,'en',86400],[1280,'ko',86400],[320,'ko',86400]]){
 const m=w<1000;const ctx=await b.newContext({viewport:{width:w,height:m?844:800},isMobile:m,hasTouch:m,deviceScaleFactor:2,reducedMotion:'reduce'});
 if(BASE==='local')await ctx.route('**/*',r=>{const u=new URL(r.request().url());const f=resolve(root,'.'+u.pathname);if(u.host!=='design.test'||!f.startsWith(root+sep)||!existsSync(f))return r.abort();return r.fulfill({path:f,...(f.endsWith('.mjs')?{contentType:'text/javascript'}:{})});});
 const t0=Date.now();await ctx.clock.install({time:t0});
 await ctx.addInitScript(([s,lang])=>{if(!localStorage.getItem('__inj')){localStorage.setItem('tiny-dust-club-v1',s);localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:true,visualEffects:true,language:lang,introSeen:true}));localStorage.setItem('__inj','1');}},[readFileSync(S+'/st/zones.json','utf8'),lang]);
 const U=BASE==='local'?'http://design.test/index.html':BASE;
 let p=await ctx.newPage();p.setDefaultTimeout(8000);await p.goto(U);await p.waitForTimeout(1500);
 const g=p.locator('#beginPlaying:visible');if(await g.count()){await g.click();await p.waitForTimeout(800);}
 const first={modal:await p.evaluate(()=>!!document.querySelector('.life-dialog')),toast:await p.evaluate(()=>document.querySelector('#toast.show')?document.querySelector('#toastMessage').textContent:null)};
 await p.waitForTimeout(2500);await p.close();
 await ctx.clock.setSystemTime(t0+10000+gap*1000);
 p=await ctx.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(U);await p.waitForTimeout(1200);
 const g2=p.locator('#beginPlaying:visible');if(await g2.count()){await g2.click();await p.waitForTimeout(800);}
 const r=await p.evaluate(()=>({modal:!!document.querySelector('.life-dialog'),toast:document.querySelector('#toast.show')?document.querySelector('#toastMessage').textContent:null,badge:document.querySelector('#lifeUnread').textContent,badgeVisible:getComputedStyle(document.querySelector('#lifeUnread')).display}));
 const tag=`${lang}-${w}-${gap}s`;await p.screenshot({path:`${O}/${tag}.jpg`,type:'jpeg',quality:60});
 // open journal and claim
 let claim=null;
 if(r.toast){await p.locator('[data-life-book]:visible').first().click();await p.waitForTimeout(900);
  const before=await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('tiny-dust-club-v1'));return (s.state||s).sparkles});
  const c=p.locator('[data-journal-sparkle]:visible').first();
  if(await c.count()){await c.click();await p.waitForTimeout(1000);}
  const after=await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('tiny-dust-club-v1'));return (s.state||s).sparkles});
  claim={hasButton:before!==after,before,after,journalOpen:await p.evaluate(()=>!!document.querySelector('.life-dialog'))};
  await p.screenshot({path:`${O}/${tag}-journal.jpg`,type:'jpeg',quality:60});
  const x=p.locator('#modal:not(.hidden) button[aria-label*="닫기"]:visible, #modal:not(.hidden) button[aria-label*="Close"]:visible').first();if(await x.count())await x.click();await p.waitForTimeout(500);
  claim.badgeAfter=await p.evaluate(()=>document.querySelector('#lifeUnread').textContent);}
 console.log(JSON.stringify({tag,first,second:r,claim,errs}));await ctx.close();}
await b.close();
