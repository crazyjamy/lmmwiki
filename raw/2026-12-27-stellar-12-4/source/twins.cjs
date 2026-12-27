const {chromium}=require('../../../../dustgame/node_modules/playwright-core')
const assert=require('node:assert/strict')
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../sky.html')).href
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{await Promise.all([320,430].map(async width=>{
 const p=await b.newPage({viewport:{width,height:width===320?568:844},isMobile:true,hasTouch:true,locale:'ko',reducedMotion:width===430?'reduce':'no-preference'})
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 p.setDefaultTimeout(13000)
 await p.goto(url)
 await p.tap('#beginPlaying');await p.waitForTimeout(650)
 const read=()=>p.evaluate(()=>JSON.parse(window.demo114.getItem('tiny-dust-club-v1')))
 async function birth(group,essence){
 await p.tap('#glowTrigger')
 for(const [k,v] of [['group',group],['rarity','common'],['essence',essence]])await p.selectOption('#pick-'+k,v)
 await p.tap('#summon');await p.waitForSelector('.visit-actor')
 }
 await birth('pop','spark')
 await p.waitForTimeout(2100)
 await birth('daily','moon')
 await p.waitForTimeout(2100);await birth('daily','moon');await p.waitForSelector('.visit-find');await p.waitForTimeout(350)
 await p.screenshot({path:'twins-'+width+'.png'})
 const original=await read()
 if(width===390){
  await p.tap('#visitNext');await p.waitForSelector('.story-seat')
 }else{
  await p.tap('.visit-find');await p.waitForTimeout(550)
  await p.waitForSelector('.just-met [data-detail-uid="4"]')
  await p.screenshot({path:'found-'+width+'.png'})
  assert.ok(await p.locator('.just-met').evaluate(e=>e.getBoundingClientRect().bottom<innerHeight))
  await p.reload();await p.waitForTimeout(550)
  const after=await read()
  for(const k of ['dusts','gold','materials','selectedUid','roomPositions'])assert.deepEqual(after[k],original[k])
 }
 assert.deepEqual(errors,[]);console.log(width,'PASS')
}))}finally{await b.close()}
})()
