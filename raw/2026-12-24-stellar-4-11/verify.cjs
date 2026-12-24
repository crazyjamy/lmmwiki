const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
for(const [width,height] of [[320,568],[390,844],[1280,850]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:width<1000})
 const errors=[]
 p.on('pageerror',e=>errors.push(String(e)));p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
 p.on('dialog',d=>d.accept())
 const tap=id=>p.tap('#'+id),check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 p.setDefaultTimeout(3000)
 await p.clock.setFixedTime(new Date(1000000))
 await p.goto(require('url').pathToFileURL(process.cwd()+'/review-4-11.html').href);await check()
 if(width===390)await p.screenshot({path:'report.png'})
 for(const w of ['320','390'])for(const stage of ['','-late']){
 await p.selectOption('#scene',w);await p.selectOption('#stage',stage)
 await p.evaluate(()=>Promise.all([...document.images].map(x=>x.decode())))
 await check()
 }
 for(const [k,v] of [['width','320'],['n','50'],['moa','1'],['pending','0']])await p.selectOption('#'+k,v)
 assert((await p.locator('#numbers').innerText()).includes('1,250'));await check()
 await tap('scope');await check();await tap('test');await check();await tap('start')
 await p.clock.setFixedTime(new Date(1030000));await p.waitForTimeout(320);assert.equal(await p.innerText('#time'),'00:30')
 await p.clock.setFixedTime(new Date(1300000));await p.waitForTimeout(320);assert.equal(await p.innerText('#time'),'05:00')
 await tap('start');await p.fill('#r1q0','기록 검사')
 const dl=p.waitForEvent('download');await tap('download');const output=JSON.parse(fs.readFileSync(await (await dl).path(),'utf8'))
 assert.equal(output.rounds[0].answers[0][1],'기록 검사')
 await tap('clear');assert.equal(await p.inputValue('#r1q0'),'');assert.equal(await p.innerText('#round1'),'1번째 · 시안')
 assert.deepEqual(errors,[]);console.log(width,height,'PASS images, filters, clock, JSON, reset, order, offline')
 await p.close()
}
}finally{await b.close()}
})()
