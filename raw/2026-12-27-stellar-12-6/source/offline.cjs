const {chromium}=require('../../../../dustgame/node_modules/playwright-core')
const assert=require('node:assert/strict')
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../sky.html')).href
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,locale:'ko-KR'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(22000)
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort())
 await p.goto(url,{waitUntil:'domcontentloaded'})
 const get=()=>p.evaluate(()=>JSON.parse(window.demo114.getItem('tiny-dust-club-v1')))
 await p.tap('#beginPlaying');await p.waitForTimeout(600)
 await p.tap('#glowTrigger')
 for(const [k,v] of [['group','daily'],['rarity','common'],['essence','moon']])await p.selectOption('#pick-'+k,v)
 await p.tap('#summon');await p.tap('#visitNext')
 await p.tap('[data-confirm-merge="1:2"]');await p.tap('[data-chapter="1:0"]')
 await p.waitForTimeout(750)
 const merged=await get()
 console.log('merge',merged.dusts.map(d=>[d.uid,d.xp,d.readStories]))
 assert.equal(merged.dusts.length,1);assert.equal(merged.dusts[0].xp,2)
 assert.deepEqual(merged.dusts[0].readStories,[0])
 await p.reload({waitUntil:'domcontentloaded'})
 await p.waitForSelector('#glowTrigger')
 assert.deepEqual((await get()).dusts[0].readStories,[0])
 assert.deepEqual(errors,[]);console.log('offline PASS')
 }finally{await b.close()}
})()
