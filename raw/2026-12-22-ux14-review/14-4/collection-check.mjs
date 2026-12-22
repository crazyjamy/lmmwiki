import {chromium} from 'playwright-core';import {readFileSync,existsSync} from 'node:fs';import {resolve,sep} from 'node:path';
const S=process.argv[2];const BASE=process.argv[3]||'local';const root=resolve(S,'pv/web');const O=S+'/'+(process.argv[4]||'l4');
const b=await chromium.launch({channel:'chrome'});const out=[];
const states={zones:readFileSync(S+'/st/zones.json','utf8'),shelterStart:readFileSync(S+'/st/shelterStart.json','utf8'),skyEnd:readFileSync(S+'/st/skyEnd.json','utf8')};
for(const [w,lang,st] of [[320,'ko','zones'],[390,'ko','zones'],[430,'ko','zones'],[390,'en','zones'],[1280,'ko','zones'],[390,'ko','shelterStart'],[390,'ko','skyEnd']]){
 const m=w<1000;const ctx=await b.newContext({viewport:{width:w,height:m?844:800},isMobile:m,hasTouch:m,deviceScaleFactor:2,reducedMotion:'reduce'});
 if(BASE==='local')await ctx.route('**/*',r=>{const u=new URL(r.request().url());const f=resolve(root,'.'+u.pathname);if(u.host!=='design.test'||!f.startsWith(root+sep)||!existsSync(f))return r.abort();return r.fulfill({path:f,...(f.endsWith('.mjs')?{contentType:'text/javascript'}:{})});});
 await ctx.addInitScript(([s,lang])=>{if(!sessionStorage.getItem('__inj')){localStorage.setItem('tiny-dust-club-v1',s);localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:true,visualEffects:true,language:lang,introSeen:true}));sessionStorage.setItem('__inj','1');}},[states[st],lang]);
 const p=await ctx.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(BASE==='local'?'http://design.test/index.html':BASE);await p.waitForTimeout(1500);
 const g=p.locator('#beginPlaying:visible');if(await g.count()){await g.click();await p.waitForTimeout(1000);}
 for(let i=0;i<3;i++){const c=p.locator('#modal:not(.hidden) button[aria-label*="닫기"]:visible, #modal:not(.hidden) button[aria-label*="Close"]:visible').first();if(await c.count()){await c.click();await p.waitForTimeout(500);}else break;}
 await p.locator('nav [data-page="collection"]').click();await p.waitForTimeout(900);await p.evaluate(()=>scrollTo(0,0));
 const tag=`${lang}-${w}-${st}`;const r={tag};
 const meas=()=>p.evaluate(()=>({h:document.documentElement.scrollHeight,cards:document.querySelectorAll('#dustFilterResults .dust-card:not(.dust-tile)').length,tiles:document.querySelectorAll('.dust-tile').length,heads:[...document.querySelectorAll('.dust-grid-heading')].map(e=>e.textContent.trim()),ovf:document.documentElement.scrollWidth>innerWidth+1,tileSize:(e=>e?Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height):null)(document.querySelector('.dust-tile'))}));
 r.all=await meas();await p.screenshot({path:`${O}/${tag}-all.jpg`,type:'jpeg',quality:60});
 await p.evaluate(()=>{const h=[...document.querySelectorAll('.dust-grid-heading')][1];if(h)h.scrollIntoView();});await p.waitForTimeout(300);await p.screenshot({path:`${O}/${tag}-tiles.jpg`,type:'jpeg',quality:60});
 for(const f of ['found','missing']){const btn=p.locator(`[data-dust-filter="${f}"]`);if(await btn.count()){await btn.click();await p.waitForTimeout(600);r[f]=await meas();}}
 const t=p.locator('.dust-tile').first();if(await t.count()){await t.click();await p.waitForTimeout(800);r.clue=await p.evaluate(()=>{const m=document.querySelector('#modal:not(.hidden)');return m?m.innerText.slice(0,30).replace(/\n/g,' / '):null});}
 r.errs=errs;out.push(JSON.stringify(r));await ctx.close();}
console.log(out.join('\n'));await b.close();
