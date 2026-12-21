import {chromium} from 'playwright-core';import {readFileSync} from 'node:fs';
const [out]=process.argv.slice(2);const st=readFileSync(new URL('../state-guest.json',import.meta.url),'utf8');
const targets={cand:'https://crazyjamy.github.io/dustgame/index.html',prev:'https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/index.html'};
const b=await chromium.launch({channel:'chrome'});const res={};
for(const [name,url] of Object.entries(targets))for(const lang of ['ko','en'])for(const [w,h] of [[320,568],[390,844],[1280,800]]){
 const m=w<1000;const p=await b.newPage({viewport:{width:w,height:h},isMobile:m,hasTouch:m,deviceScaleFactor:2,locale:lang,reducedMotion:'reduce'});
 await p.addInitScript(([s,l])=>{if(!sessionStorage.getItem('__i')){localStorage.setItem('tiny-dust-club-v1',s);localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:true,visualEffects:true,language:l,introSeen:true}));sessionStorage.setItem('__i','1');}},[st,lang]);
 await p.goto(url);await p.waitForLoadState('networkidle');await p.waitForTimeout(2500);
 for(let i=0;i<4&&await p.locator('#modal:not(.hidden)').count();i++){await p.keyboard.press('Escape');await p.waitForTimeout(300);}
 for(let i=0;i<5&&!(await p.locator('#collection-tab-dust').count());i++){await p.keyboard.press('Escape');await p.waitForTimeout(400);await p.evaluate(()=>{document.querySelector('#modal:not(.hidden) .close')?.click();document.querySelector('#beginPlaying')?.click();document.querySelector('[data-page="collection"]').click();});await p.waitForTimeout(700);}
 for(const tab of ['dust','themes','sky','postcards']){console.error(name,lang,w,tab,await p.locator('#collection-tab-'+tab).count(),await p.evaluate(()=>location.href));
  await p.evaluate(t=>document.getElementById('collection-tab-'+t).click(),tab);await p.waitForTimeout(500);
  const r=await p.evaluate(()=>{const panel=document.getElementById('collectionPanel');const hs=[...panel.querySelectorAll('h2')].slice(0,6).map(h=>{const c=getComputedStyle(h);const sm=h.querySelector('small');const sc=sm&&getComputedStyle(sm);return [h.textContent.trim().slice(0,30),h.hasAttribute('data-section-title'),c.fontSize,c.fontWeight,c.marginBottom,sm?sc.fontSize+'/'+sc.color:''].join('|');});
   const intro=[...panel.querySelectorAll('.collection-intro')].map(e=>e.textContent.trim().slice(0,60));
   return {hs,intro,overflowX:document.documentElement.scrollWidth>innerWidth,panelH:Math.round(panel.scrollHeight)};});
  res[`${name}|${lang}|${w}|${tab}`]=r;
  await p.screenshot({path:`${out}/${name}-${lang}-${w}-${tab}.png`});
 }
 await p.close();}
await b.close();
let same=0,diff=0;for(const k of Object.keys(res).filter(k=>k.startsWith('cand'))){const o=res[k.replace('cand','prev')];if(JSON.stringify(res[k])===JSON.stringify(o))same++;else{diff++;console.log('DIFF',k,JSON.stringify(res[k]),'\n     prev',JSON.stringify(o));}}
console.log('same',same,'diff',diff);console.log(JSON.stringify(res['cand|en|320|themes']));
