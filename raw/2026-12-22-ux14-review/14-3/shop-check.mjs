import {chromium} from 'playwright-core';import {readFileSync,existsSync} from 'node:fs';import {resolve,sep} from 'node:path';
const S=process.argv[2];const BASE=process.argv[3]||'local';const root=resolve(S,'pv/web');const O=S+'/'+(process.argv[4]||'l3');
const b=await chromium.launch({channel:'chrome'});const out=[];
const states={zones:readFileSync(S+'/st/zones.json','utf8'),shelterStart:readFileSync(S+'/st/shelterStart.json','utf8')};
async function open(w,lang,st){
 const m=w<1000;const ctx=await b.newContext({viewport:{width:w,height:m?844:800},isMobile:m,hasTouch:m,deviceScaleFactor:2,reducedMotion:'reduce'});
 if(BASE==='local')await ctx.route('**/*',r=>{const u=new URL(r.request().url());const f=resolve(root,'.'+u.pathname);if(u.host!=='design.test'||!f.startsWith(root+sep)||!existsSync(f))return r.abort();return r.fulfill({path:f,...(f.endsWith('.mjs')?{contentType:'text/javascript'}:{})});});
 await ctx.addInitScript(([s,lang])=>{if(!sessionStorage.getItem('__inj')){localStorage.setItem('tiny-dust-club-v1',s);localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:true,visualEffects:true,language:lang,introSeen:true}));sessionStorage.setItem('__inj','1');}},[states[st],lang]);
 const p=await ctx.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(BASE==='local'?'http://design.test/index.html':BASE);await p.waitForTimeout(1500);
 const g=p.locator('#beginPlaying:visible');if(await g.count()){await g.click();await p.waitForTimeout(1000);}
 for(let i=0;i<3;i++){const c=p.locator('button[aria-label*="닫기"]:visible, button[aria-label*="Close"]:visible').first();if(await c.count()){await c.tap?.().catch(()=>{});await c.click().catch(()=>{});await p.waitForTimeout(500);}else break;}
 await p.locator('nav [data-page="shop"]').click();await p.waitForTimeout(900);await p.evaluate(()=>scrollTo(0,0));
 return {p,ctx,errs};}
for(const [w,lang,st] of [[320,'ko','zones'],[390,'ko','zones'],[430,'ko','zones'],[390,'en','zones'],[1280,'ko','zones'],[1280,'en','zones'],[390,'ko','shelterStart']]){
 const {p,ctx,errs}=await open(w,lang,st);const tag=`${lang}-${w}-${st}`;
 const m=async()=>p.evaluate(()=>({h:document.documentElement.scrollHeight,tabsTop:Math.round(document.querySelector('.shop-tabs').getBoundingClientRect().top),ovf:document.documentElement.scrollWidth>innerWidth+1,rows:document.querySelectorAll('.furniture-card-compact').length,clip:[...document.querySelectorAll('.furniture-compact-main b, .shop-galaxy-line small')].filter(e=>e.scrollWidth>e.clientWidth+1).length}));
 const r0=await m();await p.screenshot({path:`${O}/${tag}-top.jpg`,type:'jpeg',quality:60});
 // scroll: sticky tabs
 await p.evaluate(()=>scrollTo(0,1600));await p.waitForTimeout(400);
 const stickyTop=await p.evaluate(()=>Math.round(document.querySelector('.shop-tabs').getBoundingClientRect().top));
 await p.screenshot({path:`${O}/${tag}-scrolled.jpg`,type:'jpeg',quality:60});
 await p.evaluate(()=>scrollTo(0,0));
 // open galaxy fold, keep after rerender
 await p.locator('.shop-galaxy-line').click();await p.waitForTimeout(500);
 const open1=await p.evaluate(()=>document.querySelector('.shop-galaxy-disclosure').open);
 await p.screenshot({path:`${O}/${tag}-open.jpg`,type:'jpeg',quality:60});
 await p.locator('nav [data-page="room"]').click();await p.waitForTimeout(500);await p.locator('nav [data-page="shop"]').click();await p.waitForTimeout(700);
 const open2=await p.evaluate(()=>document.querySelector('.shop-galaxy-disclosure').open);
 // row click → quest guide; story icon
 await p.locator('.furniture-compact-main').first().click();await p.waitForTimeout(800);
 const quest=await p.evaluate(()=>{const m=document.querySelector('#modal:not(.hidden)');return m?m.querySelector('h2')?.textContent.trim():null});
 const x=p.locator('button[aria-label*="닫기"]:visible, button[aria-label*="Close"]:visible').first();if(await x.count())await x.click();await p.waitForTimeout(600);
 await p.locator('.furniture-compact-story').first().click();await p.waitForTimeout(800);
 const story=await p.evaluate(()=>{const m=document.querySelector('#modal:not(.hidden)');return m?m.querySelector('h2')?.textContent.trim():null});
 const sizes=await p.evaluate(()=>[...document.querySelectorAll('.furniture-compact-story,.furniture-compact-main,.shop-galaxy-line')].slice(0,3).map(e=>{const r=e.getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height)}));
 out.push(JSON.stringify({tag,...r0,stickyTop,open1,open2,quest,story,sizes,errs}));
 await ctx.close();}
console.log(out.join('\n'));await b.close();
