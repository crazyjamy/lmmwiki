const {chromium}=require(process.env.GAME+'/node_modules/playwright-core')
const assert=require('node:assert/strict'),fs=require('node:fs')
const url=require('node:url').pathToFileURL(process.cwd()+'/stars-4-4.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 console.log('Chrome',browser.version())
 for(const [width,height,reducedMotion] of [[390,844,'no-preference'],[320,568,'reduce'],[360,740,'no-preference'],[820,900,'no-preference']]){
 const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('request',r=>{if(!r.url().startsWith('file:')&&!r.url().startsWith('data:'))errors.push(r.url())})
 p.setDefaultTimeout(3500)
 const tap=s=>p.locator(s).tap(),side=i=>tap('[data-side="'+i+'"]'),tab=i=>p.locator('nav button').nth(i).tap(),read=()=>p.evaluate(()=>[mem,source,handoffs]),check=async()=>assert.equal(await p.evaluate(()=>document.body.scrollWidth<=innerWidth&&document.body.scrollHeight<=innerHeight),true)
 const real=width===390
 if(!real)await p.clock.install()
 const wait=ms=>real?p.waitForTimeout(ms):p.clock.runFor(ms)
 await p.goto(url)
 await check()
 await tap('#cloud');await wait(450);await side(1);await wait(2100)
 assert.deepEqual((await read())[0],[0,1])
 await tap('#roll');await wait(2450)
 assert.deepEqual((await read())[0],[0,0])
 await tab(1);await wait(2420);await side(0);assert.equal(await p.evaluate(()=>results.at(-1).equal),true)
 await tab(0);await side(0);await tap('#cloud');await wait(2470)
 assert.deepEqual((await read())[0],[1,0])
 await p.reload();assert.deepEqual(await read(),[[1,0],['직접 놀이','직접 놀이'],0])
 await wait(4700);assert.equal(await p.locator('.fx').count(),1)
 await tap('#pass');await wait(1250);await side(1);await wait(1400);assert.equal((await read())[2],0)
 await tap('#pass');await wait(2490);assert.deepEqual(await read(),[[1,0],['직접 놀이','직접 놀이'],1])
 if(real)await p.screenshot({path:'pass.png'})
 await tap('#blind')
 for(let k=0;k<3;k++){
 await p.selectOption('#cond',String(k))
 await tap('#again')
 let order=await p.evaluate(()=>order)
 assert.deepEqual(await p.locator('.name').allTextContents(),['왼쪽','오른쪽'])
 assert.equal(await p.locator('.fx').count(),k===0?2:0)
 if(real){
 const frames=await p.evaluate(()=>all('.pose').map(el=>el.getAnimations()[0].effect.getKeyframes().map(f=>f.transform)))
 assert.deepEqual(frames[0].slice(0,4),frames[1].slice(0,4))
 assert.equal(JSON.stringify(frames[0])===JSON.stringify(frames[1]),k===2)
 }
 await wait(1710)
 if(real||width===320)await p.screenshot({path:width+'-trial'+k+'.png'})
 await wait(750)
 await check()
 await side(order.indexOf(k===1?1:0))
 const result=await p.evaluate(()=>results.at(-1))
 assert.equal(result.correct,[true,false,null][k]);assert.equal(result.replays,1)
 await tap('#again');await wait(2460);await tap('#unknown')
 assert.equal(await p.evaluate(()=>results.at(-1).skip),true)
 }
 await tab(2);await check()
 await side(0);assert.equal(await p.locator('[data-spec]').count(),50);await tap('[data-spec="49"]')
 await p.waitForFunction(()=>!dlg.open&&ids[0]===49)
 await p.selectOption('#pair','2,14');await tap('#high')
 for(const pair of ['5,31','23,30']){
 await p.selectOption('#pair',pair);await check()
 const snapshot=()=>p.evaluate(()=>all('.pose')[1].getAnimations()[0]?.effect.getKeyframes()[1].transform)
 const a=await snapshot()
 await tap('#alt');await check();assert.equal(await p.evaluate(()=>alternate),true)
 if(reducedMotion!=='reduce')assert.notEqual(await snapshot(),a)
 if(real&&pair==='5,31'){await wait(450);await p.screenshot({path:'species.png'})}
 await tap('#alt');assert.equal(await p.evaluate(()=>alternate),false)
 }
 const before=await read()
 const rows=await p.evaluate(()=>{
 const out=[]
 for(let i=0;i<50;i+=2){
 ids=[i,i+1];render()
 for(let v=0;v<2;v++){
 compare(v)
 for(let j=0;j<2;j++){
 const d=stars[ids[j]],el=all('.actor')[j]
 if(!el.querySelector('svg .dust-body')||!el.querySelector('.fx')||!d.seq.split(' ').every(k=>moves[k]))throw Error(d.name)
 if(reduce.matches&&el.getAnimations({subtree:true}).length)throw Error('motion')
 if(!reduce.matches&&!el.querySelector('.pose').getAnimations().length)throw Error('no animation')
 out.push([d.name,d.cue,d.phrase,d.seq,v])
 }
 }
 }
 return out
 })
 assert.equal(rows.length,100);assert.equal(new Set(rows.map(r=>r[3])).size,50)
 if(real)fs.writeFileSync('actions.csv','name,group,phrase,sequence,play\n'+rows.map(r=>r.join(',')).join('\n')+'\n')
 assert.deepEqual(await read(),before)
 await tap('#info');await tap('#clear');await tap('#clear');await p.reload()
 assert.deepEqual(await read(),[[0,1],['예시','예시'],0])
 assert.deepEqual(errors,[])
 console.log(width,height,reducedMotion,real?'real':'clock','OK 50x2, interruption, reload, recall, handoff, 3 trials, 2 alternate greetings, reset')
 await p.close()
 }
 }finally{await browser.close()}
})()
