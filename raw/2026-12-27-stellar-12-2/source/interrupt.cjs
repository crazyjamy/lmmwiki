const {chromium}=require('../../../../dustgame/node_modules/playwright-core'),assert=require('node:assert/strict')
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../sky.html')).href
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{await Promise.all([[320,568],[390,844],[430,932]].map(async([width,height])=>{
const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,locale:'ko-KR',reducedMotion:width===430?'reduce':'no-preference'})
p.setDefaultTimeout(5800)
const errors=[];p.on('pageerror',e=>errors.push(e.message))
const snap=n=>p.screenshot({path:'/tmp/v122'+width+n+'.png'})
const get=()=>p.evaluate(()=>JSON.parse(window.demo114.getItem('tiny-dust-club-v1')))
await p.goto(url);await p.tap('#beginPlaying');await p.waitForTimeout(600)
await p.tap('#glowTrigger');await p.tap('#summon')
await p.waitForSelector('.sky-visit');await p.waitForTimeout(650)
if(width===320)await p.tap('#roomQuestGuide')
else if(width===390)await p.tap('[data-page="collection"]')
else await p.waitForSelector('.sky-visit.settled')
if(width!==430)assert.equal(await p.locator('.sky-visit').count(),0)
assert.equal(await p.locator('.visiting').count(),0)
assert.equal((await get()).dusts.length,2)
assert.deepEqual(errors,[]);console.log(width,'PASS')
}))}finally{await b.close()}
})()
