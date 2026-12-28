import {createRequire} from 'node:module';import assert from 'node:assert/strict';import {pathToFileURL} from 'node:url';
const root=process.argv[3],url=process.argv[2],cap=process.argv[4];
const {chromium}=createRequire(root+'/package.json')('playwright-core');
const get=f=>import(pathToFileURL(root+'/web/'+f));
const {SCOOT_LINES}=await get('scoot-lines.mjs'),{STAR_NAMES}=await get('name-ideas.mjs');
const letters=(await get('final-postcard-text.mjs')).default,{LUMI_LINES}=await get('lumi-lines.mjs');
const KEY='tiny-dust-club-v1',PREF='tiny-dust-settings-v1';
const b=await chromium.launch({channel:'chrome'});let bad=0,ok=0;
async function open(width,mut,arg){
 const p=await b.newPage({viewport:{width,height:width===320?568:844},isMobile:true,hasTouch:true,locale:'en'});p.setDefaultTimeout(15000);
 p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 await p.goto(url,{waitUntil:'domcontentloaded'});await p.tap('#beginPlaying');await p.waitForTimeout(500);
 await p.evaluate(({KEY,PREF,mut,arg})=>{const s=JSON.parse(localStorage.getItem(KEY));new Function('s','arg',mut)(s,arg);localStorage.setItem(KEY,JSON.stringify(s));const v=JSON.parse(localStorage.getItem(PREF));v.language='en';localStorage.setItem(PREF,JSON.stringify(v));},{KEY,PREF,mut,arg});
 await p.addInitScript(()=>{window.__said=[];new MutationObserver(l=>{for(const m of l)for(const n of m.addedNodes)if(n.classList?.contains('scoot-words'))requestAnimationFrame(()=>{const r=n.getBoundingClientRect();window.__said.push({t:n.textContent,l:r.left,r:r.right,w:innerWidth,cut:n.scrollWidth>n.clientWidth+1})})}).observe(document,{childList:true,subtree:true})});
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForSelector('.room-dust');return p;}
const shot=(p,n)=>p.screenshot({path:cap+'/'+n+'.png'});
const wide=p=>p.evaluate(()=>{const o=[];const m=document.querySelector('#modal');for(const e of m.querySelectorAll('p,h2,h3,h4,button,small,span,div')){const r=e.getBoundingClientRect();if(r.width&&r.height&&e.innerText?.trim()&&(r.right>innerWidth+1||r.left<-1))o.push(e.className+':'+e.innerText.slice(0,40))}return document.documentElement.scrollWidth>innerWidth?['page',...o]:[]});
const jobs=[];const job=(n,f)=>jobs.push([n,f]);
for(const w of [320,390]){
 for(const id of ['violet','night','cocoa','echo','coral','comet','ribbon','lily','opal'])job(`scoot ${id} ${w}`,async()=>{
  const p=await open(w,`s.dusts=[1,2].map(uid=>({...s.dusts[0],uid,id:arg,nickname:'',stored:false,readStories:[],xp:4}));s.nextUid=3;s.roomPositions.dust={1:{x:45,y:50},2:{x:49,y:50}};`,id);
  await p.waitForFunction(()=>window.__said.length,null,{timeout:20000});const [x]=await p.evaluate(()=>window.__said);
  if(id==='echo')await shot(p,`scoot-${id}-${w}`);
  assert.equal(x.t,SCOOT_LINES[id][1]);assert.ok(x.l>=0&&x.r<=x.w&&!x.cut,JSON.stringify(x));return p;});
 job(`names ${w}`,async()=>{let p;for(const [id,want] of [['soot','Shade'],['milk','Latte'],['mint','Dottie']]){
  p=await open(w,`s.dusts[0].id=arg;s.dusts[0].xp=8;`,id);await p.waitForTimeout(500);await p.locator('.room-dust[data-dust="1"]').tap({force:true});await p.locator('#dustPopup [data-detail]').first().tap();await p.locator('#modal [data-rename="1"]').tap();
  const d=p.locator('#suggestNickname');await d.waitFor();await p.waitForTimeout(350);const seen=[];for(let i=0;i<3;i++){await d.tap();seen.push(await p.locator('#nicknameInput').inputValue());}
  assert.ok(seen.includes(want),seen.join());assert.deepEqual([...seen].sort(),STAR_NAMES[id][1].split(' ').sort());assert.deepEqual(await wide(p),[]);assert.deepEqual(p.errs,[]);if(id!=='mint')await p.close();}return p;});
 job(`postcards ${w}`,async()=>{const p=await open(w,`s.dusts[0].xp=8;`);await p.waitForTimeout(500);await p.locator('.room-dust[data-dust="1"]').tap({force:true});await p.locator('#dustPopup [data-detail]').first().tap();await p.locator('#modal [data-rename="1"]').waitFor();
  for(const id of ['opal','echo','ripple','star','pearl','tangerine','cocoa','seafoam','mist']){
   await p.evaluate(async id=>{const t=[...document.querySelectorAll('script[type=module]')].map(s=>s.src);const m=await import(new URL('final-postcards.mjs?v=chk',document.baseURI).href),D=await import(new URL('dust-data.mjs?v=chk',document.baseURI).href);
    let h=document.querySelector('#chk');if(!h){const x=document.querySelector('#modal [data-rename="1"]').closest('section,article,div');h=document.createElement('section');h.id='chk';h.className='final-letters';x.parentElement.replaceChildren(h);}
    m.mountFinalPostcard(h,{star:D.DUSTS.find(d=>d.id===id),art:()=>'',esc:s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),language:'en',choice:false});},id);
   const e=letters[id].en,txt=await p.locator('#chk').evaluate(x=>x.textContent);for(const s of [e.title,e.front,e.back])assert.ok(txt.includes(s),id+': '+s);
   for(const side of ['front','back']){if(side==='back'){await p.locator('#chk [data-flip]').tap();await p.waitForTimeout(700);}
    const cut=await p.evaluate(side=>[...document.querySelectorAll(`#chk [data-side="${side}"], #chk [data-side="${side}"] *`)].filter(x=>x.innerText?.trim()&&(x.scrollWidth>x.clientWidth+1&&x.clientWidth||x.scrollHeight>x.clientHeight+2&&getComputedStyle(x).overflowY!=='visible')).map(x=>x.className||x.tagName),side);assert.deepEqual(cut,[],id+side);
    if(id==='pearl'||id==='opal')await shot(p,`card-${id}-${side}-${w}`);}
   assert.deepEqual(await wide(p),[],id);}
  return p;});
 job(`storage ${w}`,async()=>{const p=await open(w,`s.dusts.push({uid:2,id:'soot',stored:true,nickname:'',readStories:[],xp:4});s.nextUid=3;`);
  await p.evaluate(()=>{const e=[...document.querySelectorAll('[data-page="storage"],[data-go="storage"],[data-view="storage"],[href="#storage"]')];console.log(e.length);});
  await p.evaluate(()=>{location.hash='storage'});await p.waitForTimeout(500);
  const note=p.locator('.storage-note');if(!await note.count()){const nav=p.getByRole('button',{name:/collection|stars|storage/i});for(let i=0;i<await nav.count()&&!await note.count();i++){await nav.nth(i).click({timeout:1500}).catch(()=>{});await p.waitForTimeout(400);const t=p.getByRole('button',{name:/^storage/i}).or(p.getByRole('tab',{name:/storage/i}));if(await t.count())await t.first().click({timeout:1500}).catch(()=>{});await p.waitForTimeout(400);}}
  assert.ok((await note.innerText()).includes('Return a star to your galaxy to keep it growing.'));const r=await note.boundingBox();assert.ok(r.x>=0&&r.x+r.width<=w);await shot(p,`storage-${w}`);return p;});
}
const q=[...jobs];await Promise.all(Array.from({length:5},async()=>{for(let j;j=q.shift();){let p;try{p=await j[1]();assert.deepEqual(p.errs,[]);ok++;console.log('ok',j[0]);}catch(e){bad++;console.log('FAIL',j[0],e.message.slice(0,300));}await p?.close();}}));
await b.close();console.log({ok,bad});process.exit(bad?1:0);
