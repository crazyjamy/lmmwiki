const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const game=process.env.GAME,root=path.resolve('web'),raw=path.resolve(process.env.RAW||'.')
const {chromium}=require(game+'/node_modules/playwright-core')
const bundle=require(game+'/node_modules/esbuild').buildSync({stdin:{contents:fs.readFileSync(path.join(raw,'model.js'),'utf8'),resolveDir:root},bundle:true,write:false,format:'iife',globalName:'M',minify:true}).outputFiles[0].text
const file=path.join(raw,'home-4-10.html')
assert(fs.readFileSync(file,'utf8').includes(bundle))
fs.writeFileSync('fixture.cjs',bundle+';module.exports=M')
const M=require('./fixture.cjs')
const rows=[]
async function measure(browser,w,h,n,moa,manual){
 const p=await browser.newPage({viewport:{width:w,height:h},isMobile:true,hasTouch:true,locale:'ko-KR',serviceWorkers:'block'})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 try{
 await p.route('**/*',r=>{
 const u=new URL(r.request().url()),f=path.resolve(root,'.'+u.pathname)
 if(u.host!=='room.test'||!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.abort()
 return r.fulfill({path:f,...(f.endsWith('.mjs')?{contentType:'text/javascript'}:{})})})
 const a=M.fresh(n,moa,false)
 if(!manual)a.s.roomPositions.dust={}
 await p.addInitScript(s=>localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s)),a.s)
 await p.goto('http://room.test/index.html');await p.waitForSelector('.room-dust');await p.waitForTimeout(6100)
 assert.equal(await p.locator('.room-dust').count(),n)
 const out=await p.evaluate(()=>{
 const stars=[...document.querySelectorAll('.room-dust')].map(e=>{const b=e.querySelector('.dust-art').getBoundingClientRect();return {uid:+e.dataset.dust,x:b.x+b.width/2,y:b.y+b.height/2}})
 const controls='.gold-bubble,.daily-sparkle,#fairyCollect'
 const modes=['A','B','E','F'].map(mode=>({mode,direct:0,choice:0,wrong:0,reward:0,blocked:0,blank:0,max:0,over4:0,centerReach:0,centerDirect:0}))
 for(const star of stars)for(const dx of [-24,-18,-12,-6,0,6,12,18,24])for(const dy of [-24,-18,-12,-6,0,6,12,18,24]){
 const x=star.x+dx,y=star.y+dy
 const stack=document.elementsFromPoint(x,y)
 const nearby=stars.filter(d=>Math.abs(d.x-x)<=22&&Math.abs(d.y-y)<=22).map(d=>d.uid)
 for(const m of modes){
 const el=stack[0]
 if(el?.closest(controls)){m.reward++;continue}
 const hit=+(el?.closest('.room-dust')?.dataset.dust||0)
 if(!hit&&(!el?.closest('.dust-room')||el.closest('a,button,input,[role="button"],[data-room-item],#dustPopup'))){m.blocked++;continue}
 const ids=new Set(hit?[hit]:[])
 if(m.mode!=='A'&&hit){
 const center=stars.find(d=>d.uid===hit)
 const radius=m.mode==='E'?8:m.mode==='F'?12:0
 const keep=radius>0&&Math.hypot(x-center.x,y-center.y)<=radius
 if(!keep)for(const uid of nearby)ids.add(uid)
 }
 m.max=Math.max(m.max,ids.size)
 if(!ids.size)m.blank++
 else if(!ids.has(star.uid))m.wrong++
 else{
 if(!dx&&!dy){m.centerReach++;if(ids.size===1)m.centerDirect++}
 if(ids.size===1)m.direct++;else m.choice++
 if(ids.size>4)m.over4++
 }
 }
 }
 return modes
 })
 assert.deepEqual(errors,[])
 for(const m of out){
 assert.equal(m.direct+m.choice+m.wrong+m.reward+m.blocked+m.blank,n*81)
 rows.push({width:w,height:h,n,moa:+moa,manual:+manual,...m})
 }
 console.log(w,n,+moa,+manual,'PASS')
 }finally{await p.close()}
}
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{await Promise.all([[320,568],[390,844],[820,1024]].map(async([w,h])=>{
 for(const n of [3,20,50])for(const moa of [false,true])for(const fixed of [false,true])await measure(b,w,h,n,moa,fixed)
 }))
 rows.sort((a,b)=>a.width-b.width||a.n-b.n||a.moa-b.moa||a.manual-b.manual||a.mode.localeCompare(b.mode))
 fs.writeFileSync('wide.csv',[Object.keys(rows[0]),...rows.map(Object.values)].map(r=>r.join(',')).join('\n')+'\n')
 }finally{await b.close()}
})()
