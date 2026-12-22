import {chromium} from 'playwright-core';import {readFileSync} from 'node:fs';
const S=process.argv[2];const U=process.argv[3];const b=await chromium.launch({channel:'chrome'});
for(const [w,lang] of [[390,'ko'],[390,'en'],[1280,'ko']]){
const m=w<1000;const ctx=await b.newContext({viewport:{width:w,height:m?844:800},isMobile:m,hasTouch:m,deviceScaleFactor:2,reducedMotion:'reduce'});
await ctx.addInitScript(([s,lang])=>{if(!sessionStorage.getItem('__inj')){localStorage.setItem('tiny-dust-club-v1',s);localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:true,visualEffects:true,language:lang,introSeen:true}));sessionStorage.setItem('__inj','1');}},[readFileSync(S+'/st/zones.json','utf8'),lang]);
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(U);await p.waitForTimeout(1500);
const close=async()=>{for(let i=0;i<4;i++){const c=p.locator('#modal:not(.hidden) button[aria-label*="닫기"]:visible, #modal:not(.hidden) button[aria-label*="Close"]:visible').first();if(await c.count()){await c.click();await p.waitForTimeout(400);}else break;}};
await close();
const snap=()=>p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('tiny-dust-club-v1'));return {gold:s.gold,room:s.roomLevel,header:document.querySelector('#gold').textContent}});
await p.locator('nav [data-page="shop"]').click();await p.waitForTimeout(700);await p.locator('.shop-galaxy-line').click();await p.waitForTimeout(400);
const b0=await snap();await p.locator('[data-upgrade-room="gold"]').click();await p.waitForTimeout(1500);await close();
const b1=await snap();await p.reload();await p.waitForTimeout(1800);await close();const b2=await snap();
console.log(JSON.stringify({env:lang+'-'+w,before:b0,afterBuy:b1,afterReload:b2,kept:b1.gold===b2.gold&&b1.room===b2.room,errs}));await ctx.close();}
await b.close();
