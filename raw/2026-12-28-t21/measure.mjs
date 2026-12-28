import {chromium} from 'playwright-core';
const url='https://crazyjamy.github.io/dustgame/';const b=await chromium.launch({channel:'chrome'});
async function run(w){const p=await b.newPage({viewport:{width:w,height:w===320?568:844},isMobile:w<1000,hasTouch:true,locale:'ko'});p.setDefaultTimeout(15000);
 const out=[];const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(url,{waitUntil:'domcontentloaded'});await p.tap('#beginPlaying');await p.waitForTimeout(600);
 const open=async()=>{await p.tap('nav [data-page="collection"]');await p.waitForTimeout(600);};
 await open();
 const n=await p.locator('#collectionPanel [data-detail]').count();out.push('cards '+n);
 const pos=id=>p.evaluate(id=>{const e=[...document.querySelectorAll('#collectionPanel [data-detail]')].filter(x=>x.dataset.detail===id).at(-1);return e?Math.round(e.getBoundingClientRect().top):null},id);
 const ids=await p.evaluate(()=>[...document.querySelectorAll('#collectionPanel [data-detail]')].map(x=>x.dataset.detail));
 async function trial(name,id,target){
  await p.evaluate(id=>{[...document.querySelectorAll('#collectionPanel [data-detail]')].filter(x=>x.dataset.detail===id).at(-1).scrollIntoView({block:'center'})},id);await p.waitForTimeout(500);
  const a=await pos(id);const y=await p.evaluate(()=>scrollY);
  await p.evaluate(id=>[...document.querySelectorAll('#collectionPanel [data-detail]')].filter(x=>x.dataset.detail===id).at(-1).click(),id);await p.waitForSelector('#modal:not(.hidden)');await p.waitForTimeout(500);
  if(target){await p.locator('#modal [data-collect-target]').first().click();await p.waitForTimeout(900);await p.screenshot({path:w+'-after.png'});}
  if(await p.locator('#modal:not(.hidden) .close').count()){await p.locator('#modal .close').click();await p.waitForTimeout(600);}
  const c=await pos(id);out.push('target='+await p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).collectionBook.target)+' modal='+await p.locator('#modal:not(.hidden)').count());out.push(`${name} ${id}: ${a} → ${c} (scrollY ${y} → ${await p.evaluate(()=>scrollY)})`);
 }
 const u=[...new Set(ids)];const third=u[20]||u.at(-1),last=u[36]||u.at(-1);
 await trial('close',third,false);await trial('target-first',third,true);await trial('target-change',last,true);await trial('close2',last,false);
 console.log(w,out.join('\n  '),errs);await p.close();}
await Promise.all([320,390,1280].map(w=>run(w).catch(e=>console.log(w,'ERR',e.message.slice(0,300)))));await b.close();
