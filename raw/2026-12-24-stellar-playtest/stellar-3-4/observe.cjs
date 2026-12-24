const {chromium}=require('../dustgame/node_modules/playwright-core')
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../stellar-2-4B-3/stellar-2-4B-3.html')).href
;(async()=>{
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:390,height:760}})
 await p.goto(url)
 await p.evaluate(()=>localStorage.setItem('stellar33.sola.1','[1,1]'))
 await p.reload()
 const events=await p.evaluate(()=>new Promise(resolve=>{
  const start=performance.now(),events=[]
  let last=''
  function sample(){
   const sec=(performance.now()-start)/1000
   const state=scene34?'letter':meeting?'pair '+meeting.from+'>'+meeting.to:'rest'
   if(state!==last){events.push([sec.toFixed(2),state]);last=state}
   if(sec>=30)resolve(events);else requestAnimationFrame(sample)
  }
  sample()
 }))
 console.log('seconds,scene')
 for(const event of events)console.log(event.join(','))
}finally{await browser.close()}
})()
