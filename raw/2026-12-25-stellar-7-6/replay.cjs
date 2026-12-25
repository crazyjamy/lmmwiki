const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4000)
 await p.goto(require('url').pathToFileURL(__dirname+'/sky.html').href)
 await p.evaluate(()=>{window.requestAnimationFrame=()=>0})
 const start=Date.now(),tap=id=>p.tap('#'+id)
 const at=async v=>p.evaluate(v=>{while(t<v)advance(Math.min(1,v-t));paused=false;draw()},v)
 const report=async tag=>console.log(tag,Math.round((Date.now()-start)/100)/10,await p.evaluate(()=>JSON.stringify({t:Math.floor(t),z,focus,pin:data.pin,mem:data.mem,interest:data.interest,events:data.events.length,round:data.round})))
 void 0
 await at(11);await tap('pin');await tap('play')
 await at(18);void 0
 await at(20);await tap('book');await tap('missing');await tap('mark')
 await at(29);await report('short');assert(await p.evaluate(()=>data.mem[0]===1&&data.interest===19&&data.pin===0&&data.events.some(e=>e.kind==='pair'&&e.z===0)))
 await at(35);await tap('move');await p.selectOption('#dest','2');await p.selectOption('#what','both');await p.selectOption('#buddy','2')
 void 0;await tap('apply');void 0
 await at(65);await tap('find');await p.fill('input','달이');await p.tap('[data-friend="1"]')
 await at(79);await tap('play');await at(89);await report('second')
 await at(110);await tap('quick');await tap('gold');await tap('claim');await tap('close')
 await at(136);await tap('stats');await p.screenshot({path:'journal.png'});await tap('close')
 await at(165);await p.tap('#modes button:first-child')
 await at(205);await tap('book');await p.tap('[data-type="1"]');await p.tap('[data-friend="1"]')
 await at(240);await tap('quick');await report('back')
 await at(300);await report('end')
 await p.reload();await report('reload')
 assert(await p.evaluate(()=>focus===0&&z===2&&podZone()===2&&home(2)===2&&data.mem[1]===1&&data.mem[0]===1&&data.interest===19&&data.round===2))
 assert.deepEqual(errors,[]);console.log('PASS')
 console.log(await p.evaluate(()=>{
  const out=[]
  for(const N of [20,50]){
   fresh(N,0)
   const combos=[],first=[],counts=[]
   for(let j=0;j<6;j++){
    if(j)restart()
    combos.push(turns[0].ids.join('-'))
    first.push(shown.includes(0))
    for(let k=0;k<30;k++)advance(1)
    counts.push(data.events.filter(e=>e.round===data.round&&e.z===0).length)
   }
   out.push({N,combos,first,counts})
  }
  return JSON.stringify(out)
 }))
 }finally{await b.close()}
})()
