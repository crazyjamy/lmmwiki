const {chromium}=require('../../../../dustgame/node_modules/playwright-core')
const assert=require('node:assert/strict')
const sample=require('./sample.cjs')
const old=process.argv.includes('old'),tag=old?'before':'after'
const url=require('url').pathToFileURL(require('path').resolve(__dirname,old?'../../2026-12-27-stellar-12-5/sky.html':'../sky.html')).href+(old?'':'#20')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{await Promise.all([320,390,430].map(async width=>{
const p=await b.newPage({viewport:{width,height:width===320?568:844},isMobile:true,hasTouch:true,locale:'ko'})
p.setDefaultTimeout(8500)
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
await p.goto(url)
if(old){
 await p.tap('#beginPlaying');await p.waitForTimeout(500)
 const s=sample(await p.evaluate(()=>JSON.parse(window.demo114.getItem('tiny-dust-club-v1'))))
 await p.evaluate(s=>{
  for(const d of s.dusts)if(d.firstHello){window.demo114.setItem('firstHello.'+d.uid+'.'+d.id,JSON.stringify(d.firstHello));delete d.firstHello}
  window.demo114.setItem('tiny-dust-club-v1',JSON.stringify(s))
 },s)
 await p.reload()
}
if(await p.locator('#beginPlaying').isVisible())await p.tap('#beginPlaying')
await p.tap('nav [data-page="storage"]');await p.waitForTimeout(500)
const snap=n=>p.screenshot({path:n+'-'+width+'.png'})
await snap(tag)
const measure=()=>p.evaluate(()=>{
 const rows=[...document.querySelectorAll('.storage-card')].filter(r=>r.offsetHeight)
 const bottom=document.querySelector('nav [data-page="storage"]').getBoundingClientRect().top
 const boxes=rows.map(r=>r.getBoundingClientRect())
 return {count:rows.length,first:Math.round(boxes[0].height),last:Math.round(Math.max(0,boxes.at(-1).bottom-bottom)),overflow:document.documentElement.scrollWidth-innerWidth}
})
const result=await measure();console.log(tag,width,result);assert.equal(result.count,20)
if(!old){
 const find=p.locator('#findStar')
 await find.fill('빙글');assert.ok((await measure()).count>0)
 await find.fill('없음');assert.equal(await p.innerText('#starHits'),'찾는 별이 없어요')
 await find.fill('산들');assert.equal((await measure()).count,1)
 await find.fill('솔라');assert.equal((await measure()).count,4)
 await snap('sola')
 await find.fill('#22');const only=await measure();assert.equal(only.count,1);assert.equal(only.last,0)
 await p.tap('[data-hello="22"]');await snap('single')
 await p.tap('[data-detail-uid="22"]');await p.waitForSelector('.first-memory')
 console.log(width,'PASS',only)
}
assert.deepEqual(errors,[])
}))}finally{await b.close()}
})()
