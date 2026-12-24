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
const tap=id=>p.tap('#'+id),shot=id=>p.screenshot({path:width+'-'+id+'.png'}),check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)),state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('stellar47-letters-v1')))
const pos=()=>p.locator('.field button').evaluateAll(ns=>ns.map(n=>{const {x,y,width,height}=n.getBoundingClientRect();return [x+width/2,y+height/2,document.elementFromPoint(x+width/2,y+height/2)?.closest('button')?.id]}))
await p.goto(require('node:url').pathToFileURL(process.cwd()+'/letters-4-7.html').href)
await shot('album');await check();assert.equal(await p.locator('article').count(),2)
const start=await state()
await tap('t2');const before=await pos();await tap('t0');await tap('pin-soot');await shot('pin');await check()
assert.deepEqual(await pos(),before);assert(before.every(r=>r[2]));assert.equal(await p.locator('.wave').getAttribute('id'),'home2')
await p.reload();await tap('t2');assert.equal(await p.locator('.wave').count(),1)
await tap('read');await tap('pin-crumb');assert.equal(await p.locator('.wave').count(),0)
await tap('down');await tap('t3');assert.deepEqual((await state()).s,start.s)
await tap('t0');await tap('send');await tap('p12');await p.tap('summary');await tap('yes');await p.reload();await tap('t1');await tap('skip');await tap('claim');await check();await shot('return')
assert.equal((await state()).owners['pink:window'],12)
await tap('read');await tap('pin-soot');await tap('home2');await tap('go');await tap('t2');assert.equal(await p.locator('.wave').count(),0)
await tap('t1');await tap('skip');await tap('claim');await tap('p10');await p.tap('summary');await tap('no');await tap('skip');await tap('claim');await check();await shot('echo')
const end=await state();assert(end.last.scene&&!end.last.card);assert.equal(end.owners['soot:window'],2);assert.deepEqual(errors,[])
console.log(width,height,'PASS',JSON.stringify(before))
await p.close()
}
}finally{await b.close()}
})()
