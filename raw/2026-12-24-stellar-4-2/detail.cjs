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
 const page=await browser.newPage({viewport:{width,height:round},locale:'ko-KR',hasTouch:true,isMobile:true,deviceScaleFactor:1,serviceWorkers:'block'})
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
 const sample=await page.evaluate(async s=>{
 const {lifeScene}=await import('./dust-life.mjs')
 const {distributeZones}=await import('./galaxy-zones.mjs')
 const snapshot=s=>[...lifeScene(s)].map(([id,item])=>[id,item.pair?.other.uid||0]).sort((a,b)=>a[0]-b[0])
 const base=snapshot(s)
 const copy=structuredClone(s);distributeZones(copy,copy.dusts)
 const spread=snapshot(copy)
 const el=document.querySelector('.room-dust.selected .life-bubble')
 const r=el?.getBoundingClientRect()
 const bubble=r&&r.width&&Number(getComputedStyle(el).opacity)>.5?r.toJSON():null
 const points=scan()
 const covered=points.filter(p=>bubble&&p.x>bubble.left&&p.x<bubble.right&&p.y>bubble.top&&p.y<bubble.bottom).map(p=>p.uid)
 return {points,bubble,covered,base,spread}
 },s)
 const point=sample.points.find(d=>d.uid===2)||sample.points[1]
 await page.touchscreen.tap(point.x,point.y)
 await page.waitForTimeout(350)
 sample.tapped=point.uid;sample.selected=await page.locator('.room-dust.selected').getAttribute('data-dust')
 sample.height=round
 assert.deepEqual(errors,[])
 fs.appendFileSync('detail.jsonl',JSON.stringify({width,n,mode,...sample})+'\n')
 await page.close()
 }
 for(const [width,h] of [[390,844],[320,568],[390,568],[320,844]])for(const [n,m] of [[30,'all'],[40,'all'],[50,'all'],[50,'spread']])await run(n,m,width,h)
 }finally{await browser.close()}
})()
