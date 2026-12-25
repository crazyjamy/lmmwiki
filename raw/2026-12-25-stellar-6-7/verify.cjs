const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 await Promise.all([[320,568],[360,640],[390,844],[430,932]].map(async([width,height])=>{
 const p=await b.newPage({viewport:{width,height},offline:true,reducedMotion:width===360?'reduce':'no-preference'})
 p.setDefaultTimeout(3500)
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 const ev=s=>p.evaluate(s),btn=i=>p.locator('#dock button').nth(i).click(),act=i=>p.locator('.actor').nth(i).click()
 async function fit(){assert(await ev('document.documentElement.scrollWidth<=innerWidth&&document.documentElement.scrollHeight<=innerHeight&&$("recall").scrollHeight<=$("recall").clientHeight+1'),width+' '+await ev('phase+" "+document.documentElement.scrollHeight'))}
 await p.goto('file://'+__dirname+'/night.html')
 await act(1);await btn(0);await btn(0);assert(await ev('phase==="pick"&&!localStorage.getItem(key)'))
 await act(0);await fit();await btn(1);await ev('advance(3)');await fit()
 if(width===390)await p.screenshot({path:'play.png'})
 await ev('advance(6);visit.group=1;save()');await fit()
 await p.reload();assert(await ev('phase==="away"&&visit.i===0&&visit.p===1'))
 await btn(1);await fit()
 if(width===390||width===320)await p.screenshot({path:width+'.png'})
 await p.click('#pause');const t=await ev('elapsed');await p.waitForTimeout(120);assert.equal(t,await ev('elapsed'));await p.click('#pause')
 await btn(0);assert(await ev('log.open&&$("readout").textContent===$("subtitle").textContent'))
 const when=await ev('elapsed');await p.waitForTimeout(100);assert.equal(when,await ev('elapsed'));await p.click('#close')
 await act(2);await act(0);await ev('advance(9)');assert(await ev('!$("subtitle").textContent&&first.book&&first.uid==="s8"'))
 await btn(1);await fit();await p.fill('textarea','<b>기억</b>');await btn(0);await fit();await p.fill('textarea','다음 놀이');await btn(0);await fit()
 if(width===390)await p.screenshot({path:'review.png'})
 await btn(3);assert(await ev('!$("readout").querySelector("b")&&$("readout").textContent.includes(memo)&&$("readout").textContent.includes(why)'));await p.click('#close')
 await p.selectOption('select','2');await btn(2);assert(await ev('$("readout").textContent.includes("완료 0건")'));await p.click('#close');await btn(0);await btn(1)
 assert(await ev('initial.first.uid==="s8"&&phase==="review"'))
 await p.reload();assert(await ev('phase==="return"&&resumed&&!$("subtitle").textContent&&build(visit,scenario).count===1'))
 const result=await ev(`(()=>{
 let total=0
 for(let i of [0,1])for(let p of [0,1])for(let swap of [0,1])for(let c=0;c<6;c++)for(let g of [false,true]){
 visit={i,p,group:+g,swap,id:'same'}
 const a=build(visit,c),want=[1,0,0,0,3,0][c]
 if(a.count!==want||JSON.stringify(a)!==JSON.stringify(build(visit,c)))throw Error('trace')
 if(want&&(a.lastEvent.from!==stars[i].uid||a.text.includes(stars[1-i].name)||!a.text.includes(p?'구름':'굴린')||a.lastEvent.at!==(c===4?604755:65)))throw Error("actor")
 if(c===2&&a.history[0].steps.length!==2)throw Error("cut")
 enter(c,g,true)
 if($('subtitle').textContent!==(g?a.text:''))throw Error("preview")
 advance(9)
 if($('subtitle').textContent||first||bookAt!==null)throw Error("timeout")
 tap(i)
 if(first.uid!==stars[i].uid||first.book)throw Error("touch")
 advance(21);if(phase!=='review')throw Error('end')
 total++
 }
 return total
 })()`)
 assert.equal(result,96)
 await btn(4);assert(await ev('!localStorage.getItem(key)&&phase==="pick"'))
 await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}}))
 await p.reload();await ev('tap(1);teach(0);advance(6)');assert(await ev('phase==="away"&&!storeOK'));await btn(1);assert(await ev('phase==="return"'))
 assert.deepEqual(errors,[]);console.log(width,height,result,'cases OK, reload, cancellation, early exit, storage blocked OK')
 await p.close()
 }))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
