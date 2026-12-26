const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const [width,height] of [[320,568],[390,844],[430,932]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true,locale:'ko-KR',reducedMotion:width===430?'reduce':'no-preference'})
 const errors=[];p.on('pageerror',e=>{if(!errors.length)console.error(e);errors.push(e)})
 p.setDefaultTimeout(3000)
 await p.goto(require('url').pathToFileURL(__dirname+'/sky.html').href)
 const tap=id=>p.tap('#'+id)
 const check=async(i)=>assert(await p.evaluate(i=>focus===i&&(!live(i)||i<0||shown.includes(i)&&home(i)===z&&state.selectedUid===i+1),i))
 if(width!==430)await p.screenshot({path:width+'.png'})
 if(width===320){
 console.log(await p.evaluate(()=>{
 const out=[]
 for(const N of [20,50]){
 fresh(N)
 for(const Z of [0,1]){
 const ids=locals(Z)
 for(const rule of ['none','keep','replace']){
 const counts=[],others=[],duos=[],miss=[]
 for(const id of ids){
 const seen=new Set(),acted=new Set(),pair=new Set()
 let absent=0
 for(let k=0;k<18;k++){
 const base=frame(ids,k,-1,-1)
 const r=frame(ids,k,rule==='none'?-1:id,0)
 if(rule!=='none'&&(!r.a.includes(id)||r.a[0]!==id))throw Error('pin')
 if(new Set(r.a).size!==r.a.length||!r.actors.every(j=>r.a.includes(j)))throw Error('cast')
 if(r.actors.join()!==base.actors.join())throw Error('changed')
 if(rule==='replace'&&r.actors.length===1)r.actors=[id]
 r.a.forEach(i=>seen.add(i));r.actors.forEach(i=>acted.add(i))
 if(r.actors.length===2)pair.add(r.actors.join())
 if(!r.a.includes(id))absent++
 }
 counts.push(seen.size);acted.delete(id);others.push(acted.size);duos.push(pair.size);miss.push(absent)
 }
 const range=a=>[Math.min(...a),Math.max(...a)]
 out.push([N,Z,rule,range(counts),range(others),range(duos),range(miss)])
 }
 }
 }
 return JSON.stringify(out)
 }))
 }
 for(const N of [20,50]){
 for(const M of [0,1,2,3,4,5,6]){
 await p.evaluate(([N,M])=>fresh(N,M),[N,M])
 const start=Date.now()
 await tap('favorite')
 if(M<=2){
 const quick=Date.now()-start
 await check(1)
 assert(await p.isHidden('#recent'))
 if(M===1&&width===390&&N===50)await p.screenshot({path:'same.png'})
 const bookStart=Date.now();await tap('book');await p.tap('[data-type="1"]')
 if(M===1&&width===320&&N===50)await p.screenshot({path:'copies.png'})
 await p.tap('[data-friend="0"]')
 await check(0)
 const bookTime=Date.now()-bookStart,findStart=Date.now()
 await tap('find');await p.fill('input','움브라');await p.tap('[data-friend="1"]')
 await check(1)
 const findTime=Date.now()-findStart
 await tap('return');await check(1)
 console.log('routes',width,N,M,quick,bookTime,findTime)
 }else{
 assert(await p.isVisible('#remove'));await check(0)
 if(M===4&&width===390&&N===50)await p.screenshot({path:'away.png'})
 await tap('close')
 await p.evaluate(()=>{data.recent=1;save();load()})
 assert(await p.evaluate(()=>focus===-1&&$('play').disabled&&!document.querySelector('.chosen')))
 await tap('favorite');await tap('remove')
 assert(await p.evaluate(()=>data.pin==null&&data.recent==null))
 }
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.body.scrollHeight<=innerHeight+2))
 console.log(width,N,M,'PASS path ms',Date.now()-start)
 }
 await p.evaluate(N=>fresh(N,0),N)
 await tap('pin');await tap('close');assert.equal(await p.evaluate(()=>data.pin),1)
 await tap('pin');await tap('swap');assert.equal(await p.evaluate(()=>data.pin),0)
 await p.tap('#modes button:nth-child(2)')
 await check(1)
 await p.tap('#modes button:first-child');await check(0)
 await p.evaluate(()=>{paused=true;for(let j=0;j<300;j++){t=j;draw();if(!shown.includes(0))throw Error('lost')}})
 }
 await p.evaluate(()=>fresh(50,0))
 await tap('favorite');await tap('play')
 if(width===390)await p.screenshot({path:'play.png'})
 await p.waitForFunction(()=>data.mem[1]===1,null,{timeout:11000})
 await p.reload();await check(1)
 assert(await p.evaluate(()=>data.mem[1]===1&&data.pin===1))
 await p.tap('#modes button:first-child');await p.tap('.actor[data-id="2"]');await check(2)
 await p.reload();await check(2);await tap('favorite');await check(1)
 await tap('play');await p.waitForTimeout(250);await p.reload()
 assert(await p.evaluate(()=>data.mem[1]===1))
 assert.deepEqual(errors,[])
 console.log(width,'6s play + reload + interruption PASS')
 await p.close()
 }
 }finally{await b.close()}
})()
