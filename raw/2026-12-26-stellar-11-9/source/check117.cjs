const {chromium}=require(process.cwd()+'/../dustgame/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{let b=await chromium.launch({channel:'chrome'});try{await Promise.all([[320,568],[390,844]].map(async ([width,height])=>{
let p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true,locale:'ko-KR',reducedMotion:width===320?'reduce':'no-preference'});p.setDefaultTimeout(5000)
let errors=[];p.on('pageerror',e=>{errors.push(e);console.log('ERROR',width,e.message,e.stack?.slice(0,200))});p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,160))})
await p.goto('file://'+process.cwd()+'/raw/2026-12-26-stellar-11-9/sky.html')
let tap=async sel=>p.locator(sel).first().tap(),get=async()=>p.evaluate(()=>JSON.parse(window.demo114.getItem('tiny-dust-club-v1'))),snap=async n=>{await p.screenshot({path:'/tmp/h119'+width+n+'.png'})}
await p.waitForTimeout(650)
await tap('#glowTrigger');for(const [k,v] of [['group','daily'],['rarity','common'],['essence','moon']])await p.selectOption('#pick-'+k,v)
await tap('#summon');await p.waitForSelector('#welcome');await snap('offer')
await tap('#learn117');await p.waitForTimeout(1040);await snap('lead')
console.log(width,(await get()).dusts.map(d=>[d.uid,d.lesson117]),await p.locator('.reunion115').allTextContents())
await p.waitForSelector('[data-lead="1"]')
await p.reload();await p.waitForTimeout(700);await tap('.decor-rug');await tap('.invite116')
await p.waitForSelector('[data-lead="3"]');await p.waitForTimeout(680);await snap('again')
let keeper=width===320?1:3,other=4-keeper
async function preview(){
await p.locator('.room-dust[data-dust="'+keeper+'"] .dust-hit-area').first().evaluate(el=>el.click())
await tap('[data-open-merge="'+keeper+'"]')
await tap('[data-merge-preview="'+keeper+':'+other+'"]')
await p.waitForTimeout(320);await snap('preview')
}
await preview();await tap('#keep117');await p.waitForTimeout(500);assert.equal((await get()).dusts.length,2)
await preview();await tap('[data-confirm-merge="'+keeper+':'+other+'"]');await p.waitForTimeout(800)
await p.reload();await p.waitForTimeout(550);let s=await get()
assert.equal(s.dusts.length,1);assert.equal(s.dusts[0].uid,keeper);assert.equal(!!s.dusts[0].lesson117,keeper===3);assert.equal(s.meet115.length,0);assert.deepEqual(errors,[]);console.log(width,'PASS')
}))}finally{await b.close()}})()
