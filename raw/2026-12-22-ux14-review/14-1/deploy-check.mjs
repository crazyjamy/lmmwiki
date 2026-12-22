import {chromium} from 'playwright-core';import {readFileSync,existsSync} from 'node:fs';import {resolve,sep} from 'node:path';
const S=process.argv[2];const root=resolve(S,'pv/web');const O=S+'/d1';
const b=await chromium.launch({channel:'chrome'});const zones=readFileSync(S+'/st/zones.json','utf8');const out=[];
async function open(w,lang,{touch=w<1000}={}){
 const ctx=await b.newContext({viewport:{width:w,height:w<1000?844:800},isMobile:touch,hasTouch:touch,deviceScaleFactor:2,reducedMotion:'reduce'});
 await ctx.addInitScript(([s,lang])=>{if(!sessionStorage.getItem('__inj')){localStorage.setItem('tiny-dust-club-v1',s);localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:true,visualEffects:true,language:lang,introSeen:true}));sessionStorage.setItem('__inj','1');}},[zones,lang]);
 const p=await ctx.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/');await p.waitForTimeout(1500);
 const g=p.locator('#beginPlaying:visible');if(await g.count()){await g.click();await p.waitForTimeout(1000);}
 return {p,ctx,errs};}
for(const [w,lang] of [[320,'ko'],[375,'ko'],[390,'ko'],[430,'ko'],[1280,'ko'],[390,'en'],[1280,'en']]){
 const {p,ctx,errs}=await open(w,lang);
 // QA-023: close journal with mouse click
 const c=p.locator('button[aria-label*="닫기"]:visible, button[aria-label*="Close"]:visible').first();const had=await c.count();
 if(had){await c.click();await p.waitForTimeout(1500);}
 const tip=await p.evaluate(()=>{const t=document.querySelector('#uiTooltip');return t.hidden?null:t.textContent});
 const hdr=await p.evaluate(()=>({gold:document.querySelector('#gold').textContent,sp:document.querySelector('#sparkles').textContent,ovf:document.documentElement.scrollWidth>innerWidth+1,goldClip:(e=>e.scrollWidth>e.clientWidth+1)(document.querySelector('.gold-wallet'))}));
 await p.screenshot({path:`${O}/${lang}-${w}-home.jpg`,type:'jpeg',quality:60});
 // hover still works after moving
 const s=p.locator('#settings');const bb=await s.boundingBox();await p.mouse.move(bb.x-30,bb.y+bb.height+40);await p.mouse.move(bb.x+bb.width/2,bb.y+bb.height/2,{steps:5});await p.waitForTimeout(1200);
 const tip2=await p.evaluate(()=>{const t=document.querySelector('#uiTooltip');return t.hidden?null:t.textContent});
 await p.mouse.move(5,400);await p.waitForTimeout(800);
 // star detail summary
 await p.locator('.room-dust').first().click();await p.waitForTimeout(700);
 const d=p.locator('#dustPopup [data-detail]:visible, #dustPopup button[aria-label*="상세"]:visible, #dustPopup button[aria-label*="detail" i]:visible').first();
 let summary=null;if(await d.count()){await d.click();await p.waitForTimeout(900);summary=await p.evaluate(()=>[...document.querySelectorAll('#modal :is(p,span,small,strong,b)')].map(e=>e.textContent.trim()).find(t=>/^(성장|Growth)/.test(t))||null);await p.screenshot({path:`${O}/${lang}-${w}-detail.jpg`,type:'jpeg',quality:60});const x=p.locator('button[aria-label*="닫기"]:visible, button[aria-label*="Close"]:visible').first();if(await x.count())await x.click();await p.waitForTimeout(600);}
 await p.locator('nav [data-page="shop"]').click();await p.waitForTimeout(800);await p.evaluate(()=>scrollTo(0,0));
 const shop=await p.evaluate(()=>({bal:!!document.querySelector('.shop-balance'),h:document.documentElement.scrollHeight,tabsTop:Math.round(document.querySelector('.shop-tabs').getBoundingClientRect().top)}));
 await p.screenshot({path:`${O}/${lang}-${w}-shop.jpg`,type:'jpeg',quality:60});
 out.push(JSON.stringify({w,lang,journalClosed:!!had,tipAfterClose:tip,tipOnHover:tip2,...hdr,summary,...shop,errs}));
 await ctx.close();}
console.log(out.join('\n'));await b.close();
