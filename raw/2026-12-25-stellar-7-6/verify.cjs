const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict'),fs=require('fs')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const rows=[]
 for(const [width,height] of [[320,568],[390,844],[430,932]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true,locale:'ko-KR',reducedMotion:width===430?'reduce':'no-preference'})
 const errors=[];p.on('pageerror',e=>{if(!errors.length)console.error(e);errors.push(e)})
 p.setDefaultTimeout(3500)
 await p.goto(require('url').pathToFileURL(__dirname+'/sky.html').href)
 const tap=id=>p.tap('#'+id)
 const init=(N,M,W)=>p.evaluate(([N,M,W])=>{fresh(N,M,W);paused=true;draw()},[N,M,W])
 const snap=()=>p.evaluate(()=>JSON.stringify({z,focus,recall:data.recall,mem:data.mem,pin:data.pin,loc:state.dusts.map(pub.starZone),events:data.events,pod:podZone(),gold:state.gold,prod:state.dusts.map(d=>pub.goldProduction(state,d,now()).amount)}))
 for(const N of [20,50]){
 for(const wide of [false,true]){
 for(const M of [0,1,2,3,4,5,6,7]){
 await init(N,M,wide)
 assert(await p.evaluate(()=>document.body.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth))
 const quick=wide?'favorite':'quick'
 if(M===0){assert(await p.evaluate(()=>data.pin===null&&$('quick').hidden));await tap('pin');assert.equal(await p.evaluate(()=>data.pin),0)}
 if([1,2,7].includes(M)){
 await tap(quick);assert(await p.evaluate(()=>focus===1&&z===home(1)&&shown.includes(1)))
 await tap('book');await p.tap('[data-type="1"]');await p.tap('[data-friend="0"]')
 assert(await p.evaluate(()=>focus===0&&z===0&&data.pin===1))
 }
 if(M>=3&&M<=6){
 const before=await snap()
 await tap(quick);assert(await p.isVisible('#remove'))
 if(M===4&&width===320&&!wide&&N===50)await p.screenshot({path:'away.png'})
 await tap('close');assert.equal(await snap(),before)
 }
 if(M===7){
 if(width!==430&&N===50)await p.screenshot({path:width+(wide?'-cards':'-compact')+'.png'})
 const row=await p.evaluate(()=>{
 let wrong=0,empty=0,centers=0,spots=0,miss=0,hidden=0
 const seen=new Set,acted=new Set
 for(let j=0;j<=300;j++){
  t=j;draw()
  if(!shown.includes(0))miss++
  if(!varied.includes(j-4))continue
  const e=turns[z]
  for(const i of e.ids){acted.add(i);if(!shown.includes(i))hidden++}
  for(const o of nodes){
   seen.add(o.i)
   const r=o.b.getBoundingClientRect()
   for(const dx of [-12,-6,0,6,12])for(const dy of [-12,-6,0,6,12]){
    const hit=document.elementFromPoint(r.x+r.width/2+dx,r.y+r.height/2+dy)?.closest('.actor')
    if(!hit)empty++;else if(hit!==o.b)wrong++
    if(dx===0&&dy===0&&hit!==o.b)centers++
    spots++
   }
  }
 }
 const events=data.events.filter(e=>e.z===0)
 return {h:$('field').clientHeight,px:nodes[0].b.offsetWidth,seen:seen.size,acted:acted.size,pair:events.filter(e=>e.kind==='pair').length,pod:events.filter(e=>e.kind==='pod').length,wrong,empty,centers,spots,miss,hidden}
 })
 assert.equal(row.miss+row.hidden+row.centers,0)
 rows.push({width,N,wide,...row})
 }
 assert.deepEqual(errors,[])
 }
 console.log(width,N,wide,'8 cases PASS')
 }
 await init(N,0,false)
 await p.tap('#modes button:last-child');assert(await p.evaluate(()=>focus===-1&&!shown.length&&$('play').disabled))
 await p.tap('#modes button:first-child')
 const before=await snap();await tap('move');await p.selectOption('#dest','2');await p.selectOption('#what','both');await p.selectOption('#buddy','2');await tap('close');assert.equal(await snap(),before)
 await tap('move');await p.selectOption('#dest','2');await p.selectOption('#what','both');await p.selectOption('#buddy','2');await tap('apply')
 assert(await p.evaluate(()=>focus===0&&home(0)===2&&home(2)===2&&z===2&&near(0)&&shown.includes(2)))
 await p.evaluate(()=>advance(11))
 assert(await p.evaluate(()=>!data.events.some(e=>e.kind==='pair'&&e.ids.includes(0))))
 await tap('move');await p.selectOption('#what','prop');await p.selectOption('#dest','1');await tap('apply')
 assert(await p.evaluate(()=>podZone()===1&&near(1)&&!near(0)))
 await p.evaluate(()=>{visit(2);advance(35)})
 await tap('gold');await tap('claim');assert(await p.isDisabled('#claim'));await tap('close')
 await tap('move');await p.selectOption('#dest','1');await tap('apply')
 await tap('gold');assert(await p.isDisabled('#claim'));await tap('close')
 await p.reload()
 assert(await p.evaluate(()=>focus===0&&home(0)===1&&podZone()===1&&near(0)&&state.gold>60))
 await tap('cases');await tap('all');assert(await p.evaluate(()=>shown.length===locals(z).length))
 await tap('cases');await tap('wide');assert(await p.evaluate(()=>data.wide))
 await tap('book');await tap('missing');await tap('mark');await p.reload()
 assert(await p.evaluate(()=>data.interest===n-1&&data.wide&&data.all))
 assert.deepEqual(errors,[])
 console.log(width,N,'integration PASS')
 }
 await p.close()
 }
 fs.writeFileSync('comparison.json',JSON.stringify(rows,null,2))
 }finally{await b.close()}
})()
