const {chromium}=require('../dustgame/node_modules/playwright-core'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(path.resolve(__dirname,'../stellar-2-4B-3/stellar-2-4B-3.html')).href
const result=[]
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
 for(const width of [320,360,390,430]){
 const h=width===320?568:width===360?740:844
 const p=await b.newPage({viewport:{width,height:h},hasTouch:true,isMobile:true,reducedMotion:width===320?'reduce':'no-preference'})
 p.setDefaultTimeout(4000)
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(url)
 const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('stellar37.home.v1')))
 let taps=0
 const touch=async a=>{const sel=a[0]==='#'?a:(await p.isVisible('#sheet37')?'#sheet37 ':'')+'[data-do="'+a+'"]'
 await p.locator(sel).first().tap();taps++}
 const layout=await p.evaluate(()=>({doc:document.documentElement.scrollHeight,dockBottom:document.querySelector('#dock37').getBoundingClientRect().bottom,innerHeight,innerWidth,overflow:document.documentElement.scrollWidth-innerWidth}))
 const ts=performance.now()
 for(const a of ['#roll','story','answer:1','close','gift','offer:0','give:0','close','stars','find:3','close','sky','#readWith'])await touch(a)
 const fast=await state()
 const out={width,h,layout,fast:{taps,seconds:+((performance.now()-ts)/1000).toFixed(2),level:fast.people[0].events.length+1,read:fast.people[0].read,events:fast.people[0].events,visits:fast.people[0].cards.length}}
 assert.equal(out.fast.level,6)
 await p.reload();assert.equal((await state()).people[0].events.length,5)
 await touch('stars')
 const before=taps,t0=performance.now()
 for(let i=4;i<50;i++)await touch('find:'+i)
 const done=await state()
 out.catalog={seconds:+((performance.now()-t0)/1000).toFixed(2),taps:taps-before,known:done.known.length,people:done.people.length}
 assert.equal(new Set(done.known).size,50)
 await touch('close');await p.reload()
 assert.equal((await state()).known.length,50)
 await touch('#touch1');await touch('#up');await touch('story');await touch('answer:0');await touch('page:1');await touch('read:1');await touch('close')
 await touch('gift');await touch('offer:1');await touch('give:1');await touch('close');await touch('story');await touch('read:2');await touch('close')
 await touch('trip');await touch('depart:0')
 await p.evaluate(()=>{const later=Date.now()+22000;Date.now=()=>later})
 await touch('trip');await touch('back');await touch('close')
 await touch('story');await touch('read:3');await touch('close')
 await p.waitForTimeout(180)
 if(width===320)await p.screenshot({path:'/tmp/catalog-end.png'})
 out.afterCollection={events:(await state()).people[1].events,hint:await p.innerText('#desc37'),who:(await state()).who}
 await touch('stars');out.afterCollection.remaining=await p.locator('[data-do^="find:"]').count();await touch('close')
 out.errors=errors;result.push(out);console.log(JSON.stringify(out))
 await p.close()
 }
 fs.writeFileSync(path.join(__dirname,'boundary.json'),JSON.stringify(result,null,1))
}finally{await b.close()}
})()
