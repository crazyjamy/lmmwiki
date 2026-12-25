const {GAME,PUB}=process.env,fs=require('fs'),path=require('path'),assert=require('assert/strict')
const {chromium}=require(GAME+'/node_modules/playwright-core')
const src=fs.readFileSync('../2026-12-24-stellar-4-10/model.js','utf8')
const code=require(GAME+'/node_modules/esbuild').buildSync({stdin:{contents:src,resolveDir:PUB},bundle:true,write:false,format:'cjs'}).outputFiles[0].text
const M={};new Function('module',code)(M)
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const rows=[]
 for(const [w,h] of [[320,568]])for(const n of [50]){
 const p=await b.newPage({viewport:{width:w,height:h},isMobile:true,hasTouch:true,locale:'ko-KR',serviceWorkers:'block'})
 p.setDefaultTimeout(6000)
 await p.route('**/*',r=>{
 const u=new URL(r.request().url()),f=path.resolve(PUB,'.'+u.pathname)
 if(u.host!=='room.test'||!f.startsWith(PUB+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.abort()
 return r.fulfill({path:f,...(f.endsWith('.mjs')?{contentType:'text/javascript'}:{})})})
 await p.addInitScript(s=>localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s)),M.exports.fresh(n,true,false).s)
 await p.goto('http://room.test/index.html')
 await p.locator('.room-dust').first().waitFor()
 await p.waitForTimeout(6000)
 assert.equal(await p.locator('.room-dust').count(),n)
 const row=await p.evaluate(()=>{
 const stars=[...document.querySelectorAll('.room-dust')].map(el=>{
 const r=el.querySelector('.dust-art').getBoundingClientRect()
 return {id:+el.dataset.dust,x:r.x+r.width/2,y:r.y+r.height/2}
 })
 const types={};let center=0,wrong=0,empty=0,choices=0,left=0,masked=0,reward=0
 for(const d of stars)for(const dx of [-12,-6,0,6,12])for(const dy of [-12,-6,0,6,12]){
 const x=d.x+dx,y=d.y+dy,top=document.elementFromPoint(x,y),hit=+(top?.closest('.room-dust')?.dataset.dust||0)
 if(!dx&&!dy&&hit===d.id)center++
 if(top?.closest('button,[data-gold],[data-sparkle]')&&!top.closest('.room-dust'))masked++
 if(!hit&&top?.closest("[data-gold-slot],.daily-sparkle"))reward++
 if(!hit){const key=top?.closest('button')?.className||'other';types[key]=(types[key]||0)+1;empty++;continue}
 if(hit!==d.id)wrong++
 const ids=new Set([hit,...stars.filter(o=>Math.abs(o.x-x)<=22&&Math.abs(o.y-y)<=22).map(o=>o.id)])
 if(ids.size>1)choices++
 if(!ids.has(d.id))left++
 }
 return {types,center,wrong,empty,choices,left,masked,reward,target:stars.find(d=>d.id===3)}
 })
 const {target,...data}=row
 await p.touchscreen.tap(target.x,target.y);await p.waitForTimeout(180)
 const picked=await p.locator('.room-dust.selected').first().getAttribute('data-dust')
 rows.push({w,n,...data,picked});console.log(rows.at(-1));await p.close()
 }
 fs.writeFileSync('mask.json',JSON.stringify(rows,null,2))
 }finally{await b.close()}
})()
