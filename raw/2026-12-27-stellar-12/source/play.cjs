const {chromium}=require('../../../../dustgame/node_modules/playwright-core')
const {pathToFileURL}=require('url'),path=require('path'),assert=require('node:assert/strict')
const pub='https://crazyjamy.github.io/dustgame/'
const local=process.argv[2]||'http://127.0.0.1:8213/'
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{await Promise.all([[320,568],[390,844]].map(async ([width,height])=>{
 const rounds=[]
 for(const url of width===320?[pub,local]:[local,pub]){
 const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,locale:'ko-KR',reducedMotion:width===320?'reduce':'no-preference'})
 const key=width+(url===pub?'live':'trial')
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',r=>r.request().method()==='GET'&&(r.request().url().startsWith(pub)||r.request().url().startsWith(local))?r.continue():r.abort())
 p.setDefaultTimeout(18000)
 await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForTimeout(850)
 await p.waitForSelector('#beginPlaying');if(await p.locator('#beginPlaying').isVisible()){await p.tap('#beginPlaying');await p.waitForTimeout(550)}
 const get=()=>p.evaluate(()=>{const s=JSON.parse((window.demo114||localStorage).getItem('tiny-dust-club-v1'));return [s.gold,s.sparkles,s.materials,s.collectionBook,s.selectedUid,s.dusts.map(d=>[d.uid,d.id,d.xp,d.stored,d.readStories])]})
 const run=[]
 for(const [group,essence] of [['pop','spark'],['daily','moon']]){
 await p.tap('#glowTrigger')
 for(const [k,v] of [['group',group],['rarity','common'],['essence',essence]])await p.selectOption('#pick-'+k,v)
 await p.tap('#summon');await p.waitForSelector('#welcome');await p.waitForTimeout(950)
 const result=await get(),before=await p.locator('#welcome').boundingBox()
 await p.screenshot({path:'/tmp/'+key+group+'.png'})
 console.log(key,group,await p.innerText('#welcome'),before.y+before.height,result.at(-1))
 assert.ok(before.y+before.height<=height)
 if(url!==pub){
 await p.tap('[data-guest="1"]');await p.waitForTimeout(750)
 assert.deepEqual(await get(),result)
 }
 run.push([result,await p.innerText('#welcome')])
 if(group==='daily'){
 await p.tap('#welcome');await p.waitForTimeout(500)
 await p.screenshot({path:'/tmp/'+key+'swap.png'})
 console.log(key,'after',await p.innerText('#modal'))
 }
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(850)
 assert.deepEqual(await get(),result)
 }
 rounds.push(run);assert.deepEqual(errors,[]);await p.context().close()
 }
 assert.deepEqual(...rounds);console.log(width,'PASS')
 }))}finally{await browser.close()}
})()
