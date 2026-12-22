import {chromium} from 'playwright-core';import {readFileSync} from 'node:fs';
const S=process.argv[2];const U=process.argv[3]||'https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/';
const b=await chromium.launch({channel:'chrome'});const zones=readFileSync(S+'/st/zones.json','utf8');
for(const how of ['click','tap']){
 const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 await ctx.addInitScript(s=>{if(!sessionStorage.getItem('__inj')){localStorage.setItem('tiny-dust-club-v1',s);sessionStorage.setItem('__inj','1');}},zones);
 const p=await ctx.newPage();await p.goto(U);await p.waitForTimeout(1500);
 const g=p.locator('#beginPlaying:visible');const intro=await g.count();if(intro){await g[how]();await p.waitForTimeout(1200);}
 const before=await p.evaluate(()=>({j:!!document.querySelector('.life-dialog'),ae:document.activeElement?.id||document.activeElement?.className||document.activeElement?.tagName}));
 const c=p.locator('button[aria-label*="닫기"]:visible').first();await c[how]();await p.waitForTimeout(1500);
 const after=await p.evaluate(()=>{const t=document.querySelector('#uiTooltip');const a=document.activeElement;return {ae:a?.id||a?.className||a?.tagName,fv:a?.matches?.(':focus-visible'),tip:t.hidden?null:t.textContent}});
 console.log(how,'intro',intro,JSON.stringify(before),JSON.stringify(after));await ctx.close();}
await b.close();
