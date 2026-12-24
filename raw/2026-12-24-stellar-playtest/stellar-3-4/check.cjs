// Run from the workspace root. Chrome uses isolated, disposable contexts.
const {chromium}=require('../dustgame/node_modules/playwright-core')
const assert=require('node:assert/strict')
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../stellar-2-4B-3/stellar-2-4B-3.html')).href
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
for(const [width,drawing,reduced] of [[390,1,false],[320,2,true],[360,2,false]]){
const p=await b.newPage({viewport:{width,height:760},reducedMotion:reduced?'reduce':'no-preference'})
const errors=[]
p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
p.setDefaultTimeout(7000)
await p.goto(url)
const click=x=>p.locator(x).first().click()
const visible=()=>p.locator('#letter34').isVisible()
const seen=()=>p.evaluate(()=>localStorage.getItem('stellar34.sola.1.shown'))
const receipt=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('stellar.prototype.25B.received')).waiting)
assert(!await visible())
await click('#entry33');await click('[data-light="1"]');await click('#entry33')
await click('[data-pick33="'+drawing+'"]');await click('#back33')
await click('#compare34 summary');await click('#normal34')
assert(await p.locator('#plain34').isVisible())
await click('#memory34')
const id=drawing===1?'#sun34':'#cloud34'
assert(await p.locator(id).isVisible());assert.equal(await seen(),null)
await p.evaluate(()=>localStorage.setItem('stellar.prototype.25B.received',JSON.stringify({play:'roll',waiting:true})))
await p.reload()
if(width===390){
 await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight))
 await p.waitForFunction(()=>!onScreen34)
 await p.waitForTimeout(2700);assert.equal(await seen(),null)
 await p.evaluate(()=>window.scrollTo(0,0))
 await p.waitForFunction(()=>onScreen34)
}
if(!reduced){
 await click('#touch0');assert(!await visible());assert.equal(await seen(),null)
 await p.reload()
}
await p.waitForFunction(()=>localStorage.getItem('stellar34.sola.1.shown'))
assert.equal(await seen(),String(drawing));assert(await receipt())
assert(await p.locator(id).isVisible())
const rect=await p.locator(id).boundingBox(),sky=await p.locator('#night').boundingBox()
assert(rect.x>=sky.x&&rect.x+rect.width<=sky.x+sky.width&&rect.y>=sky.y)
if(process.env.CAPTURE34)await p.screenshot({path:'/tmp/scene34-'+width+'.png'})
if(width===360){
 await p.waitForFunction(()=>getComputedStyle(document.getElementById('letter34')).display==='none')
 assert(await receipt())
}else{
 await click('#touch0');assert.match(await p.innerText('#reply34'),drawing===1?/해/:/구름/)
 assert(!await visible())
 await click('#touch2');assert.match(await p.innerText('#book'),/로제타/)
 await p.locator('#night').click({position:{x:20,y:60}})
 assert(!/로제타/.test(await p.innerText('#book')))
}
await p.reload()
assert(!await visible())
await p.waitForFunction(()=>!JSON.parse(localStorage.getItem('stellar.prototype.25B.received')).waiting)
await p.reload();assert(!await visible());assert(!await receipt())
if(!reduced){
 await click('#touch1');await click('#solo')
 await p.waitForFunction(()=>resting===1)
 assert.equal(await p.locator('.touch:visible').count(),1)
 await click('#group')
}
assert.deepEqual(errors,[])
console.log(width,drawing,reduced,'passed')
await p.close()
}
}finally{await b.close()}
})()
