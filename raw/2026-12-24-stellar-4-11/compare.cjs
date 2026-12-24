const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const game=process.env.GAME,root=path.resolve('web'),raw=path.resolve(process.env.RAW||'.')
const {chromium}=require(game+'/node_modules/playwright-core')
const bundle=require(game+'/node_modules/esbuild').buildSync({stdin:{contents:fs.readFileSync(path.join(raw,'model.js'),'utf8'),resolveDir:root},bundle:true,write:false,format:'iife',globalName:'M',minify:true}).outputFiles[0].text
const file=path.join(raw,'home-4-10.html')
assert(fs.readFileSync(file,'utf8').includes(bundle))
fs.writeFileSync('fixture.cjs',bundle+';module.exports=M')
const M=require('./fixture.cjs')
const rows=[]
async function one(b,trial,w,h,a,order){
 const p=await b.newPage({viewport:{width:w,height:h},isMobile:true,hasTouch:true,locale:'ko-KR',serviceWorkers:'block'})
 try{
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4500)
 await p.route('**/*',r=>{
 const u=new URL(r.request().url())
 if(trial&&u.protocol==='file:')return r.continue()
 const f=path.resolve(root,'.'+u.pathname)
 if(u.host!=='room.test'||!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.abort()
 return r.fulfill({path:f,...(f.endsWith('.mjs')?{contentType:'text/javascript'}:{})})})
 await p.addInitScript(({key,data})=>localStorage.setItem(key,JSON.stringify(data)),{key:trial?'stellar-410-home-v1':'tiny-dust-club-v1',data:trial?a:a.s})
 await p.goto(trial?require('url').pathToFileURL(file).href:'http://room.test/index.html')
 const star=trial?'.actor':'.room-dust'
 await p.locator(star).first().waitFor()
 await p.waitForTimeout(800)
 const n=a.n,pending=+a.pending,moa=+a.moa
 assert.equal(await p.locator(star).count(),n-pending)
 if((w===320&&n===50||w===390&&n===20)&&moa&&!pending)await p.screenshot({path:w+'-'+(trial?'home':'public')+'.png'})
 const scan=()=>p.evaluate(({star,trial})=>{
 const list=[...document.querySelectorAll(star)].map(el=>{
 const r=el.querySelector(trial?'.star':'.dust-art').getBoundingClientRect()
 return {id:+(el.dataset.uid||el.dataset.dust),x:r.x+r.width/2,y:r.y+r.height/2}
 })
 let centers=0,direct=0,choice=0,wrong=0,empty=0,crowded=0,peak=0
 for(const d of list)for(const dx of [-12,-6,0,6,12])for(const dy of [-12,-6,0,6,12]){
 const x=d.x+dx,y=d.y+dy,el=document.elementFromPoint(x,y),hit=el?.closest(star)
 const id=+(hit?.dataset.uid||hit?.dataset.dust)||0
 if(!dx&&!dy&&d.id===id)centers++
 const f=document.querySelector('#field')?.getBoundingClientRect()
 const ids=trial&&el?.closest('#field')?places.filter(z=>z.d.uid===id||Math.abs(z.x+f.left-x)<=22&&Math.abs(z.y+f.top-y)<=22).map(z=>z.d.uid):id?[id]:[]
 peak=Math.max(peak,ids.length)
 if(!ids.length)empty++
 else if(!ids.includes(d.id))wrong++
 else if(ids.length===1)direct++
 else{choice++;if(ids.length>3)crowded++}
 }
 return {centers,direct,choice,wrong,empty,crowded,peak,target:list.find(d=>d.id===3)}
 },{star,trial})
 const early=await scan()
 await p.waitForTimeout(5300)
 if((w===320&&n===50||w===390&&n===20)&&moa&&!pending)await p.screenshot({path:w+'-'+(trial?'home':'public')+'-late.png'})
 const {target,...nums}=await scan()

 await p.touchscreen.tap(target.x,target.y);await p.waitForTimeout(180)
 let taps=1
 if(trial&&await p.locator('dialog[open] #pick3').count()){await p.tap('#pick3');taps++}
 const selected=await p.locator(trial?'.actor.pick':'.room-dust.selected').first().getAttribute(trial?'data-uid':'data-dust')
 assert.equal(Object.values(nums).slice(1,5).reduce((s,x)=>s+x,0),(n-pending)*25)
 assert.deepEqual(errors,[])
 rows.push({width:w,height:h,n,moa,pending,order,version:trial?'home':'public',visible:n-pending,earlyCenters:early.centers,...nums,taps,selected:+selected})
 }finally{await p.close()}
}
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 await Promise.all([[320,568],[390,844],[820,1024]].slice(0,process.env.PROBE?1:3).map(async([w,h],i)=>{
 let step=i
 for(const n of process.env.PROBE?[50]:[3,20,50])for(const moa of process.env.PROBE?[true]:[true,false])for(const pending of process.env.PROBE?[false]:[false,true]){
 const a=M.fresh(n,moa,pending)
 const order=step++%2?[true,false]:[false,true]
 for(const [k,v] of order.entries())await one(b,v,w,h,a,k+1)
 console.log(w,n,+moa,+pending,'PASS')
 }
 }))
 rows.sort((a,b)=>a.width-b.width||a.n-b.n||a.moa-b.moa||a.pending-b.pending||a.order-b.order)
 fs.writeFileSync('touch.csv',[Object.keys(rows[0]),...rows.map(Object.values)].map(r=>r.join(',')).join('\n')+'\n')
 }finally{await b.close()}
})()
