const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const [width,height] of [[320,568],[390,844],[430,932]]){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:width===430?'reduce':'no-preference'})
 p.setDefaultTimeout(3500)
 const errors=[];p.on('pageerror',e=>{if(!errors.length)console.error(e);errors.push(e)})
 await p.goto(require('url').pathToFileURL(__dirname+'/sky.html').href)
 const tap=id=>p.tap('#'+id)
 if(width===320){
 console.log(await p.evaluate(()=>{
 const rows=[]
 for(const N of [20,50])for(const m of [0,1,2,3]){
 n=N;rotation=false;reset(m)
 const gold=ready(state,epoch+300000)
 if([near(0),near(1)].some(v=>v!==(m===0)))throw Error('distance')
 for(const cycle of [false,true])for(const rule of ['solo','priority']){
 rotation=cycle
 const acts=varied.map((_,k)=>action(k,rule))
 const pods=acts.filter(e=>e.kind==='pod').length
 const pairs=acts.filter(e=>e.kind==='pair').length
 const people=new Set(acts.flatMap(e=>e.ids)).size
 let windows=0
 for(let j=0;j<=270;j++)if(acts.some((e,i)=>e.kind==='pod'&&varied[i]>=j&&varied[i]+10<=j+30))windows++
 rows.push({N,m,cycle,rule,pods,pairs,people,windows,gold})
 }
 }
 for(const d of [17.99,18,18.01]){
 const s=build(20,0);s.roomPositions.furniture.cushion={x:35,y:48+d}
 if(pub.lifeScene(s).get(1).near!==(d<=18))throw Error('boundary')
 }
 for(const lv of [1,2,3]){
 const state=build(20,0);state.furnitureLevels.cushion=lv
 pub.observeLife(state,epoch);pub.observeLife(state,epoch+500)
 const expected=lv===3?'1,2':''
 if(state.life.memories.join()!==expected)throw Error('memory threshold')
 }
 const s=build(20,0)
 s.roomPositions.dust[2]={x:45,y:48}
 const e=pub.lifeScene(s).get(1)
 if(!e.near||!e.pair)throw Error('fixture')
 const check=[0,7999,8000,15999,16000].map(elapsed=>pub.personalCareMoment({...e,selected:true,stage:5,elapsed}))
 if(check.join()!=='true,true,false,false,true')throw Error('care')
 return JSON.stringify(rows)
 }))
 }
 for(const N of [20,50]){
 await p.evaluate(N=>{rotation=false;n=N;reset(0);paused=true;t=5;draw()},N)
 if(N===20&&width!==430)await p.screenshot({path:width+'.png'})
 const snap=()=>p.evaluate(()=>({here,focus,bonus:bonus(),zone:zone(),night:home(0),near:[near(0),near(1)],mem:state.life.memories,diary,wallet:state.gold,amount:ready(state,now())}))
 for(const [m,expected] of [[0,true],[1,false],[2,false],[3,false]]){
 await p.tap('#modes button:nth-child('+(m+1)+')')
 await p.evaluate(()=>{paused=true;t=5;draw()})
 const a=await snap()
 assert.deepEqual(a.near,[expected,expected]);assert.equal(a.bonus,m===3?0:9)
 assert(await p.evaluate(()=>document.body.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth&&actors.every(o=>{const r=o.b.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('.actor')===o.b})))
 if(N===20&&width===390&&m===1)await p.screenshot({path:'far.png'})
 if(m===2){await tap('visit');assert.equal((await snap()).here,1);await tap('visit')}
 }
 for(const what of ['star','prop','both']){
 await p.evaluate(()=>{reset(0);paused=true;t=5;draw()})
 const before=await snap()
 await tap('move');await p.selectOption('#which',what)
 if(N===20&&width===320&&what==='both')await p.screenshot({path:'preview.png'})
 await tap('close');assert.deepEqual(await snap(),before)
 await tap('move');await p.selectOption('#which',what);await tap('apply')
 const a=await snap()
 assert.equal(a.zone,what==='star'?0:1);assert.equal(a.night,what==='prop'?0:1)
 assert.deepEqual(a.near,[what==='both',what==='star'])
 assert.deepEqual(a.mem,before.mem);assert.equal(a.bonus,9)
 await p.evaluate(()=>{t=11;draw()})
 assert.equal((await snap()).diary.length,0)
 await tap('visit');await tap('visit')
 }
 await p.evaluate(()=>{reset(0);paused=true;t=11;draw();t=19;draw()})
 if(width===390&&N===20)await p.screenshot({path:'moon.png'})
 await p.evaluate(()=>{t=25;draw();t=40;draw()})
 await tap('gold');await tap('claim');assert(await p.isDisabled('#claim'));await tap('close')
 const paid=await snap()
 await tap('move');await p.selectOption('#which','both');await tap('apply')
 const after=await snap();assert.deepEqual(after.diary,paid.diary);assert.equal(after.diary.length,2)
 assert.equal(after.amount,paid.amount);assert.equal(after.wallet,paid.wallet)
 await tap('gold');assert(await p.isDisabled('#claim'));await tap('close')
 await tap('journal');await tap('rotate');assert(await p.evaluate(()=>rotation&&t<2))
 assert.deepEqual(errors,[])
 console.log(width,N,'PASS')
 }
 const summary=await p.evaluate(()=>{
 const out=[]
 for(const cycle of [false,true]){
  rotation=cycle;n=50;reset(0);paused=true
  for(let j=0;j<=300;j++){t=j;draw()
   for(const o of actors){
    const r=o.b.querySelector('.art').getBoundingClientRect()
    if(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('.actor')!==o.b)throw Error('center '+j)
   }
  }
  out.push([diary.length,diary.filter(e=>e.kind==='pod').length,diary.filter(e=>e.kind==='pair').length])
 }
 return out
 })
 assert.deepEqual(summary,[[18,6,6],[18,2,6]])
 console.log(width,'two timelines PASS')
 if(width===390){
 await p.evaluate(()=>{n=20;rotation=false;reset(0)})
 await tap('play');await p.waitForFunction(()=>diary.some(e=>e.kind==='hand'),null,{timeout:10000})
 console.log('direct play PASS')
 }
 await p.close()
 }
 }finally{await b.close()}
})()
