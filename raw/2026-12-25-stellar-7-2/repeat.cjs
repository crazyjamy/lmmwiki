const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict'),fs=require('fs')
;(async()=>{
const browser=await chromium.launch({channel:'chrome'})
try{
const rows=[]
for(const [width,height] of [[430,932]])for(const N of [50])for(const M of [1,2,2,1,1,2]){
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
 if(now-start<3000)return requestAnimationFrame(frame)
 gaps.sort((a,b)=>a-b)
 resolve({frames:gaps.length,p95:+gaps[Math.floor(gaps.length*.95)].toFixed(2),slow:gaps.filter(g=>g>33.4).length})
 }
 requestAnimationFrame(frame)
 }))
 rows.push({M,kb,...perf});await p.close()
}
fs.writeFileSync('repeat.json',JSON.stringify(rows,null,2))
}finally{await browser.close()}
})()
