const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 await Promise.all([[320,568],[360,640],[390,844],[430,932]].map(async([width,height])=>{
 const p=await b.newPage({viewport:{width,height},offline:true,reducedMotion:width===360?'reduce':'no-preference'})
 p.setDefaultTimeout(4000)
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 const ev=s=>p.evaluate(s),btn=i=>p.locator('#dock button').nth(i).click(),act=i=>p.locator('.actor').nth(i).click()
 async function fit(){assert(await ev('document.documentElement.scrollWidth<=innerWidth&&document.documentElement.scrollHeight<=innerHeight&&$("recall").scrollHeight<=$("recall").clientHeight+1'),width+' '+await ev('phase+" "+document.documentElement.scrollHeight'))}
 await p.goto('file://'+__dirname+'/night.html')
 await act(1);await btn(0);await btn(0);assert(await ev('phase==="pick"&&!localStorage.getItem(key)'))
 await act(0);await fit();await btn(1);await ev('advance(6);visit.group=1;visit.swap=0;save()');await fit()
 await btn(1);await fit()
 if(width===390||width===320)await p.screenshot({path:width+'.png'})
 await p.click('#pause');const t=await ev('elapsed');await p.waitForTimeout(100);assert.equal(t,await ev('elapsed'));await p.click('#pause')
 await btn(0);await act(2);await btn(1);assert(await ev('log.open&&$("readout").textContent===sim.text'))
 const when=await ev('elapsed');await p.waitForTimeout(100);assert.equal(when,await ev('elapsed'));await p.click('#close')
 assert(await ev('visit.actions.map(x=>x.kind).join()==="수령,친구,수첩"&&visit.actions[1].uid==="s8"'))
 await btn(2);await fit();await p.fill('textarea','<b>기억</b>');await btn(0);await fit()
 await btn(2);assert(await ev('!$("readout").querySelector("b")&&$("readout").textContent.includes(memo)&&visit.reason==="모의 방문"'));await p.click('#close')
 await p.selectOption('select','1');await btn(1);await fit()
 if(width===390)await p.screenshot({path:'away.png'})
 assert(await ev('actors[2].hidden&&sim.event&&field.querySelector(".keepsake")!==null'))
 await btn(1);assert(await ev('$("readout").textContent.includes("지금은")'));await p.click('#close');await btn(2)
 await p.reload();assert(await ev('phase==="review"&&visit.actions.length===3'))
 const result=await ev(`(()=>{
 let count=0
 for(let i of [0,1])for(let p of [0,1])for(let swap of [0,1])for(let c=0;c<6;c++){
  visit={i,p,swap,id:"same",actions:[],span:300,route:"모의"}
  let prev
  for(let g of [0,1]){
   enter(c,g,true)
   if(!g)prev=sim.text
   const mark=field.querySelector(".keepsake")
   if(!!sim.event!==[0,1,5].includes(c)||actors[2].hidden!==[1,2].includes(c)||prev!==sim.text||!!mark!==(!!g&&c<2))throw Error("scenario")
   if(mark&&(+parseInt(mark.style.left)!==((i^swap)?72:28)))throw Error("owner")
   if(sim.event&&(sim.event.from!==stars[i].uid||sim.text.includes(stars[1-i].name)))throw Error("identity")
   tap(2);take();advance(30)
   if(phase!=='review'||visit.actions.length)throw Error("pollution")
   count++
  }
 }
 if(outcome(visit,0,74.99).event||!outcome(visit,0,75).event||!outcome(visit,0,86474).trace||outcome(visit,0,86475).trace)throw Error("bounds")
 return count
 })()`)
 assert.equal(result,96)
 for(const [n,label] of ['친구','수첩','수령','없음'].entries()){
 await ev('start();tap(1);teach(0);advance(6);visit.left=Date.now()-90000;resume("가려진 탭 복귀")')
 if(n===0)await act(1)
 if(n===1){await btn(1);await p.click('#close')}
 if(n===2)await btn(0)
 await ev('advance(30)');assert.equal(await ev('visit.actions[0]?.kind||"없음"'),label)
 await btn(0);await btn(n);assert.equal(await ev('phase'),'review')
 }
 await ev('start();tap(0);teach(0);advance(6)')
 await p.reload();assert(await ev('phase==="return"&&visit.route==="새로고침"&&!sim.event'))
 await act(1);await p.reload();assert(await ev('phase==="answer"&&visit.cut&&visit.actions.length===1'))
 await btn(0);await btn(2);await btn(3);assert(await ev('!localStorage.getItem(key)&&phase==="pick"'))
 await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}}))
 await p.reload();await ev('tap(1);teach(0);advance(6)');assert(await ev('phase==="away"&&!storeOK'));await btn(1);assert(await ev('phase==="return"'))
 assert.deepEqual(errors,[]);console.log(width,height,result,'cases OK, 4 first actions, boundaries, reload, interruption, storage blocked OK')
 await p.close()
 }))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
