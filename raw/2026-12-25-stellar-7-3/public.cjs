const {GAME,PUB}=process.env,fs=require('fs'),path=require('path'),assert=require('assert/strict')
const {chromium}=require(GAME+'/node_modules/playwright-core')
const src=fs.readFileSync('../2026-12-24-stellar-4-10/model.js','utf8')
const code=require(GAME+'/node_modules/esbuild').buildSync({stdin:{contents:src,resolveDir:PUB},bundle:true,write:false,format:'cjs'}).outputFiles[0].text
const M={};new Function('module',code)(M)
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const rows=[]
 for(const [w,h] of [[390,844]])for(const n of [20]){
 const p=await b.newPage({viewport:{width:w,height:h},isMobile:true,hasTouch:true,locale:'ko-KR',serviceWorkers:'block'})
 p.setDefaultTimeout(6000)
 await p.route('**/*',r=>{
 const u=new URL(r.request().url()),f=path.resolve(PUB,'.'+u.pathname)
 if(u.host!=='room.test'||!f.startsWith(PUB+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.abort()
 return r.fulfill({path:f,...(f.endsWith('.mjs')?{contentType:'text/javascript'}:{})})})
 const s=M.exports.fresh(n,true,false).s
 for(const d of s.dusts)if(d.uid%2&&d.uid!==1)d.zone=1
 await p.addInitScript(s=>{if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s))},s)
 await p.goto('http://room.test/index.html')
 const selected=async()=>+(await p.locator('.room-dust.selected').first().getAttribute('data-dust'))
 assert.equal(await selected(),2)
 for(const z of [1,0]){
 await p.tap('[data-zones]');await p.tap('[data-visit-zone="'+z+'"]')
 await p.waitForSelector('[data-visit-zone]',{state:'hidden'})
 console.log('visit',z,'selected uid',await selected())
 }
 assert.equal(await selected(),1)
 await p.tap('[data-zones]');await p.tap('[data-transfer-zone]')
 await p.selectOption('#zoneDestination','2')
 for(const uid of [1,2])await p.locator('label.zone-choice').filter({has:p.locator('input[value="star-'+uid+'"]')}).tap()
 await p.tap('[data-move-items]');await p.waitForSelector('[data-move-items]',{state:'hidden'})
 assert.equal(await p.locator('.room-dust').count(),2)
 await p.reload();await p.waitForSelector('.room-dust')
 const uids=await p.locator('.room-dust').evaluateAll(els=>els.map(e=>+e.dataset.dust).sort())
 assert.deepEqual(uids,[1,2]);console.log('pair after reload',uids)
 }
 }finally{await b.close()}
})()
