const {chromium}=require('../dustgame/node_modules/playwright-core')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const url=require('url').pathToFileURL(path.resolve(__dirname,'../stellar-2-4B-3/stellar-2-4B-3.html')).href
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const out=await Promise.all(['none','touch','cut','finish','read','solo'].map(async test=>{
 const context=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 const p=await context.newPage();p.setDefaultTimeout(4000)
 const go=async a=>{const sel=a[0]==='#'?a:(await p.isVisible('#sheet37')?'#sheet37 ':'')+'[data-do="'+a+'"]';await p.locator(sel).first().tap()}
 await p.goto(url)
 const start=Date.now();const at=t=>p.waitForTimeout(Math.max(0,start+t*1000-Date.now()))
 await at(2)
 if(test==='touch'||test==='solo')await go('#touch2')
 if(test==='solo'){await go('view');await go('#up');await go('story');await go('answer:1');await go('close')}
 if(['finish','read','cut'].includes(test))await go('#roll')
 if(test==='read'){await at(10);await go('story');await at(17);await go('answer:0');await go('close')}
 await at(test==='cut'?4:30)
 const before=await p.evaluate(()=>({receipt:!!receipt?.waiting,level:document.querySelector('#level37').textContent,focus:focusIndex}))
 const dur=(Date.now()-start)/1000
 await p.reload()
 const after=await p.evaluate(()=>({first:scene34?'drawing':meeting?.visit==='open'?'play':'normal',focus:focusIndex,solo:!together,read:JSON.parse(localStorage.getItem('stellar37.home.v1')).people.map(x=>x.read.length)}))
 await context.close()
 return {test,dur,before,after}
 }))
 fs.writeFileSync(path.join(__dirname,'short.json'),JSON.stringify(out,null,1))
 console.log(out)
 assert.deepEqual(out.map(x=>x.after.first),['normal','normal','normal','play','drawing','normal'])
 }finally{await b.close()}
})()
