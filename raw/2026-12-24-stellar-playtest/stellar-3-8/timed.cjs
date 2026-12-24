const {chromium}=require('../dustgame/node_modules/playwright-core'),fs=require('node:fs'),path=require('node:path')
const url=require('node:url').pathToFileURL(path.resolve(__dirname,'../stellar-2-4B-3/stellar-2-4B-3.html')).href
const wait=ms=>new Promise(r=>setTimeout(r,ms)),write=(n,d)=>fs.writeFileSync(path.join(__dirname,n+'.json'),JSON.stringify(d,null,1))
async function run(b,active){
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 const name=active?'play':'watch',errors=[],events=[],snapshots=[],log={name,errors,events,snapshots}
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(2600)
 await p.goto(url)
 const start=performance.now(),elapsed=()=>+(0.001*(performance.now()-start)).toFixed(2),at=s=>wait(Math.max(0,s*1000-performance.now()+start))
 await p.evaluate(()=>{
  window.trace=[];const start=performance.now();let last
  function tick(){
   const m=meeting,scene=reading?'sheet':scene34?'letter':m?'pair '+[m.from,m.to,+m.nod,m.sola,m.play||'-',+m.invite].join('/'):storyBeat?'story':t<6?'light':'rest'
   if(scene!==last){trace.push([+((performance.now()-start)/1000).toFixed(2),scene]);last=scene}
   requestAnimationFrame(tick)
  }tick()
 })
 async function snap(t){
  const r=await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('stellar37.home.v1'))
   return {focus:focusIndex,events:s.people.map(x=>x.events.join(',')),read:s.people.map(x=>x.read.length),after:s.people.map(x=>x.after),known:s.known.length,trip:s.trip?.i??null,stock:s.stock,gold:s.gold,spark:s.spark,placed:s.placed,stars:document.querySelectorAll('.touch:not([hidden])').length,tip:document.getElementById('desc37').innerText,hidden:document.hidden}})
  snapshots.push({target:t,time:elapsed(),taps:events.length,...r})
  if(t!=="reopen")log.scenes=await p.evaluate(()=>window.trace)
  write(name,log);console.log(name,t,elapsed(),events.length,r.events,r.trip,errors)
  await p.screenshot({path:'/tmp/stellar38-'+name+t+'.png'})
 }
 const plan=active?[[3,'#touch0'],[6,'#roll'],[15,'story'],[25,'answer:0'],[27,'close'],[34,'trip'],[40,'depart:1'],[47,'#touch2'],[51,'#up'],[59,'stars'],[65,'find:3'],[70,'close'],[76,'story'],[81,'close'],[89,'trip'],[92,'back'],[108,'close'],[114,'#touch0'],[126,'gift'],[131,'offer:0'],[136,'give:0'],[142,'close'],[151,'shop'],[155,'place:0'],[160,'#touch1'],[165,'trip'],[172,'depart:1'],[184,'#touch0'],[190,'story'],[198,'read:1'],[205,'close'],[222,'trip'],[224,'back'],[236,'close'],[242,'journal'],[247,'card:1'],[253,'close'],[260,'#touch0'],[265,'stars'],[270,'find:4'],[277,'close'],[283,'#touch0']]:[]
 for(const [t,a] of [...plan,[30],[120],[300]].sort((a,b)=>a[0]-b[0])){
  await at(t)
  if(!a){await snap(t);continue}
  try{
   const target=a.startsWith('#')?a:((await p.isVisible('#sheet37'))?'#sheet37 ':'')+'[data-do="'+a+'"]'
   await p.locator(target).first().tap();events.push([elapsed(),a])
  }catch(e){errors.push([t,a,e.message.slice(0,120)])}
 }
 await p.reload();await wait(5500)
 await snap('reopen');await p.close()
}
;(async()=>{const b=await chromium.launch({channel:'chrome'});try{await Promise.all([run(b,true),run(b,false)])}finally{await b.close()}})()
