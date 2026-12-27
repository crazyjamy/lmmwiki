const {chromium}=require('../../../../dustgame/node_modules/playwright-core')
const fs=require('fs'),assert=require('node:assert/strict')
const url=process.argv[2]||'https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/'
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{await Promise.all([320,390].map(async width=>{
const p=await b.newPage({viewport:{width,height:width===320?568:844},isMobile:true,hasTouch:true,locale:'ko'})
const errors=[],events=[]
p.on('pageerror',e=>errors.push(e.message))
p.setDefaultTimeout(14000)
await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort())
await p.clock.install()
await p.goto(url,{waitUntil:'domcontentloaded'})
const now=()=>p.evaluate(()=>Date.now())
const start=await now()
const snap=name=>p.screenshot({path:width+'-'+name+'.png'})
const log=async (event,value)=>{const row=[await now()-start,event,value];console.log(width,...row);events.push(row)}
const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')))
const until=async t=>{const gap=t*1000+start-await now();if(gap>0)await p.clock.fastForward(gap);await p.waitForTimeout(250)}
await p.tap('#beginPlaying');await p.waitForTimeout(650)
async function birth(group,essence){
 await p.tap('#glowTrigger');await p.waitForSelector('#summon');await log('탄생 메뉴',await p.locator('.sky-visit').count())
 for(const [k,v] of [['group',group],['rarity','common'],['essence',essence]])await p.selectOption('#pick-'+k,v)
 await p.tap('#summon');await p.waitForSelector('.visit-actor')
 await log('등장',await p.innerText('.visit-words'))
}
async function settle(){
 await p.waitForSelector('#visitNext');await p.waitForTimeout(270);await log('바로가기',await p.innerText('.visit-next'))
}
await birth('pop','spark')
await p.waitForTimeout(2200);await log('몸짓',await p.innerText('.sky-visit'));await snap('meet')
await settle();await until(17)
await birth('daily','moon')
await settle();await snap('stored')
await until(30);await log('30초',await p.locator('.visit-next').allInnerTexts());await snap('30')
await until(65);await birth('daily','moon')
await p.waitForTimeout(2300);await log('인사 도중 다음 탄생',await p.innerText('.sky-visit'))
await birth('dream','leaf')
await settle();await snap('fourth')
await p.tap('#visitNext');await p.waitForTimeout(700);await snap('destination')
await log('도착', (await p.innerText('body')).slice(-250))
await until(300);await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(700)
const s=await state();await log('5분 후 재접속',s.dusts.map(d=>[d.uid,d.id,d.stored]))
assert.equal(s.dusts.length,5);assert.equal(s.dusts.filter(d=>d.stored).length,3);assert.deepEqual(errors,[])
fs.writeFileSync(width+'.json',JSON.stringify(events,null,2))
}))}finally{await b.close()}
})()
