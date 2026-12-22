import {chromium} from 'playwright-core';import {readFileSync} from 'node:fs';
const S=process.argv[2];const U=process.argv[3];const O=S+'/d6';const b=await chromium.launch({channel:'chrome'});
const ENVS=[];for(const w of [320,375,390,430,1280])for(const l of ['ko','en'])ENVS.push([w,l]);
const close=async p=>{for(let i=0;i<4;i++){const c=p.locator('#modal:not(.hidden) button[aria-label*="닫기"]:visible, #modal:not(.hidden) button[aria-label*="Close"]:visible').first();if(await c.count()){await c.click();await p.waitForTimeout(400);}else break;}};
const st=n=>readFileSync(S+'/st/'+n+'.json','utf8');
for(const [w,lang] of ENVS){
 const m=w<1000;const ctx=await b.newContext({viewport:{width:w,height:m?844:800},isMobile:m,hasTouch:m,deviceScaleFactor:2,reducedMotion:'reduce'});
 await ctx.addInitScript(([s,lang])=>{if(!sessionStorage.getItem('__inj')){localStorage.setItem('tiny-dust-club-v1',s);localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:true,visualEffects:true,language:lang,introSeen:true}));sessionStorage.setItem('__inj','1');}},[st('zones'),lang]);
 const p=await ctx.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(U);await p.waitForTimeout(1500);const g=p.locator('#beginPlaying:visible');if(await g.count()){await g.click();await p.waitForTimeout(800);}
 const r={env:`${lang}-${w}`};
 r.returnModal=await p.evaluate(()=>!!document.querySelector('.life-dialog'));await close(p);
 const ovf=()=>p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
 r.navLabels=await p.evaluate(()=>[...document.querySelectorAll('nav.navigation .nav-label')].every(l=>getComputedStyle(l).display!=='none'&&l.getBoundingClientRect().width>0));
 r.header=await p.evaluate(()=>document.querySelector('#gold').textContent);
 r.roomOvf=await ovf();await p.screenshot({path:`${O}/${r.env}-room.jpg`,type:'jpeg',quality:55});
 await p.locator('.room-dust').first().click({force:true});await p.waitForTimeout(700);
 r.popCaps=await p.evaluate(()=>[...document.querySelectorAll('#dustPopup .dock-caption')].map(e=>e.textContent).join('/'));
 await p.locator('#dustPopup [data-detail]').first().click();await p.waitForTimeout(800);
 r.favInline=await p.evaluate(()=>!!document.querySelector('.star-favorite-group .favorite-inline-action')||!document.querySelector('.star-favorite-group .card-footer-action'));await close(p);
 for(const pg of ['collection','shop','storage']){await p.locator(`nav [data-page="${pg}"]`).click();await p.waitForTimeout(900);await p.evaluate(()=>scrollTo(0,0));
  r[pg]=await p.evaluate(()=>document.documentElement.scrollHeight);r[pg+'Ovf']=await ovf();
  await p.screenshot({path:`${O}/${r.env}-${pg}.jpg`,type:'jpeg',quality:55});}
 r.tiles=await (async()=>{await p.locator('nav [data-page="collection"]').click();await p.waitForTimeout(600);return p.evaluate(()=>document.querySelectorAll('.dust-tile').length)})();
 // save persistence: snapshot, reload, compare
 const snap=()=>p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('tiny-dust-club-v1'));return JSON.stringify({gold:s.gold,sparkles:s.sparkles,dusts:s.dusts.length,room:s.roomLevel,furn:s.ownedFurniture?.length,found:s.collectionBook?.discovered.length})});
 if(w===390){
  await p.locator('nav [data-page="shop"]').click();await p.waitForTimeout(700);
  await p.locator('.shop-galaxy-disclosure > summary').click();await p.waitForTimeout(400);
  const buy=p.locator('.shop-galaxy-body button.primary:visible:not([disabled])').first();r.buyBtn=await buy.count();
  if(r.buyBtn){await buy.click();await p.waitForTimeout(1200);await close(p);}
 }
 const before=await snap();await p.reload();await p.waitForTimeout(1500);const g2=p.locator('#beginPlaying:visible');if(await g2.count()){await g2.click();await p.waitForTimeout(600);}
 const after=await snap();r.saveKept=before===after;r.snap=after;r.errs=errs;
 console.log(JSON.stringify(r));await ctx.close();}
// fresh new user (no save) at 390 ko/en
for(const lang of ['ko','en']){const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:'reduce'});
 await ctx.addInitScript(lang=>{if(!sessionStorage.getItem('__inj')){localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:true,visualEffects:true,language:lang,introSeen:false}));sessionStorage.setItem('__inj','1');}},lang);
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(U);await p.waitForTimeout(2000);
 await p.screenshot({path:`${O}/new-${lang}-390-entry.jpg`,type:'jpeg',quality:55});
 console.log(JSON.stringify({env:'new-'+lang+'-390',h:await p.evaluate(()=>document.documentElement.scrollHeight),ovf:await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),errs}));await ctx.close();}
await b.close();
