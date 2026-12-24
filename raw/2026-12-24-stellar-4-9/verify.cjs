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
p.on('dialog',d=>d.accept())
await p.goto(require('node:url').pathToFileURL(process.cwd()+'/return-4-9.html').href)
const tap=id=>p.tap('#'+id),shot=id=>p.screenshot({path:width+'-'+id+'.png',fullPage:true}),check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)),body=()=>p.locator('body').innerText()
await check();await shot('home');assert((await body()).includes('1,183'))
await p.selectOption('#gap','4');await p.selectOption('#mode','watch');await check();assert((await body()).includes('1,017'))
await tap('t1');await tap('gear');await p.selectOption('#mode','one');await check();await shot('week');assert((await body()).includes('155'))
await tap('moa');await tap('n50');await p.selectOption('#mode','trip');await check()
await tap('t2');await check();await shot('goal');await tap('n1');await check();await tap('reset')
assert((await body()).includes('1,183'));assert.deepEqual(errors,[]);console.log(width,height,'PASS')
await p.close()
}
}finally{await b.close()}
})()
