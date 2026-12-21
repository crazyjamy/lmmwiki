import {chromium} from 'playwright-core';
const out=process.argv[2];const b=await chromium.launch({channel:'chrome'});
for(const lang of ['ko','en']){
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,locale:lang,reducedMotion:'reduce'});
 await p.addInitScript(l=>{if(!sessionStorage.getItem('__p')){sessionStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:true,visualEffects:true,language:l,introSeen:true}));sessionStorage.setItem('__p','1');}},lang);
 await p.goto('http://localhost:8761/dustgame/index.html?dev=1');await p.waitForTimeout(2000);
 const r={lang,version:await p.evaluate(()=>fetch('VERSION.json').then(r=>r.json()).then(j=>j.build))};
 r.libBtn=(await p.locator('[data-dev-library]').first().innerText()).trim();
 await p.evaluate(()=>document.querySelector('[data-dev-library]').click());await p.waitForTimeout(700);
 r.title=(await p.locator('#modal:not(.hidden) h2').first().innerText()).trim();
 r.field=(await p.locator('label:has(#practiceMonth)').first().innerText()).split('\n')[0].trim();
 r.read=(await p.locator('#practiceReadMonth').innerText()).trim();
 r.monthly=await p.evaluate(()=>/월간|monthly/i.test(document.querySelector('#modal').innerText));
 await p.screenshot({path:`${out}/qa004-devlib-${lang}-390.png`});
 console.log(JSON.stringify(r));await p.close();}
await b.close();
