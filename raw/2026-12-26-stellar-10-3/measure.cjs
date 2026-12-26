const {chromium}=require(require('path').resolve(process.env.GAME||__dirname+'/../../../dustgame','node_modules/playwright-core'))
const assert=require('node:assert/strict'),os=require('node:os'),fs=require('node:fs')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'}),errors=[],report={chrome:b.version(),os:os.platform(),arch:os.arch(),cases:[]}
 try{
 for(const [width,height,motion] of [[320,568,'reduce'],[390,844,'no-preference']]){
 for(const [step,hash,tab,total] of [[5,'','box',43],[5,'full','box',70],[5,'','box',250],[6,'','friends',51]]){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:motion})
 p.on('pageerror',error=>errors.push(error.message))
 await p.goto(require('url').pathToFileURL(__dirname+'/../2026-12-26-stellar-9-'+step+'/sky.html').href+'#'+hash)
 p.setDefaultTimeout(5000)
 if(total===250)await p.evaluate(()=>{
  const start=Date.now()-540000,s=pub.createState(start)
  s.roomLevel=6
  for(let i=1;i<262;i++){
   const at=start+i*2000
   if(!pub.mix(s,{},at,()=>((i%49)+.5)/50).ok||!pub.finishMix(s,at+1500))throw Error('예시 생성 실패')
  }
  r.s=pub.restore(JSON.stringify(s),Date.now())
  if(pub.storageCapacity(r.s)!==250||room().length!==12)throw Error('보관 대조 실패')
  draw()
 })
 const result=await p.evaluate(async({tab,total})=>{
  const click=a=>document.querySelector('[data-a="'+a+'"]').click()
  const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
  await document.fonts.ready
  let overflow=0,minimum=Infinity
  const sync=[],frames=[]
  for(let i=-3;i<20;i++){
   click('home');await frame();await frame()
   const start=performance.now();click(tab)
   const rows=area.querySelectorAll('.row')
   if(rows.length!==total)throw Error('목록 수 불일치 '+rows.length)
   const height=area.scrollHeight
   const end=performance.now()
   await frame();await frame()
   if(i>=0){sync.push(+(end-start).toFixed(2));frames.push(+(performance.now()-start).toFixed(2))}
   overflow=Math.max(overflow,area.scrollWidth-area.clientWidth,document.documentElement.scrollWidth-innerWidth)
   minimum=Math.min(minimum,...Array.from(rows,x=>x.offsetHeight))
  }
  area.scrollTop=area.scrollHeight;await frame()
  const action=area.querySelector('.row:last-child').dataset.a
  const bottom=area.scrollTop
  return {sync,frames,overflow,minimum,action,bottom}
 },{tab,total})
 assert.equal(result.overflow,0);assert(result.minimum>=44)
 await p.locator('section .row').last().tap()
 const detail=await p.evaluate(()=>[r.page,r.seen??r.target])
 assert.equal(detail[1],Number(result.action.split(':')[1]))
 await p.locator((step===5?'section ':'nav ')+'[data-a="'+tab+'"]').tap()
 result.reopened=await p.evaluate(()=>area.scrollTop)
 const stats=values=>[.5,.95].map(q=>[...values].sort((a,b)=>a-b)[Math.ceil(values.length*q)-1])
 const row={width,height,motion,step,tab,total,...result,syncP50P95:stats(result.sync),framesP50P95:stats(result.frames)}
 report.cases.push(row)
 console.log(width,tab,total,row.syncP50P95,row.framesP50P95,result.bottom,result.reopened)
 await p.close()
 }}
 assert.deepEqual(errors,[])
 fs.writeFileSync(__dirname+'/timings.json',JSON.stringify(report,null,2)+'\n')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
