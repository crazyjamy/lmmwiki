const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 const errors=[]
 p.on('pageerror',e=>{if(!errors.length)console.error(e);errors.push(e)})
 await p.goto(require('url').pathToFileURL(__dirname+'/sky.html').href)
 await p.waitForTimeout(500)
 await p.screenshot({path:'390.png'})
 const {ids,rows}=await p.evaluate(()=>{
 const rows=[]
 for(const N of [20,50])for(const M of [0,1,2]){
  const [miss,idle,off,pairs]=report(N,M)
  const seenPairs=new Set(),stars=new Set()
  for(let k=0;k<18;k++){
   const j=M===2?Math.floor(k/3)%5:0
   const {a,actors}=scene(N,M,j,k)
   if(new Set(a).size!==a.length||actors.some(i=>!a.includes(i)))throw Error('view')
   if(actors.length===2){seenPairs.add([...actors].sort().join());actors.forEach(i=>stars.add(i))}
  }
  if(pairs.some(([i,j])=>i===j||zone(i,M)!==zone(j,M)))throw Error('pair')
  rows.push({N,M,miss,idle,off,pairs:pairs.length,seenPairs:seenPairs.size,partners:stars.size})
 }
 return {ids:Array.from({length:50},(_,i)=>species(i).id),rows}
 })
 console.table(rows)
 console.log('equal budget: N, unseen on tour, no turn, pair count')
 console.log(await p.evaluate(()=>[20,50].map(N=>{
 const visible=new Set(),acted=new Set()
 let pairs=0
 for(let k=0;k<18;k++){
  const block=Math.floor(k/3),z=block%5
  const {a,actors}=scene(N,1,z,3*Math.floor(block/5)+k%3)
  a.forEach(i=>visible.add(i));actors.forEach(i=>acted.add(i))
  if(actors.length===2)pairs++
 }
 return [N,N-visible.size,N-acted.size,pairs]
 })))
 console.log('30s passive target: N, mode, visible cases, absent cases (271 starts x N)')
 console.log(await p.evaluate(()=>[20,50].flatMap(N=>[0,1,2].map(M=>{
 let hits=0
 for(let start=0;start<=270;start++){
  const seen=new Set()
  for(let t=start;t<start+30;t++){
   const k=varied.findLastIndex(v=>v<=t)
   scene(N,M,M===2?Math.floor(k/3)%5:0,k).a.forEach(i=>seen.add(i))
  }
  hits+=seen.size
 }
 return [N,M,hits,N*271-hits]
 }))))
 const pub=process.env.PUB
 const {goldProduction,goldInterval}=await import(pub+'/economy.mjs')
 const {zoneCount}=await import(pub+'/galaxy-zones.mjs')
 assert.equal(zoneCount(40),5)
 for(const N of [20,50])for(const mixed of [false,true]){
 const amounts=[]
 for(const m of [0,1,2]){
 const s={roomLevel:40,decorations:[],zones:{current:m===2?4:0},adventures:mixed?[{uid:2}]:[]}
 s.dusts=ids.slice(0,N).map((id,i)=>({id,xp:0,uid:i+1,stored:mixed&&i===0,zone:m?i%5:0}))
 const sums=s.dusts.map(d=>{
 d.goldAt=goldInterval(s,d)
 const g=goldProduction(s,d,300000)
 assert.equal(g.paused,!!(mixed&&d.uid<=2))
 return g.amount
 })
 if(m)assert.deepEqual(sums,amounts[0])
 amounts.push(sums)
 }
 console.log('gold',N,mixed?'stored+away':'all',amounts.map(a=>a.reduce((x,y)=>x+y)))
 }
 p.setDefaultTimeout(3500)
 for(const [width,height] of [[320,568],[390,844],[430,932]]){
 await p.setViewportSize({width,height})
 for(const N of [20,50])for(const M of [0,1,2]){
 await p.evaluate(([N,M])=>{n=N;reset(M)},[N,M])
 if(width===320&&N===20&&M===1)await p.screenshot({path:'320.png'})
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 if(width===320&&N===50&&M===0)await p.screenshot({path:'dense.png'})
 await p.tap('#find')
 await p.fill('input','달이')
 await p.tap('#list button')
 const [elapsed,ok]=await p.evaluate(()=>[found,focus===1&&z===zone(1,mode)&&nodes.some(o=>o.b.classList.contains('chosen')&&o.b.innerText.includes('달이'))])
 console.log(width,N,M,elapsed.toFixed(3),ok)
 assert(ok&&elapsed<30)
 }
 }
 await p.tap('#book');await p.tap('#list button:nth-child(2)');await p.tap('[data-id="0"]')
 assert.equal(await p.evaluate(()=>focus),0)
 await p.tap('#play')
 await p.waitForFunction(()=>memory[0],null,{timeout:10000})
 await p.tap('#stats');await p.tap('#close')
 assert.deepEqual(errors,[])
 console.log('PASS')
 }finally{await browser.close()}
})()
