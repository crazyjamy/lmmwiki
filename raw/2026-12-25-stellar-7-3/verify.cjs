const {chromium}=require(process.env.GAME+'/node_modules/playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const results=[]
 for(const [width,height] of [[320,568],[390,844],[430,932]]){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,locale:'ko-KR',reducedMotion:width===430?'reduce':'no-preference'})
 const errors=[]
 p.on('pageerror',e=>{if(!errors.length)console.error(e);errors.push(e)})
 p.setDefaultTimeout(3200)
 await p.goto(require('url').pathToFileURL(__dirname+'/sky.html').href)
 const click=id=>p.tap('#'+id)
 const snap=()=>p.evaluate(()=>({focus,here:here(),home:state.dusts.map((_,i)=>home(i)),recall:[...recall],stories,history,memory,gold:state.gold,sparkles:state.sparkles,ready:state.dusts.map(d=>pub.goldProduction(state,d,now()).amount),drop:state.dailySparkles.drops.map(d=>d.uid)}))
 const setTime=t=>p.evaluate(v=>{t=v;draw()},t)
 for(const N of [20,50]){
 await p.evaluate(N=>{n=N;reset();paused=true;t=2;draw()},N)
 assert(await p.evaluate(()=>document.body.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth))
 if(N===20&&width!==430)await p.screenshot({path:width+'.png'})
 const before=await snap()
 await click('next');assert.equal((await snap()).focus,1)
 await click('prev');assert.deepEqual(await snap(),before)
 await p.tap('.actor[data-id="2"]');await click('next');await p.tap('#modes button:first-child')
 assert.equal((await snap()).focus,2)
 await click('prev');await click('move')
 await p.selectOption('#dest','2');await p.selectOption('#buddy','2')
 assert(await p.evaluate(()=>['close','apply'].every(id=>{const r=$(id).getBoundingClientRect();return r.bottom<innerHeight&&document.elementFromPoint(r.x+10,r.y+10)===$(id)})))
 if(width===320&&N===20)await p.screenshot({path:'cancel.png'})
 await click('close');assert.deepEqual(await snap(),before)
 await click('move');await click('apply')
 let a=await snap()
 assert.equal(a.home[0],1);assert.equal(a.home[2],0);assert.equal(a.focus,0)
 assert.deepEqual(a.ready,before.ready);assert.deepEqual(a.drop,before.drop)
 await setTime(11)
 assert(!(await snap()).stories.some(s=>s.ids.includes(0)))
 await p.evaluate(()=>{reset();paused=true;t=11;draw()})
 assert((await snap()).stories.some(s=>s.ids.join()==='0,2'))
 await click('reward');await click('gold');await click('drop')
 assert(await p.isDisabled('#gold')&&await p.isDisabled('#drop'))
 await click('close')
 const paid=await snap()
 assert(paid.gold>before.gold&&paid.sparkles===before.sparkles+1)
 await click('move');await p.selectOption('#dest','2');await p.selectOption('#buddy','2')
 if(width===390&&N===20)await p.screenshot({path:'together.png'})
 await click('apply');a=await snap()
 for(const key of ['ready','gold','sparkles','drop','stories'])assert.deepEqual(a[key],paid[key])
 assert(a.home[0]===2&&a.home[2]===2&&a.focus===0&&a.here===2)
 await click('reward');assert(await p.isDisabled('#gold')&&await p.isDisabled('#drop'));await click('close')
 await click('next');await p.tap('#modes button:last-child')
 assert.equal((await snap()).focus,0)
 await setTime(49);await setTime(54)
 if(width===390&&N===20)await p.screenshot({path:'sunset.png'})
 await setTime(60)
 assert.equal((await snap()).stories.filter(s=>s.ids.includes(0)&&s.ids.includes(2)).length,2)
 await click('move');await click('apply')
 assert.equal((await snap()).home[2],2)
 await click('find');await p.fill('input','솔라');await p.tap('#list button');assert.equal((await snap()).focus,2)
 await click('book');await p.tap('#list button:nth-child(2)');await p.tap('#panel [data-id="1"]')
 assert.equal((await snap()).here,1)
 await click('stats');await click('close')
 await p.evaluate(()=>{reset();paused=true;t=10;draw()})
 await click('move');await p.selectOption('#buddy','2');await click('apply')
 assert(await p.evaluate(()=>shown.slice(0,2).join()==='0,2'&&stories.length===2))
 if(N===50&&width===390)await p.screenshot({path:'arrival.png'})
 await setTime(14)
 assert(await p.evaluate(()=>focus===0&&shown.includes(0)))
 const stats=await p.evaluate(()=>{
 const rows=[]
 for(const [label,dst,buddy] of [['stay',-1,false],['visit',-1,false],['alone',1,false],['pair',1,true],['empty',2,true]]){
 reset();paused=true
 for(let j=0;j<=300;j++){
  t=j;update()
  if(j===12){
   if(label==='visit')choose(1)
   if(dst!==-1){
    relocation();$('dest').value=dst;$('buddy').value=buddy?2:-1;$('buddy').onchange();$('apply').click()
    if(buddy&&shown.slice(0,2).join()!=='0,2')throw Error('arrival')
    if(stories.some(e=>e.at===12))throw Error('arrival recorded')
   }
  }
  for(const [z,e] of events.entries())if(!e.done&&!e.ids.every(i=>home(i)===z))throw Error('cross zone')
  if(display().actors.some(i=>!display().a.includes(i)))throw Error('hidden actor')
 }
 rows.push({label,again:stories.filter(e=>e.at>12&&e.ids.includes(0)&&e.ids.includes(2)).length,moon:stories.filter(e=>e.at>12&&e.ids.includes(0)&&e.ids.includes(1)).length,all:stories.length,ready:state.dusts.map(d=>pub.goldProduction(state,d,now()).amount)})
 }
 return rows
 })
 const base=stats[0].ready;for(const row of stats){
 assert.deepEqual(row.ready,base)
 row.ready=row.ready.reduce((a,b)=>a+b,0)
 }
 assert.equal(stats[2].again,0)
 assert.deepEqual(errors,[])
 if(width===390)results.push({N,stats})
 console.log(width,N,'PASS')
 }
 if(width===390){
 await p.evaluate(()=>{n=20;reset()})
 await click('play');await p.waitForFunction(()=>memory[0],null,{timeout:10000})
 await click('move');await click('apply');await click('next');await click('prev')
 assert((await snap()).memory[0]);assert.deepEqual(errors,[])
 console.log('6s personal memory PASS')
 }
 await p.close()
 }
 console.log(JSON.stringify(results,null,2))
 }finally{await b.close()}
})()
