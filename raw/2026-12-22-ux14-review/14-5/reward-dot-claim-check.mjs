import {chromium} from 'playwright-core';import {readFileSync,existsSync} from 'node:fs';import {resolve,sep} from 'node:path';
const S=process.argv[2];const BASE=process.argv[3]||'local';const root=resolve(S,'pv/web');const b=await chromium.launch({channel:'chrome'});
const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:'reduce'});
if(BASE==='local')await ctx.route('**/*',r=>{const u=new URL(r.request().url());const f=resolve(root,'.'+u.pathname);if(u.host!=='design.test'||!f.startsWith(root+sep)||!existsSync(f))return r.abort();return r.fulfill({path:f,...(f.endsWith('.mjs')?{contentType:'text/javascript'}:{})});});
await ctx.addInitScript(s=>{if(!sessionStorage.getItem('__inj')){localStorage.setItem('tiny-dust-club-v1',s);localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:true,visualEffects:true,language:'ko',introSeen:true}));sessionStorage.setItem('__inj','1');}},readFileSync(S+'/st/reward.json','utf8'));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(BASE==='local'?'http://design.test/index.html':BASE);await p.waitForTimeout(1500);
for(let i=0;i<3;i++){const c=p.locator('#modal:not(.hidden) button[aria-label*="닫기"]:visible').first();if(await c.count()){await c.click();await p.waitForTimeout(400);}else break;}
const dot=()=>p.evaluate(()=>document.querySelector('nav [data-page="collection"]').classList.contains('has-reward'));
const r={before:await dot()};
await p.locator('nav [data-page="collection"]').click();await p.waitForTimeout(800);
const tab=p.locator('[role="tab"]:has-text("수집")').first();if(await tab.count()){await tab.click();await p.waitForTimeout(800);}
const c=p.locator('[data-claim-theme]:visible').first();r.claimBtn=await c.count();
if(r.claimBtn){await c.click();await p.waitForTimeout(1200);for(let i=0;i<3;i++){const x=p.locator('#modal:not(.hidden) button[aria-label*="닫기"]:visible').first();if(await x.count()){await x.click();await p.waitForTimeout(400);}else break;}}
r.after=await dot();await p.reload();await p.waitForTimeout(1500);r.afterReload=await dot();r.errs=errs;console.log(JSON.stringify(r));await b.close();
