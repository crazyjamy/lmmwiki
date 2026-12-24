const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
for(const [width,height] of [[390,844],[320,568],[820,1024]]){
const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:width===320?'reduce':'no-preference'})
p.setDefaultTimeout(2500)
const errors=[]
p.on('pageerror',e=>{console.log(e);errors.push(e)})
p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
const tap=id=>p.tap('#'+id),shot=id=>p.screenshot({path:width+'-'+id+'.png'}),check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)),state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('stellar48-nari-v1')))
await p.goto(require('node:url').pathToFileURL(process.cwd()+'/nari-4-8.html').href)
p.on('dialog',d=>d.accept())
await check();await shot('home');const start=await state()
await tap('look');await shot('look');await check();await tap('look');assert.deepEqual(start,await state())
await tap('rewards');assert.equal(await p.locator('.task').count(),2);await tap('t1');await tap('p10');await check();await shot('wish')
await tap('move10');await tap('take10');await p.reload();assert.equal((await state()).s.sparkles,start.s.sparkles+3)
await tap('receive');await tap('togoal');await check();await shot('trip');assert.equal(await p.locator('#postbox').count(),0)
await p.tap('#demo summary');await tap('next');await tap('blanket');await p.reload();assert((await state()).s.ownedFurniture.includes('blanket'))
await p.tap('#demo summary');await tap('swap');await tap('t2');await tap('receive');await check();await shot('two')
await tap('postbox');await tap('blanket');assert.equal((await state()).s.life.postcards.length,5)
assert.deepEqual(errors,[]);console.log(width,height,'PASS')
await p.close()
}
}finally{await b.close()}
})()
