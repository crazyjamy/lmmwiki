import {chromium} from 'playwright-core';import {readFileSync,existsSync} from 'node:fs';import {resolve,sep} from 'node:path';
const S=process.argv[2];const BASE=process.argv[3]||'local';const root=resolve(S,'pv/web');const O=S+'/'+(process.argv[4]||'b5');
const b=await chromium.launch({channel:'chrome'});
for(const [w,lang] of (process.argv[5]?JSON.parse(process.argv[5]):[[390,'ko'],[320,'ko'],[390,'en'],[1280,'ko']])){
 const m=w<1000;const ctx=await b.newContext({viewport:{width:w,height:m?844:800},isMobile:m,hasTouch:m,deviceScaleFactor:2,reducedMotion:'reduce'});
 if(BASE==='local')await ctx.route('**/*',r=>{const u=new URL(r.request().url());const f=resolve(root,'.'+u.pathname);if(u.host!=='design.test'||!f.startsWith(root+sep)||!existsSync(f))return r.abort();return r.fulfill({path:f,...(f.endsWith('.mjs')?{contentType:'text/javascript'}:{})});});
 await ctx.addInitScript(([s,lang])=>{if(!sessionStorage.getItem('__inj')){localStorage.setItem('tiny-dust-club-v1',s);localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:true,visualEffects:true,language:lang,introSeen:true}));sessionStorage.setItem('__inj','1');}},[readFileSync(S+'/st/'+(process.env.ST||'album')+'.json','utf8'),lang]);
 const p=await ctx.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(BASE==='local'?'http://design.test/index.html':BASE);await p.waitForTimeout(1500);
 const g=p.locator('#beginPlaying:visible');if(await g.count()){await g.click();await p.waitForTimeout(800);}
 for(let i=0;i<3;i++){const c=p.locator('#modal:not(.hidden) button[aria-label*="닫기"]:visible, #modal:not(.hidden) button[aria-label*="Close"]:visible').first();if(await c.count()){await c.click();await p.waitForTimeout(500);}else break;}
 const tag=`${lang}-${w}`;
 const nav=await p.evaluate(()=>[...document.querySelectorAll('nav.navigation button')].map(b=>{const l=b.querySelector('.nav-label');const r=b.getBoundingClientRect();return {label:l&&getComputedStyle(l).display!=='none'?l.textContent:null,w:Math.round(r.width),h:Math.round(r.height),dot:b.classList.contains('has-reward'),aria:b.getAttribute('aria-label')}}));
 await p.screenshot({path:`${O}/${tag}-home.jpg`,type:'jpeg',quality:60});
 await p.locator('.room-dust').first().click({force:true});await p.waitForTimeout(800);
 const pop=await p.evaluate(()=>[...document.querySelectorAll('#dustPopup .compact-actions button')].map(b=>({t:b.innerText.trim(),a:b.getAttribute('aria-label'),w:Math.round(b.getBoundingClientRect().width),h:Math.round(b.getBoundingClientRect().height)})));
 const pr=await p.evaluate(()=>{const e=document.querySelector('#dustPopup .care-dock');if(!e)return null;const r=e.getBoundingClientRect();return {x:Math.round(r.x),w:Math.round(r.width),h:Math.round(r.height),ovf:e.scrollWidth>e.clientWidth+1}});
 await p.screenshot({path:`${O}/${tag}-popup.jpg`,type:'jpeg',quality:60});
 await p.locator('#dustPopup [data-detail]').first().click();await p.waitForTimeout(900);
 const fav=await p.evaluate(()=>{const g=document.querySelector('.star-favorite-group');return g?{text:g.innerText.replace(/\n+/g,' / '),buttons:g.querySelectorAll('button').length}:null});
 await p.evaluate(()=>document.querySelector('.star-favorite-group')?.scrollIntoView({block:'center'}));await p.waitForTimeout(300);
 await p.screenshot({path:`${O}/${tag}-detail.jpg`,type:'jpeg',quality:60});
 console.log(JSON.stringify({tag,nav,pop,pr,fav,errs}));await ctx.close();}
await b.close();
