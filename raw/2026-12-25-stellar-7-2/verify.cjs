const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict'),fs=require('fs')
;(async()=>{
const browser=await chromium.launch({channel:'chrome'})
try{
const rows=[]
for(const [width,height] of [[320,568],[390,844],[430,932]])for(const N of [20,50])for(const M of (N===20?[0,1,2]:[2,1,0])){
 const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true})
 p.setDefaultTimeout(3500)
 const errors=[]
 p.on('pageerror',e=>{if(!errors.length)console.error(e);errors.push(e)})
 await p.goto(require('url').pathToFileURL(__dirname+'/sky.html').href)
 await p.evaluate(([N,M])=>{n=N;reset(M)},[N,M])
 await p.waitForTimeout(350)
 const c=await p.context().newCDPSession(p)
 await c.send('HeapProfiler.collectGarbage')
 const heap=async()=>Math.round((await c.send('Runtime.getHeapUsage')).usedSize/1024)
 const kb=await heap()
 const perf=await p.evaluate(()=>new Promise(resolve=>{
 const gaps=[];let start,last
 function frame(now){
 if(last)gaps.push(now-last)
 else start=now
 last=now
 if(now-start<1800)return requestAnimationFrame(frame)
 gaps.sort((a,b)=>a-b)
 resolve({frames:gaps.length,p95:+gaps[Math.floor(gaps.length*.95)].toFixed(2),slow:gaps.filter(g=>g>33.4).length})
 }
 requestAnimationFrame(frame)
 }))
 if(N===50&&width!==430)await p.screenshot({path:width+'-'+M+'.png'})
 const data=await p.evaluate(()=>{
 paused=true
 let wrong=0,empty=0,masked=0,total=0,centers=0,overlap=0,miss=0
 const seen=new Set,acts=new Set
 for(let k=0;k<18;k++){
  t=varied[k]+4;draw()
  const r=scene(n,mode,k)
  r.actors.forEach(i=>{acts.add(i);if(!shown.includes(i))miss++})
  const rects=nodes.map(o=>o.b.querySelector('svg').getBoundingClientRect())
  nodes.forEach(({b,i},j)=>{
   seen.add(i)
   const r=rects[j],cx=r.x+r.width/2,cy=r.y+r.height/2
   if(rects.some((q,l)=>l!==j&&Math.abs(cx-q.x-q.width/2)<(r.width+q.width)*.22&&Math.abs(cy-q.y-q.height/2)<(r.height+q.height)*.16))overlap++
   if(document.elementFromPoint(cx,cy)?.closest('.actor')!==b)masked++
   centers++
   for(const dx of [-12,-6,0,6,12])for(const dy of [-12,-6,0,6,12]){
    const hit=document.elementFromPoint(cx+dx,cy+dy)?.closest('.actor')
    total++;if(!hit)empty++;else if(hit!==b)wrong++
   }
  })
 }
 t=2;draw()
 return {wrong,empty,masked,total,centers,overlap,miss,seen:seen.size,acts:acts.size,px:nodes[0].b.offsetWidth}
 })
 assert.equal(data.miss,0)
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('footer').getBoundingClientRect().bottom<=innerHeight+1))
 const tap=async()=>{const r=await p.locator('.actor[data-id="1"]').boundingBox();await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)}
 await tap();assert.equal(await p.evaluate(()=>focus),1)
 for(let i=0;i<5;i++){
 await p.tap('#next')
 assert(await p.evaluate(()=>focus===1&&shown[seat]===1&&document.querySelector('.actor.chosen').dataset.id==='1'))
 }
 await p.tap('#find');await p.fill('input','밤이');await p.tap('#list button')
 assert(await p.evaluate(()=>focus===0&&shown.includes(0)))
 await p.tap('#book');await p.tap('#list button:nth-child(2)');await p.tap('#panel [data-id="1"]')
 assert(await p.evaluate(()=>focus===1&&shown.includes(1)))
 await p.tap('#stats');await p.tap('#close')
 assert.deepEqual(errors,[])
 const row={width,N,M,...data,kb,...perf}
 rows.push(row);console.log(JSON.stringify(row))
 await p.close()
}
fs.writeFileSync('results.json',JSON.stringify(rows,null,2))
}finally{await browser.close()}
})()
