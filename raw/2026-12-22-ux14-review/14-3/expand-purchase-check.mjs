import {chromium} from 'playwright-core';import {readFileSync} from 'node:fs';
const S=process.argv[2];const b=await chromium.launch({channel:'chrome'});
const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
await ctx.addInitScript(s=>{if(!sessionStorage.getItem('__inj')){localStorage.setItem('tiny-dust-club-v1',s);sessionStorage.setItem('__inj','1');}},readFileSync(S+'/st/zones.json','utf8'));
const p=await ctx.newPage();p.setDefaultTimeout(8000);await p.goto('https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/');await p.waitForTimeout(1500);
for(let i=0;i<3;i++){const c=p.locator('#modal:not(.hidden) button[aria-label*="닫기"]:visible').first();if(await c.count()){await c.click();await p.waitForTimeout(500);}else break;}
await p.locator('nav [data-page="shop"]').click();await p.waitForTimeout(800);
await p.locator('.shop-galaxy-line').click();await p.waitForTimeout(400);
await p.locator('[data-upgrade-room="gold"]').click();await p.waitForTimeout(1200);
const modal=await p.evaluate(()=>{const m=document.querySelector('#modal:not(.hidden)');return m?m.innerText.slice(0,100).replace(/\n/g,' / '):null});
const ok=p.locator('#modal:not(.hidden) button.primary:visible').first();if(modal&&await ok.count()){await ok.click();await p.waitForTimeout(1200);}
for(let i=0;i<2;i++){const c=p.locator('#modal:not(.hidden) button[aria-label*="닫기"]:visible').first();if(await c.count()){await c.click();await p.waitForTimeout(500);}}
const r=await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('tiny-dust-club-v1'));const st=s.state||s;return {lv:st.roomLevel,gold:st.gold,open:document.querySelector('.shop-galaxy-disclosure')?.open,line:document.querySelector('.shop-galaxy-line small')?.textContent}});
console.log('modal:',modal);console.log(JSON.stringify(r));await b.close();
