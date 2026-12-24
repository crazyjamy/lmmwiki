// GAME=/path/to/dustgame node check.cjs in an empty results directory. Public 2871908.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const game=path.resolve(process.env.GAME),root=path.join(game,'web')
const {chromium}=require(require.resolve('playwright-core',{paths:[game]}))
;(async()=>{
 const mod=f=>import(path.join(root,f+'.mjs'))
 const {createState}=await mod('dust-engine'),{DUSTS}=await mod('dust-data'),{syncCollection}=await mod('collection-book'),{goldInterval,goldProduction}=await mod('economy'),{distributeZones}=await mod('galaxy-zones')
 const browser=await chromium.launch({channel:'chrome'})
 try{
 async function run(n,mode,width,round){
 const page=await browser.newPage({viewport:{width,height:width===320?568:844},locale:'ko-KR',hasTouch:true,isMobile:true,deviceScaleFactor:1,serviceWorkers:'block'})
 page.setDefaultTimeout(8000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.route('**/*',r=>{
 const u=new URL(r.request().url()),file=path.resolve(root,'.'+u.pathname)
 if(u.host!=='space.test'||!file.startsWith(root+path.sep)||!fs.existsSync(file))return r.abort()
 return r.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})})
 })
 const now=Date.now(),s=createState(now);s.roomLevel=25
 s.dusts=DUSTS.slice(0,n).map(({id},i)=>{
 const d={...s.dusts[0],uid:i+1,id,xp:0,readStories:[]}
 d.goldRemaining=goldInterval(s,d);d.goldAt=now+d.goldRemaining;return d})
 s.nextUid=n+1;syncCollection(s)
 if(mode==='spread')distributeZones(s,s.dusts)
 const gold=()=>s.dusts.reduce((v,d)=>v+goldProduction(s,d,now+300000).amount,0)
 const before=gold()
 await page.addInitScript(s=>localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s)),s)
 await page.goto('http://space.test/index.html')
 await page.locator('.room-dust').first().waitFor()
 const count=await page.locator('.room-dust').count()
 assert.equal(count,mode==='spread'?Math.ceil(n/3):n)
 await page.waitForTimeout(450)
 const k=mode==='three'?3:6
 await page.evaluate(({mode,k})=>{
 const stars=[...document.querySelectorAll('.room-dust')]
 const xy=e=>{const b=e.querySelector('.dust-art').getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]}
 const [x,y]=xy(stars[0])
 const far=stars.map(e=>{const [u,v]=xy(e);return {e,d:Math.hypot(x-u,y-v)}}).sort((a,b)=>a.d-b.d).slice(k)
 for(const {e} of far){
 if(mode==='focus')e.style.opacity='.32'
 if(['three','six'].includes(mode))e.style.setProperty('display','none','important')
 }
 window.scan=()=>{
 const visible=stars.filter(e=>e.getClientRects().length)
 return visible.map(e=>{
 const [x,y]=xy(e),uid=+e.dataset.dust
 let own=0,other=0,mid=0
 for(const dx of [-12,-6,0,6,12])for(const dy of [-12,-6,0,6,12]){
 const id=Number(document.elementFromPoint(x+dx,y+dy)?.closest('.room-dust')?.dataset.dust)||0
 if(id===uid)own++;else if(id)other++
 if(!dx&&!dy)mid=id
 }
 const b=e.querySelector('.dust-art').getBoundingClientRect()
 return {uid,x,y,own,other,mid,size:b.width}
 })
 }
 },{mode,k})
 await page.waitForTimeout(350)
 const cd=await page.context().newCDPSession(page)
 await cd.send('Performance.enable')
 const perf=async()=>Object.fromEntries((await cd.send('Performance.getMetrics')).metrics.map(v=>[v.name,v.value]))
 const a=await perf()
 const frames=await page.evaluate(()=>new Promise(resolve=>{
 let t0,last,dt=[]
 function sample(t){if(last)dt.push(t-last);else t0=t;last=t;if(t-t0<2100)requestAnimationFrame(sample);else resolve(dt)}
 requestAnimationFrame(sample)}))
 const b=await perf()
 const scan=await page.evaluate(()=>scan())
 assert.equal(scan.length,['three','six'].includes(mode)?k:count)
 if(!round)await page.screenshot({path:width+'-'+n+'-'+mode+'.png'})
 const target=scan.find(r=>r.uid!==1&&r.uid===r.mid)||scan[0]
 await page.evaluate(()=>{
 window.tap={}
 addEventListener('pointerdown',e=>{
 const start=performance.now()
 window.tap.down=e.target.closest('.room-dust')?.dataset.dust
 requestAnimationFrame(()=>requestAnimationFrame(()=>window.tap.ms=performance.now()-start))
 },{once:true,capture:true})
 })
 await page.touchscreen.tap(target.x,target.y);await page.waitForTimeout(350)
 const tap=await page.evaluate(()=>({...window.tap,selected:document.querySelector('.room-dust.selected')?.dataset.dust}))
 const scene=await page.evaluate(async s=>{
 const {lifeScene}=await import('./dust-life.mjs')
 function bench(state){
 let out=[]
 for(let r=0;r<12;r++){
 let start=performance.now()
 for(let i=0;i<80;i++)lifeScene(state)
 if(r>=2)out.push((performance.now()-start)/80)
 }return out
 }
 return {full:bench(s),subset:bench({...s,dusts:s.dusts.filter(d=>!d.zone).slice(0,scan().length)})}
 },s)
 assert.equal(gold(),before);assert.deepEqual(errors,[])
 const row={width,n,mode,round,chrome:browser.version(),before,count,scan,frames,taskPct:100*(b.TaskDuration-a.TaskDuration)/(b.Timestamp-a.Timestamp),target:target.uid,tap,scene}
 fs.appendFileSync('measure.jsonl',JSON.stringify(row)+'\n')
 console.log(width,n,mode,round,scan.length,scan.filter(r=>r.uid!==r.mid).length,tap)
 await page.close()
 }
 const cases=[[50,'all'],[50,'spread'],[50,'focus'],[50,'three'],[50,'six'],[20,'all'],[6,'all'],[3,'all'],[1,'all']]
 for(let round=0;round<3;round++){
 for(const [n,mode] of [...cases.slice(3*round),...cases.slice(0,3*round)])await run(n,mode,390,round)
 }
 for(const [n,mode] of cases)await run(n,mode,320,0)
 }finally{await browser.close()}
})()
